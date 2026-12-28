#!/usr/bin/env bash
set -ex

# Script will be in the scripts subdir (hopefully).
code_home=${0%/*}
server_dir=$(dirname $code_home)/server

cd $server_dir

. ${server_dir}/.env

. ${server_dir}/.venv/bin/activate

exec gunicorn src.main:app -w 1 -k uvicorn.workers.UvicornWorker \
    --bind ${BIND_ADDR} \
    --chdir ${server_dir} \
    --no-control-socket \
    --access-logfile='-' \
    --disable-redirect-access-to-syslog