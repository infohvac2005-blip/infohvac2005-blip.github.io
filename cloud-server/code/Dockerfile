FROM python:3.12-alpine
WORKDIR /app
COPY server.py .
ENV PORT=8080 DATA_DIR=/data BASE_DOMAIN=starscloud.duckdns.org
VOLUME ["/data"]
EXPOSE 8080
CMD ["python3","server.py"]
