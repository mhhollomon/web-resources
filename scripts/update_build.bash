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

