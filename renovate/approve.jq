# Says whether a pull request by Renovate is approved without a person (decision 0040): "approve", or why it isn't. Used by
# .github/workflows/renovate.yaml, with GitHub's answers on the pull request, its commits and its reviews:
#
#   jq -rn --arg renovate … --arg approver … --slurpfile pull … --slurpfile commits … --slurpfile reviews … -f renovate/approve.jq
#
# A commit's author is only a claim. GitHub signs a commit by an App itself, and then the claim is right.
$pull[0] as $pull | $commits[0] as $commits | $reviews[0] as $reviews
| if $pull.user.login != $renovate then "Renovate didn't open it"
  elif $pull.auto_merge == null then "waits for a person: Renovate hasn't set it to merge by itself"
  elif $pull.auto_merge.enabled_by.login != $renovate then "waits for a person: \($pull.auto_merge.enabled_by.login) set it to merge, not Renovate"
  elif ($commits | length) == 0 or ($commits | length) != $pull.commits or $commits[-1].sha != $pull.head.sha then
    "waits for a person: its commits couldn't all be read"
  elif $commits | all(.author.login == $renovate and .committer.login == "web-flow" and .commit.verification.verified) | not then
    "waits for a person: not every commit is by Renovate"
  elif $reviews | any(.user.login == $approver and .state == "APPROVED" and .commit_id == $pull.head.sha) then "is approved already"
  else "approve" end
