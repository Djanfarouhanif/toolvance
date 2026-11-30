#!/bin/sh
set -e

# Run one-off setup only for the web process (not for the scheduler).
if [ "${RUN_MIGRATIONS:-1}" = "1" ]; then
  python manage.py migrate --noinput
  python manage.py collectstatic --noinput
  python manage.py seed_toolvance
fi

exec "$@"
