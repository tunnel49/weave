// What we rely on Renovate for (tunnel49/weave#168): the version pinned in .github/workflows/renovate.yaml runs with our own
// renovate/config.json5 on a few small repositories, and the tests look at the pull requests that it opens.
//
// Run with: deno test --allow-all renovate/test   (needs docker, git and openssl)
import assert from "node:assert/strict";
import { checksumOf, commitOf, digestOf, type PullRequest, StandIn } from "./stand_in.ts";

const root = new URL("../..", import.meta.url).pathname;
const [, image] = (await Deno.readTextFile(`${root}/.github/workflows/renovate.yaml`)).match(/^ +IMAGE: (\S+)$/m)!;

const tool = "rhysd/actionlint";
const uses = (action: string) => `      - uses: ${action}@${commitOf(action, "1.0.0")} # v1.0.0\n`;
const workflow = (steps: string) => `on: push\njobs:\n  ci:\n    runs-on: ubuntu-latest\n    steps:\n${steps}`;
const goMod = (...modules: string[]) =>
  `module example.com/app\n\nrequire (\n${modules.map((name) => `\texample.com/${name} v1.0.0\n`).join("")})\n`;

const github = await StandIn.start({
  goModules: {
    "example.com/small": { "1.0.0": 90, "1.1.0": 30 },
    "example.com/young": { "1.0.0": 90, "1.1.0": 3 },
    "example.com/big": { "1.0.0": 90 },
    "example.com/big/v2": { "2.0.0": 30 },
  },
  actions: {
    "example/small-action": { "1.0.0": 90, "1.1.0": 30 },
    "example/big-action": { "1.0.0": 90, "2.0.0": 30 },
  },
  images: { "renovate/renovate": { "1.0.0": 90, "1.1.0": 30 } },
  tools: { [tool]: { "1.0.0": 90, "1.1.0": 30 } },
  repositories: {
    "tunnel49/loom": {
      "go.mod": goMod("small", "young", "big"),
      ".github/workflows/ci.yaml": workflow(uses("example/small-action") + uses("example/big-action")),
      ".github/workflows/lint.yaml": workflow(
        "      - run: ./lint.sh\n        env:\n" +
          `          # renovate: datasource=github-release-attachments depName=${tool}\n` +
          `          ACTIONLINT_VERSION: 1.0.0\n          ACTIONLINT_SHA256: ${checksumOf(tool, "1.0.0")}\n`,
      ),
    },
    "tunnel49/tackler": { "go.mod": goMod("small") },
    "tunnel49/weave": {
      ".github/workflows/renovate.yaml": workflow(
        uses("example/small-action") +
          `      - run: ./run.sh\n        env:\n          IMAGE: docker.io/renovate/renovate:1.0.0@${
            digestOf("renovate/renovate", "1.0.0")
          }\n`,
      ),
    },
    "tunnel49/dialekt": { "README.md": "Nothing to update\n" },
    "tunnel49/temple": { "README.md": "Nothing to update\n" },
    "tunnel49/loom-e2e": { "README.md": "Nothing to update\n" },
  },
});

const renovate = await new Deno.Command("docker", {
  args: [
    ..."run --rm --network host".split(" "),
    ...[
      "--volume",
      `${root}/renovate/config.json5:/renovate/config.json5:ro`,
      "--volume",
      `${github.certificate}:/stand-in.pem:ro`,
    ],
    ...Object.entries({
      RENOVATE_CONFIG_FILE: "/renovate/config.json5",
      RENOVATE_TOKEN: "ghs_made_up",
      RENOVATE_USERNAME: "tunnel49-weave-renovate[bot]",
      RENOVATE_GIT_AUTHOR: "Renovate <renovate@example.com>", // it would ask GitHub for the App's address
      RENOVATE_FORCE: '{"schedule":["at any time"],"prConcurrentLimit":0}', // whatever day it is, and all at once
      RENOVATE_OSV_VULNERABILITY_ALERTS: "false", // a large file with all known security holes
      HTTPS_PROXY: github.proxy,
      NODE_EXTRA_CA_CERTS: "/stand-in.pem",
      GIT_SSL_CAINFO: "/stand-in.pem",
    }).flatMap(([name, value]) => ["--env", `${name}=${value}`]),
    image,
  ],
}).output();
const log = new TextDecoder().decode(renovate.stdout) + new TextDecoder().decode(renovate.stderr);

/** The pull request in the repository whose branch has the text in the file. */
async function pullRequestWith(repository: string, path: string, text: string): Promise<PullRequest | undefined> {
  for (const pull of github.pullRequests) {
    if (pull.repository === repository && (await github.read(pull, path)).includes(text)) return pull;
  }
}

let shown = false;
function scenario(name: string, check: () => Promise<void>) {
  Deno.test(name, async () => {
    try {
      assert.equal(renovate.code, 0, "Renovate failed");
      await check();
    } catch (error) {
      if (!shown) {
        console.log("Pull requests:", github.pullRequests, "\nNot found:", github.notFound, "\nRenovate's log:\n" + log);
      }
      shown = true;
      throw error;
    }
  });
}

scenario("A small update merges by itself", async () => {
  const pull = await pullRequestWith("tunnel49/loom", "go.mod", "example.com/small v1.1.0");
  assert.equal(pull?.autoMerge, "SQUASH");
});

scenario("A new version waits 7 days", async () => {
  // The library is looked at: its newer version is the only thing that is left out.
  assert.ok(await pullRequestWith("tunnel49/loom", "go.mod", "example.com/young v1.0.0"));
  assert.equal(await pullRequestWith("tunnel49/loom", "go.mod", "example.com/young v1.1.0"), undefined);
});

scenario("A major version waits for a person", async () => {
  const pull = await pullRequestWith("tunnel49/loom", "go.mod", "example.com/big/v2 v2.0.0");
  assert.ok(pull);
  assert.equal(pull.autoMerge, null);
  assert.match(await github.read(pull, "go.mod"), /example\.com\/small v1\.0\.0/); // one of its own
});

scenario("tackler waits for a person", async () => {
  const pull = await pullRequestWith("tunnel49/tackler", "go.mod", "example.com/small v1.1.0");
  assert.ok(pull);
  assert.equal(pull.autoMerge, null);
});

scenario("GitHub's actions are split", async () => {
  const path = ".github/workflows/ci.yaml";
  const small = await pullRequestWith("tunnel49/loom", path, commitOf("example/small-action", "1.1.0"));
  const big = await pullRequestWith("tunnel49/loom", path, commitOf("example/big-action", "2.0.0"));
  assert.ok(small && big);
  assert.notEqual(small.number, big.number);
  assert.equal(small.autoMerge, "SQUASH");
  assert.equal(big.autoMerge, null);
});

scenario("A tool pinned by hand gets its new checksum", async () => {
  const pull = await pullRequestWith("tunnel49/loom", ".github/workflows/lint.yaml", "ACTIONLINT_VERSION: 1.1.0");
  assert.ok(pull);
  assert.ok(
    (await github.read(pull, ".github/workflows/lint.yaml")).includes(`ACTIONLINT_SHA256: ${checksumOf(tool, "1.1.0")}\n`),
  );
});

scenario("Renovate updates itself", async () => {
  const path = ".github/workflows/renovate.yaml";
  const itself = await pullRequestWith("tunnel49/weave", path, `renovate:1.1.0@${digestOf("renovate/renovate", "1.1.0")}`);
  const action = await pullRequestWith("tunnel49/weave", path, commitOf("example/small-action", "1.1.0"));
  assert.ok(itself && action);
  assert.notEqual(itself.number, action.number);
  assert.equal(itself.autoMerge, "SQUASH");
  assert.equal(action.autoMerge, null);
});

Deno.test.afterAll(() => github.stop());
