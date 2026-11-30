from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core.request import request_country
from apps.core.throttles import AnalyticsThrottle

from .models import AnalyticsEvent
from .serializers import AnalyticsEventInputSerializer


class AnalyticsEventCreateView(APIView):
    """POST /api/v1/analytics/events/ — anonymous, rate limited, no cookies, no IP stored."""

    authentication_classes: list = []
    throttle_classes = [AnalyticsThrottle]

    def post(self, request):
        serializer = AnalyticsEventInputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        AnalyticsEvent.objects.create(**serializer.validated_data, country=request_country(request))
        return Response(status=status.HTTP_202_ACCEPTED)
