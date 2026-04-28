#!/usr/bin/env bash
# Build script for Render / generic Linux deploys
set -o errexit

pip install -r requirements.txt
python manage.py collectstatic --noinput
python manage.py migrate --noinput
