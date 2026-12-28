#!/usr/bin/env bash

# This needs to be run by the owner of the database.

# The .env file needs to be correct before running this.

# This will create the database if it does not exist, or
# safely migrate the database to the new schema.

set -ex

# Script will be in the scripts subdir (hopefully).
code_home=${0%/*}
server_dir=$(dirname $code_home)/server

cd ${server_dir}

. .venv/bin/activate

python -m src.create_db