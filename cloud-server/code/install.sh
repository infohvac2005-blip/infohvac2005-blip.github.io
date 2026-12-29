#!/bin/sh
# Install Stars Cloud Server on a fresh Ubuntu/Debian machine (VPS or home server).
set -e
sudo apt-get update && sudo apt-get install -y python3
sudo useradd -r -m -d /opt/stars-cloud starscloud || true
sudo mkdir -p /opt/stars-cloud/data
sudo cp server.py /opt/stars-cloud/
sudo chown -R starscloud:starscloud /opt/stars-cloud
cat <<'UNIT' | sudo tee /etc/systemd/system/stars-cloud.service
[Unit]
Description=Stars Cloud Server
After=network.target
[Service]
User=starscloud
WorkingDirectory=/opt/stars-cloud
Environment=BASE_DOMAIN=starscloud.duckdns.org
Environment=PORT=8080
Environment=DATA_DIR=/opt/stars-cloud/data
ExecStart=/usr/bin/python3 /opt/stars-cloud/server.py
Restart=always
[Install]
WantedBy=multi-user.target
UNIT
sudo systemctl daemon-reload
sudo systemctl enable --now stars-cloud
echo "Running. Open http://YOUR-NAME:8080  (put Caddy in front for HTTPS on port 443)"
