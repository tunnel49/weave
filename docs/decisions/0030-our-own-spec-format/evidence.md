# Evidence: our own format for specs

2026-12-26, on loom `9e3971d`, tackler `b187691` and OpenSpec 2.3.0.

## What we use of OpenSpec
Two commands: `validate` in ci, and `archive` when a change is built. Behind them are 65 other packages and about 6,700
lines of JavaScript ([weave#71](https://github.com/tunnel49/weave/issues/71)). No step of the factory uses its skills.
OpenSpec's [changelog](https://github.com/Fission-AI/OpenSpec/blob/main/CHANGELOG.md) for 2.3.0 says of archive's merge:
"We'll continue fixing bugs, but don't plan to add new merge features."

## How small a merge can be
A script of about 40 lines merged every change archived on `main` again, and its result was compared with the spec in
the same commit. Blank lines weren't compared.

| Repo | Specs merged | Same requirements | Others |
|---|---|---|---|
| loom | 122 | 121 | 1 |
| loom-e2e | 3 | 3 | 0 |
| tackler | 361 | 331 | 30: 16 differ, 10 refused, 4 where the spec was deleted |

- In 33 of loom's 121 and 75 of tackler's 331, the order of the requirements or the Purpose differed.
- loom's one difference was corrected by hand ([PR 541](https://github.com/tunnel49/loom/pull/541)). The change had been
  written before `main` got a newer text for the same requirement, and merging it would have put the old text back
  without a word. So before each build, what a proposal changes is compared with `main`.
- tackler's 30 weren't looked into one by one. One commit there can archive several changes that build on each other, and
  the script took them by name.

So the merge itself is small, and what needs care is a proposal that has become out of date. The first change to be
built can use these past merges as its tests.

## Why scenarios and not requirements
OpenSpec's changed requirement repeats all its scenarios. In our archives, 567 requirements were changed so, and 1,034
of the 1,854 scenarios written in them were copied without a change. Nobody can see that when reading the proposal.

Names can identify scenarios: of 1,766 in loom and tackler, one name is used twice in the same spec.

## The form
```markdown
## ADDED Scenarios

### Requirement: Counts each distinct line

#### Scenario: A blank line between two others
- **WHEN** …
- **THEN** …

## MODIFIED Scenarios

### Requirement: Counts each distinct line

#### Scenario: Empty input
- **WHEN** …
- **THEN** …

## REMOVED Scenarios

### Requirement: Counts each distinct line

#### Scenario: The last line has no line ending
```

- The requirement's heading only says where the scenario belongs. A new scenario comes last in it.
- `ADDED Requirements` brings a new requirement with all its scenarios. `REMOVED Requirements` takes one away with all of
  them.
- `MODIFIED Requirements` holds the requirement's new text and no scenarios. The scenarios stay as they are.
- `RENAMED Scenarios` and `RENAMED Requirements` have OpenSpec's lines `FROM:` and `TO:`. There were 12 renames in our
  archives. Without them, a new name looks like one scenario removed and another added.
- `MODIFIED Purpose` holds the spec's whole new purpose. The list `Uses:` of the vocabularies that a spec takes its
  sentences from stands there, so a proposal can add one or move to another version. OpenSpec passes over such a change
  without a warning. A new spec brings its `Purpose` as today.
- `MODIFIED Requirements` means something else here than in OpenSpec. So no
  file is read in both ways: a proposal in the new form says so, and what already waits on `main` is finished as it began.

## What the check finds, and when
| Fault | Found by |
|---|---|
| A changed, removed or renamed scenario that `main` doesn't have, or an added one that it has | the merge, in memory |
| A vocabulary under `Uses:` that isn't there in that version | dialekt reading the merged spec, its purpose included |
| A line that isn't a step, or a scenario without a check | dialekt reading the merged spec |
| A sentence that nobody has defined, and that the proposal doesn't list | dialekt, with `main`'s words and the listed ones |
| A listed sentence that can be read as one that exists | dialekt's check for clashes |
| A listed sentence that the build didn't define | the build's own ci, which has only the real words |

dialekt's words are plain text, and a spec can be checked against them without running a function
([its proposal](https://github.com/tunnel49/loom/pull/766)). That is why a proposal can bring words that have no code
yet. A person approves those words along with the scenarios.

The check runs three times. The agent that writes the proposal runs it and can correct what it finds. It runs again on
the finished proposal, before anyone reads it. And it runs before the build, since `main` may have changed. The merge
should never be the first to find a fault.

## Changes in order
Each is one small change, and no Task is filed before the record is approved. Those marked *by hand* touch workflows or
Tackler, where the factory can't work.

1. finalize merges a change into the specs with our own Go code, in OpenSpec's form. This ends `npm ci` there.
2. A command in Go checks specs and changes. *By hand:* the ci of loom, loom-e2e and tackler runs it in place of
   `validate`. OpenSpec is then gone from every build.
3. The step `propose` runs the same check itself and corrects what it finds.
4. Proposals are written for single scenarios.
5. The check reads the merged spec with dialekt, and takes the words that a proposal lists. This waits for
   [loom#762](https://github.com/tunnel49/loom/issues/762).

Where proposals wait, and what happens to the archive on `main`, is decided separately
([loom#700](https://github.com/tunnel49/loom/issues/700)). These changes don't depend on it.

Not tested: the form for scenarios, and the check with dialekt, which isn't built.
