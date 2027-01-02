// Stands in for the internet while Renovate runs: GitHub with a few small repositories, and the places where new versions are
// found. Renovate reaches it as its proxy, under the real names (https://api.github.com and so on), so that its own settings
// can stay as they are. Nothing reaches the real ones: what isn't known here is "not found".
import { Buffer } from "node:buffer";
import { createHash } from "node:crypto";

export type Files = Record<string, string>;

/** A version and how many days ago it came out. */
export type Versions = Record<string, number>;

export interface World {
  repositories: Record<string, Files>; // owner/name: what is on main
  goModules: Record<string, Versions>;
  actions: Record<string, Versions>;
  images: Record<string, Versions>;
  tools: Record<string, Versions>; // owner/name on GitHub, each release with one file
}

export interface PullRequest {
  repository: string;
  number: number;
  title: string;
  branch: string;
  autoMerge: string | null; // how it is to be merged
}

const ago = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString();

/** The commit that a version of an action is at. */
export const commitOf = (action: string, version: string) => createHash("sha1").update(`${action} ${version}`).digest("hex");
/** The digest of a version of an image. */
export const digestOf = (image: string, version: string) =>
  "sha256:" + createHash("sha256").update(`${image} ${version}`).digest("hex");
const fileOf = (tool: string, version: string) => `the program ${tool} ${version}`;
/** The SHA-256 of the file on a tool's release. */
export const checksumOf = (tool: string, version: string) => createHash("sha256").update(fileOf(tool, version)).digest("hex");

async function run(command: string, args: string[], env: Record<string, string> = {}, input?: Uint8Array) {
  const child = new Deno.Command(command, { args, env, stdin: input ? "piped" : "null", stdout: "piped", stderr: "piped" })
    .spawn();
  if (input) {
    const writer = child.stdin.getWriter();
    await writer.write(input);
    await writer.close();
  }
  const { success, stdout, stderr } = await child.output();
  if (!success) throw new Error(`${command} ${args.join(" ")}: ${new TextDecoder().decode(stderr)}`);
  return stdout;
}

export class StandIn {
  readonly pullRequests: PullRequest[] = [];
  /** What Renovate asked for and didn't get, to look at when a test fails. */
  readonly notFound: string[] = [];
  #servers: { shutdown(): Promise<void> }[] = [];
  #proxy?: Deno.TcpListener;

  private constructor(private world: World, private dir: string) {}

  static async start(world: World): Promise<StandIn> {
    const it = new StandIn(world, await Deno.makeTempDir({ prefix: "renovate-test-" }));
    for (const [name, files] of Object.entries(world.repositories)) await it.#createRepository(name, files);
    const names = ["github.com", "api.github.com", "proxy.golang.org", "index.docker.io", "hub.docker.com", "example.com"];
    await run("openssl", [
      ..."req -x509 -newkey rsa:2048 -nodes -days 2 -subj /CN=stand-in".split(" "),
      ...["-addext", "subjectAltName=" + names.map((name) => `DNS:${name}`).join(",")],
      ...["-keyout", `${it.dir}/key.pem`, "-out", it.certificate],
    ]);
    await Deno.chmod(it.certificate, 0o644);
    const server = Deno.serve({
      hostname: "127.0.0.1",
      port: 0,
      cert: await Deno.readTextFile(it.certificate),
      key: await Deno.readTextFile(`${it.dir}/key.pem`),
      onListen() {},
      onError: (error) => {
        console.error(error);
        return new Response(String(error), { status: 500 });
      },
    }, (request) => it.#answer(request));
    it.#servers.push(server);
    it.#proxy = Deno.listen({ hostname: "127.0.0.1", port: 0 });
    it.#forward(it.#proxy, server.addr.port);
    return it;
  }

  get certificate() {
    return `${this.dir}/certificate.pem`;
  }

  get proxy() {
    return `http://127.0.0.1:${(this.#proxy!.addr as Deno.NetAddr).port}`;
  }

  async stop() {
    this.#proxy?.close();
    await Promise.all(this.#servers.map((server) => server.shutdown()));
    await Deno.remove(this.dir, { recursive: true });
  }

  /** What a file says on a pull request's branch. */
  async read(pull: PullRequest, path: string): Promise<string> {
    return new TextDecoder().decode(await this.#git(pull.repository, ["show", `refs/heads/${pull.branch}:${path}`]));
  }

  // A proxy is asked to connect to a host, and then passes on what comes. This one always connects to the server above.
  async #forward(proxy: Deno.TcpListener, port: number) {
    for await (const client of proxy) {
      (async () => {
        await client.read(new Uint8Array(4096)); // CONNECT api.github.com:443
        const server = await Deno.connect({ hostname: "127.0.0.1", port });
        await client.write(new TextEncoder().encode("HTTP/1.1 200 OK\r\n\r\n"));
        await Promise.all([client.readable.pipeTo(server.writable), server.readable.pipeTo(client.writable)]);
      })().catch(() => {}); // either side hung up
    }
  }

  #git(repository: string, args: string[], env: Record<string, string> = {}, input?: Uint8Array) {
    return run("git", ["-C", `${this.dir}/${repository}.git`, ...args], env, input);
  }

  async #gitLine(repository: string, args: string[], env: Record<string, string> = {}, input?: string) {
    return new TextDecoder().decode(
      await this.#git(repository, args, env, input === undefined ? undefined : new TextEncoder().encode(input)),
    ).trim();
  }

  async #createRepository(name: string, files: Files) {
    const dir = `${this.dir}/${name}.git`;
    await run("git", ["init", "--quiet", "--bare", "--initial-branch=main", dir]);
    await this.#git(name, ["config", "http.receivepack", "true"]);
    const entries = [];
    for (const [path, content] of Object.entries(files)) {
      const sha = await this.#gitLine(name, ["hash-object", "-w", "--stdin"], {}, content);
      entries.push({ path, mode: "100644", sha });
    }
    const tree = await this.#writeTree(name, entries);
    await this.#git(name, ["update-ref", "refs/heads/main", await this.#commit(name, tree, "first", [])]);
  }

  async #writeTree(repository: string, entries: { path: string; mode: string; sha: string | null }[], base?: string) {
    const env = { GIT_INDEX_FILE: `${this.dir}/index-${crypto.randomUUID()}` };
    if (base) await this.#git(repository, ["read-tree", base], env);
    const lines = entries.map(({ path, mode, sha }) => `${sha ? mode : "0"} ${sha ?? "0".repeat(40)}\t${path}\n`);
    await this.#gitLine(repository, ["update-index", "--add", "--index-info"], env, lines.join(""));
    return await this.#gitLine(repository, ["write-tree"], env);
  }

  #commit(repository: string, tree: string, message: string, parents: string[]) {
    const who = { NAME: "stand-in", EMAIL: "stand-in@example.com" };
    const env = Object.fromEntries(
      ["AUTHOR", "COMMITTER"].flatMap((role) => Object.entries(who).map(([key, value]) => [`GIT_${role}_${key}`, value])),
    );
    return this.#gitLine(repository, ["commit-tree", tree, "-m", message, ...parents.flatMap((parent) => ["-p", parent])], env);
  }

  async #answer(request: Request): Promise<Response> {
    const { hostname, pathname } = new URL(request.url);
    const answer = hostname === "api.github.com"
      ? await this.#api(request, pathname)
      : hostname === "github.com"
      ? await this.#github(request, pathname)
      : hostname === "proxy.golang.org"
      ? this.#goProxy(pathname)
      : hostname === "hub.docker.com" || hostname === "index.docker.io"
      ? this.#docker(pathname)
      : undefined;
    if (answer) return answer;
    this.notFound.push(`${request.method} https://${hostname}${pathname}`);
    return Response.json({ message: "Not Found" }, { status: 404 });
  }

  // GitHub's API, as far as Renovate uses it for these repositories.
  async #api(request: Request, path: string): Promise<Response | undefined> {
    const body = request.method === "GET" || request.method === "HEAD" ? undefined : await request.json().catch(() => undefined);
    if (path === "/graphql") return await this.#graphql(body);

    const [, owner, name, rest] = path.match(/^\/repos\/([^/]+)\/([^/]+)\/(.+)$/) ?? [];
    if (!owner) return undefined;
    const repository = `${owner}/${name}`;
    const release = rest.match(/^releases\/tags\/v(.+)$/)?.[1];
    if (release && this.world.tools[repository]?.[release] !== undefined) {
      return Response.json(this.#release(repository, release));
    }
    if (!this.world.repositories[repository]) return undefined;

    switch (`${request.method} ${rest}`) {
      case "POST git/trees":
        return Response.json({ sha: await this.#writeTree(repository, body.tree, body.base_tree) }, { status: 201 });
      case "POST git/commits":
        return Response.json({ sha: await this.#commit(repository, body.tree, body.message, body.parents) }, { status: 201 });
      case "POST git/refs":
        await this.#git(repository, ["update-ref", body.ref, body.sha]);
        return Response.json({ ref: body.ref, object: { sha: body.sha } }, { status: 201 });
      case "GET pulls": // none was open before
        return Response.json([]);
      case "POST pulls": {
        const number = this.pullRequests.length + 1;
        const branch = body.head.replace(`${owner}:`, "");
        this.pullRequests.push({ repository, number, title: body.title, branch, autoMerge: null });
        const repo = { full_name: repository, pushed_at: ago(0) };
        return Response.json({
          number,
          node_id: `pull-${number}`,
          title: body.title,
          body: body.body,
          state: "open",
          labels: [],
          user: { login: "tunnel49-weave-renovate[bot]" },
          head: { ref: branch, sha: await this.#gitLine(repository, ["rev-parse", `refs/heads/${branch}`]), repo },
          base: { ref: body.base, repo },
          created_at: ago(0),
          updated_at: ago(0),
        }, { status: 201 });
      }
    }
    const branches = rest.match(/^git\/matching-refs\/(.+)$/)?.[1];
    if (branches) {
      const refs = await this.#gitLine(repository, ["for-each-ref", "--format=%(refname) %(objectname)", `refs/${branches}*`]);
      return Response.json(
        refs.split("\n").filter(Boolean).map((line) => {
          const [ref, sha] = line.split(" ");
          return { ref, object: { sha } };
        }),
      );
    }
    if (/^git\/commits\/\w+$/.test(rest)) return Response.json({ sha: rest.split("/")[2] });
    if (/^commits\/.+\/status$/.test(rest)) return Response.json({ state: "pending", statuses: [] });
    if (/^commits\/.+\/check-runs$/.test(rest)) return Response.json({ total_count: 0, check_runs: [] });
    if (/^(issues|statuses)\//.test(rest) || /^commits\/.+\/statuses$/.test(rest)) return Response.json([]);
    return undefined;
  }

  async #graphql({ query, variables }: { query: string; variables: Record<string, string> }): Promise<Response> {
    if (query.includes("enablePullRequestAutoMerge")) {
      const pull = this.pullRequests.find(({ number }) => `pull-${number}` === variables.pullRequestId)!;
      pull.autoMerge = variables.mergeMethod;
      return Response.json({ data: { enablePullRequestAutoMerge: { pullRequest: { number: pull.number } } } });
    }
    const repository = `${variables.owner}/${variables.name}`;
    const list = (nodes: unknown[]) => ({ nodes, pageInfo: { hasNextPage: false, endCursor: null } });
    const found = (payload: unknown) => Response.json({ data: { repository: { isRepoPrivate: false, payload } } });
    if (query.includes("refs/tags/")) {
      return found(list(
        Object.entries(this.world.actions[repository] ?? {}).map(([version, days]) => ({
          version: `v${version}`,
          target: { type: "Commit", oid: commitOf(repository, version), releaseTimestamp: ago(days) },
        })),
      ));
    }
    if (query.includes("releases(")) {
      return found(list(
        Object.entries(this.world.tools[repository] ?? {}).map(([version, days], id) => ({
          version: `v${version}`,
          releaseTimestamp: ago(days),
          isDraft: false,
          isPrerelease: false,
          url: `https://github.com/${repository}/releases/tag/v${version}`,
          id: id + 1,
          name: `v${version}`,
          description: "",
        })),
      ));
    }
    if (!this.world.repositories[repository]) return Response.json({ data: { repository: null } });
    return Response.json({
      data: {
        repository: {
          id: repository,
          isFork: false,
          parent: null,
          isArchived: false,
          nameWithOwner: repository,
          hasIssuesEnabled: true,
          autoMergeAllowed: true,
          hasVulnerabilityAlertsEnabled: false,
          mergeCommitAllowed: false,
          rebaseMergeAllowed: false,
          squashMergeAllowed: true,
          defaultBranchRef: { name: "main", target: { oid: await this.#gitLine(repository, ["rev-parse", "main"]) } },
          issues: list([]),
          vulnerabilityAlerts: list([]),
        },
      },
    });
  }

  #release(tool: string, version: string) {
    const name = `program_${version}_linux_amd64.tar.gz`;
    const url = `https://github.com/${tool}/releases`;
    return {
      tag_name: `v${version}`,
      html_url: `${url}/tag/v${version}`,
      assets: [{ name, size: fileOf(tool, version).length, browser_download_url: `${url}/download/v${version}/${name}` }],
    };
  }

  async #github(request: Request, path: string): Promise<Response | undefined> {
    const [, tool, version] = path.match(/^\/([^/]+\/[^/]+)\/releases\/download\/v([^/]+)\//) ?? [];
    if (this.world.tools[tool]?.[version] !== undefined) return new Response(fileOf(tool, version));
    const repository = path.match(/^\/([^/]+\/[^/]+)\.git\//)?.[1];
    if (!repository || !this.world.repositories[repository]) return undefined;

    // git's own server, which is a CGI program: https://git-scm.com/docs/git-http-backend
    const input = new Uint8Array(await request.arrayBuffer());
    const output = Buffer.from(
      await run("git", ["http-backend"], {
        GIT_PROJECT_ROOT: this.dir,
        GIT_HTTP_EXPORT_ALL: "1",
        GIT_PROTOCOL: request.headers.get("git-protocol") ?? "",
        PATH_INFO: path,
        QUERY_STRING: new URL(request.url).search.slice(1),
        REQUEST_METHOD: request.method,
        CONTENT_TYPE: request.headers.get("content-type") ?? "",
        CONTENT_LENGTH: String(input.length),
        HTTP_CONTENT_ENCODING: request.headers.get("content-encoding") ?? "",
        REMOTE_USER: "renovate",
      }, input),
    );
    const end = output.indexOf("\r\n\r\n");
    const headers = output.subarray(0, end).toString().split("\r\n").map((line) => line.split(": ", 2) as [string, string]);
    const status = headers.find(([name]) => name === "Status")?.[1];
    return new Response(output.subarray(end + 4), {
      status: status ? parseInt(status) : 200,
      headers: headers.filter(([name]) => name !== "Status"),
    });
  }

  #goProxy(path: string): Response | undefined {
    const [, module, rest] = path.match(/^\/(.+)\/@(v\/.+|latest)$/) ?? [];
    const versions = this.world.goModules[module];
    if (!versions) return undefined;
    if (rest === "v/list") return new Response(Object.keys(versions).map((version) => `v${version}`).join("\n"));
    const version = rest === "latest" ? Object.keys(versions).at(-1)! : rest.match(/^v\/v(.+)\.info$/)?.[1];
    if (!version || versions[version] === undefined) return undefined;
    return Response.json({ Version: `v${version}`, Time: ago(versions[version]) });
  }

  #docker(path: string): Response | undefined {
    if (path === "/v2/") return Response.json({});
    const image = path.match(/^\/v2\/repositories\/(.+)\/tags$/)?.[1];
    if (image && this.world.images[image]) {
      const results = Object.entries(this.world.images[image]).map(([name, days], id) => ({
        id,
        name,
        digest: digestOf(image, name),
        last_updated: ago(days),
        tag_last_pushed: ago(days),
        images: [],
      }));
      return Response.json({ count: results.length, next: null, results });
    }
    const [, name, asked] = path.match(/^\/v2\/(.+)\/manifests\/(.+)$/) ?? [];
    const tag = Object.keys(this.world.images[name] ?? {}).find((tag) => asked === tag || asked === digestOf(name, tag));
    if (!tag) return undefined;
    return Response.json({ schemaVersion: 2, mediaType: "application/vnd.oci.image.index.v1+json", manifests: [] }, {
      headers: { "docker-content-digest": digestOf(name, tag), "content-type": "application/vnd.oci.image.index.v1+json" },
    });
  }
}
