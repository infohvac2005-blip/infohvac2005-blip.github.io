#!/bin/sh
# Daily backup of all customers, sites, storage and mail.
set -e
STAMP=$(date +%F)
tar -czf "/opt/cloud-server/backup-$STAMP.tar.gz" -C /opt/cloud-server data
find /opt/cloud-server -name 'backup-*.tar.gz' -mtime +14 -delete
echo "Backup done: backup-$STAMP.tar.gz"
