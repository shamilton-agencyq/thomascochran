#!/bin/bash
# MCP Server Wrapper Script
# Loads environment variables from .env.local before running MCP server commands
#
# Usage: This script is called by .mcp.json to load env vars before starting MCP servers
# Each developer should have their own .env.local (gitignored) with their credentials

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

# Load .env.local if it exists
if [ -f "$PROJECT_ROOT/.env.local" ]; then
  set -a
  source "$PROJECT_ROOT/.env.local"
  set +a
fi

# Map NEXT_PUBLIC_ variables to what MCP servers expect (if not already set)
export SANITY_PROJECT_ID="${SANITY_PROJECT_ID:-$NEXT_PUBLIC_SANITY_PROJECT_ID}"
export SANITY_DATASET="${SANITY_DATASET:-$NEXT_PUBLIC_SANITY_DATASET}"
export SANITY_API_TOKEN="${SANITY_API_TOKEN:-$SANITY_API_WRITE_TOKEN}"

# Execute the command passed as arguments
exec "$@"
