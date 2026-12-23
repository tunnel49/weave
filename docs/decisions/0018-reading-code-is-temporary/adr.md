# People reading code is temporary, and checks take over

**Decided:** a person's approval of code guards against what the checks can't catch yet. It isn't a principle.
The aim is that people approve what is wanted, as specs, and look closely only where the risk is.

**For your change**
- Don't design something that only works if a person reads the whole diff.
- Put effort in what makes reading less needed: specs that run as tests, checks that can be trusted, and
  reviews that point at the risky places.
- Until a repo has a record that says otherwise, a person approves every merge
  ([0016](../0016-merge-rules-for-the-organization/adr.md)).

**Turned down**
- Reading every change as a lasting rule: it limits the factory to what one person has time to read.
- Merging everywhere without an approval today: we have no good measure yet of which changes are low risk.

**Look again when** changes merged without an approval have caused defects, or there is a measure of risk
([loom#306](https://github.com/tunnel49/loom/issues/306)).

**Evidence:** 2026-12-18 and 2026-12-19, a choice of direction. The first trial is
[weave#38](https://github.com/tunnel49/weave/issues/38).
