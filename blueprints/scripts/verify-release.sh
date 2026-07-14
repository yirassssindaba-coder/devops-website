#!/usr/bin/env sh
set -eu
: "${HEALTH_URL:?HEALTH_URL is required}"
for attempt in $(seq 1 12); do
  if curl --fail --silent --show-error "$HEALTH_URL" >/dev/null; then echo "release healthy"; exit 0; fi
  sleep 10
done
echo "release verification failed" >&2
exit 1
