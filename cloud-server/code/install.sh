#!/bin/sh
# Install Cloud Server on a fresh Ubuntu/Debian machine (VPS or home server).
set -e
sudo apt-get update && sudo apt-get install -y python3
sudo useradd -r -m -d /opt/cloud-server cloudserver || true
sudo mkdir -p /opt/cloud-server/data
sudo cp server.py /opt/cloud-server/
sudo chown -R cloudserver:cloudserver /opt/cloud-server
cat <<'UNIT' | sudo tee /etc/systemd/system/cloud-server.service
[Unit]
Description=Cloud Server
After=network.target
[Service]
User=cloudserver
WorkingDirectory=/opt/cloud-server
Environment=BASE_DOMAIN=yourdomain.com
Environment=PORT=8080
Environment=DATA_DIR=/opt/cloud-server/data
ExecStart=/usr/bin/python3 /opt/cloud-server/server.py
Restart=always
[Install]
WantedBy=multi-user.target
UNIT
sudo systemctl daemon-reload
sudo systemctl enable --now cloud-server
echo "Running. Open http://YOUR-NAME:8080  (put Caddy in front for HTTPS on port 443)"
