#!/usr/bin/env sh
set -eu
: "${IMAGE_TAG:?IMAGE_TAG is required}"
: "${VALUES_FILE:=environments/production/values.yaml}"
yq -i ".image.tag = \"${IMAGE_TAG}\"" "$VALUES_FILE"
git add "$VALUES_FILE"
git commit -m "deploy: image ${IMAGE_TAG}"
git push
