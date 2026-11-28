#!/usr/bin/env bash
# Installs every example, checks its generated code is up to date, type-checks and builds it,
# and runs the live checks that need no browser or device. Needs Node 22 and network access.
set -euo pipefail
cd "$(dirname "$0")"

step() { printf '\n\033[1m▶ %s\033[0m\n' "$*"; }

for app in react next vue svelte solid angular react-native node; do
  step "$app: install"
  (cd "$app" && npm ci --no-audit --no-fund)
  step "$app: generated API up to date"
  (cd "$app" && npx jutsu-api check)
done

for app in react vue svelte solid; do
  step "$app: type check + build"
  (cd "$app" && npm run build)
done

step "svelte: svelte-check"
(cd svelte && npx svelte-check --tsconfig ./tsconfig.app.json)

step "angular: build"
(cd angular && npx ng build)

step "next: build (type check + prerender)"
(cd next && npx next build)

step "react-native: type check + live API tests"
(cd react-native && npx tsc --noEmit -p . && npx jest)

step "node: build + run against the live API"
(cd node && npm run build && npm start)

printf '\n\033[32m✔ all examples passed\033[0m\n'
