from rest_framework.throttling import AnonRateThrottle


class AnalyticsThrottle(AnonRateThrottle):
    scope = "analytics"


class ContactThrottle(AnonRateThrottle):
    scope = "contact"


class LoginThrottle(AnonRateThrottle):
    scope = "login"
