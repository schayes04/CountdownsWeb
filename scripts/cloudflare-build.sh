#!/usr/bin/env bash
# Workers Builds runs this to build the site into _site/, which wrangler.jsonc serves.
# Same checks and build as the GitHub Pages workflow.
set -euo pipefail

node --test scripts/validate-holiday-dates.mjs scripts/validate-anniversary.mjs scripts/validate-days-until.mjs scripts/validate-tool-locales.mjs
node scripts/generate-holiday-dates.mjs --check

bundle install
JEKYLL_ENV=production bundle exec jekyll build --destination _site
