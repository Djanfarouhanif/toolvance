from rest_framework import serializers, status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core.throttles import ContactThrottle
from apps.sites.models import Site

from .models import ContactMessage


class ContactMessageInputSerializer(serializers.ModelSerializer):
    site = serializers.SlugField(required=False, allow_blank=True)
    # Honeypot: hidden in the UI, bots tend to fill it.
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    class Meta:
        model = ContactMessage
        fields = ["site", "name", "email", "topic", "message", "language", "website"]
        extra_kwargs = {"message": {"min_length": 10, "max_length": 5000}, "name": {"min_length": 2}}

    def validate_site(self, value):
        if not value:
            return None
        return Site.objects.filter(slug=value).first()


class ContactMessageCreateView(APIView):
    """POST /api/v1/contact/"""

    authentication_classes: list = []
    throttle_classes = [ContactThrottle]

    def post(self, request):
        serializer = ContactMessageInputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = dict(serializer.validated_data)
        if data.pop("website", ""):
            # Pretend success so bots learn nothing.
            return Response(status=status.HTTP_201_CREATED)
        ContactMessage.objects.create(**data)
        return Response(status=status.HTTP_201_CREATED)
