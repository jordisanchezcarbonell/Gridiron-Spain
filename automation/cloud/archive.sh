#!/usr/bin/env bash
set -euo pipefail
# No private metrics, source text or draft in public artifacts.
tar -cz -C out/social --exclude=history.json . |
  openssl cms -encrypt -binary -aes-256-cbc -outform DER -out "$RUNNER_TEMP/primerdown.cms" automation/cloud/informes.crt
