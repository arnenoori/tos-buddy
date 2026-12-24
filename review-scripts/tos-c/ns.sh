#!/bin/sh
# runs a command in a private network with stand-in public addresses
D=$(cd "$(dirname "$0")"; pwd)
export D
exec unshare -nm sh -c '
python3 "$D/lo.py"; mount --bind "$D/hosts" /etc/hosts
unset HTTPS_PROXY HTTP_PROXY https_proxy http_proxy ALL_PROXY all_proxy; exec "$@"' sh "$@"
