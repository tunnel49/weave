# Turns Renovate's log (a JSON object a line, https://docs.renovatebot.com/logging/) into a request for Grafana's OTLP
# address, and adds the line "run ended". Used by .github/workflows/renovate.yaml:
#
#   jq -n --arg result success --arg trigger schedule --arg url … --arg dry_run false -f renovate/log.jq renovate.ndjson
def attribute: {key, value: {stringValue: (.value | tostring)}};
def attributes: with_entries(select(.value != null)) | to_entries | map(attribute);

# Renovate's levels are numbers.
def level: if . >= 50 then ["ERROR", 17] elif . >= 40 then ["WARN", 13] else ["INFO", 9] end;

# "2026-12-29T16:28:08.235Z" as nanoseconds since 1970.
def nanoseconds: capture("(?<seconds>.*)\\.(?<milliseconds>[0-9]{3})Z$") | "\(.seconds + "Z" | fromdate)\(.milliseconds)000000";

def record($time; $level; $text; $about):
  {timeUnixNano: $time, severityText: $level[0], severityNumber: $level[1], body: {stringValue: $text},
   attributes: ($about + {dry_run: $dry_run, url: $url} | attributes)};

{resourceLogs: [{
  resource: {attributes: ({"service.name": "renovate"} | attributes)},
  scopeLogs: [{logRecords: ([
    inputs
    # What else a warning or an error holds, such as the error's text, goes on its line.
    | del(.name, .hostname, .pid, .v, .logContext, .renovateVersion, .time, .level, .msg, .repository, .branch, .packageFile, .err.stack?) as $rest
    | record(.time | nanoseconds; .level | level;
        .msg + if .level >= 40 and $rest != {} then " " + ($rest | tojson | .[:4000]) else "" end;
        {repository, branch, package_file: .packageFile})
  ] + [
    record("\(now | floor)000000000"; if $result == "success" then ["INFO", 9] else ["ERROR", 17] end; "run ended: \($result)";
      {event: "run ended", result: $result, trigger: $trigger})
  ])}]
}]}
