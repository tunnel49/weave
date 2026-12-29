# Each repo has its current design, and a Story keeps it right

**Decided:** the design of a change stands in its issue. Each repo has one page, `docs/design.md`, on how it works now.
History in the repo stands only in decision records. A Story isn't done until the page is right.

**Why:** the design of a change says what was to be different then. Nobody can read from a pile of them how the whole
works today.

**For your Change**
- The page says what the parts are and how they fit together, without plans, dates or history. It links the specs for
  what they do and the records for why, and can link more pages beside it.
- A Task's pull request updates what the Task makes wrong or adds.
- What no single Task covers, such as how the parts of several fit together, gets a last Task in the Story, of a new
  kind, Design. Its review asks whether the page matches `main` and hangs together.
- Whoever closes a Story first compares the page with `main`.
- A repo still on OpenSpec has the page too, but keeps the design of each Change in its `design.md`. Its archived
  Changes go when it leaves OpenSpec, and git keeps them.

**Turned down**
- Reading the design from the archived Changes: each was right on its day, and nothing says which still holds.
- A branch for each Story, merged to `main` with the design in one pull request: it would keep the two together, but the
  Tasks are then integrated late, and we no longer deploy continuously.

**The strongest case against:** nothing checks the page, and a wrong page misleads more than none. The Design Task also
has a pull request of its own. Until that is merged, each part on the page is right, but the overview can lag behind
`main`.

**Look again when** a design goes wrong because the page was, or the Design Tasks find nothing to change.

**Evidence:** 2026-12-29, a choice of direction. No Design Task has been tried, and until our issues have the kind, such
a Task has none. dialekt writes the first such page ([dialekt PR 64](https://github.com/tunnel49/dialekt/pull/64)).
