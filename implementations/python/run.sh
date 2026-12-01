#!/bin/sh
# Convenience launcher: run.sh <data-directory> [--client NAME]
exec python3 "$(dirname "$0")/server.py" "$@"
