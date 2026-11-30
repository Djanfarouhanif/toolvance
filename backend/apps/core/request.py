import re

from django.conf import settings

_COUNTRY_RE = re.compile(r"^[A-Z]{2}$")


def request_country(request) -> str:
    """ISO country code provided by the edge (CDN / proxy). Never derived from or storing the IP."""
    value = (request.META.get(settings.ANALYTICS_COUNTRY_HEADER) or "").strip().upper()
    if value in {"XX", "T1"}:  # unknown / Tor (Cloudflare conventions)
        return ""
    return value if _COUNTRY_RE.match(value) else ""
