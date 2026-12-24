#!/usr/bin/env bash
set -e

# Script will be in the scripts subdir (hopefully).
code_home=${0%/*}
server_dir=$(dirname $code_home)/server

. ${server_dir}/.env

# I'm not confident enough in pipenv to try to
# run the `gunicorn` through `pipenv run`
venv_dir=$(pipenv --venv)
. ${venv_dir}/bin/activate

exec gunicorn src.main:app -w 1 -k uvicorn.workers.UvicornWorker \
    --bind unix:${SOCKET} \
    --chdir ${server_dir} \
    --no-control-socket \
    --access-logfile='-' \
    --disable-redirect-access-to-syslog