#!/bin/sh
# Keep your free DuckDNS name pointing at this machine when its IP changes.
# 1) Register free at https://www.duckdns.org  (sign in, choose a name, copy your token)
# 2) Put your name + token below. Never share the token.
NAME="starscloud"
TOKEN="PASTE-YOUR-DUCKDNS-TOKEN"
curl -s "https://www.duckdns.org/update?domains=$NAME&token=$TOKEN&ip="
echo
# Run every 5 minutes with cron:  */5 * * * * /opt/stars-cloud/ddns-update.sh
