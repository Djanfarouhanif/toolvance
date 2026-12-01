# Toolvance backend — Django + DRF served by Gunicorn
FROM python:3.13-slim AS base

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

RUN useradd --system --uid 10001 --home /app toolvance \
    && mkdir -p /app/staticfiles /app/media /app/private_media \
    && chown -R toolvance /app/staticfiles /app/media /app/private_media \
    && chmod +x /app/docker-entrypoint.sh
USER toolvance

EXPOSE 8000
ENTRYPOINT ["/app/docker-entrypoint.sh"]
CMD ["gunicorn", "config.wsgi:application", "--bind", "0.0.0.0:8000", "--workers", "3", "--access-logfile", "-", "--forwarded-allow-ips", "*", "--control-socket", "/tmp/gunicorn.ctl"]
