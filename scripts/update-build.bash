#!/usr/bin/env bash
set -ex

script_home=${0%/*}
app_dir=$(dirname "${script_home}")

cd "${app_dir}"

git pull

(
    cd client
    pnpm install
    pnpm run build
)

(
    cd server
    . .venv/bin/activiate
    pip install -r requirements.txt
)

find .  -name '__pycache__'  -prune  -o \
    -name '.venv' -prune -o \
    -name '.git' -prune -o \
    -print0 | xargs -0 chmod o-rwx,g-w