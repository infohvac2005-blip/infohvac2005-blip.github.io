#!/bin/sh
# Daily backup of all customers, sites, storage and mail.
set -e
STAMP=$(date +%F)
tar -czf "/opt/stars-cloud/backup-$STAMP.tar.gz" -C /opt/stars-cloud data
find /opt/stars-cloud -name 'backup-*.tar.gz' -mtime +14 -delete
echo "Backup done: backup-$STAMP.tar.gz"
