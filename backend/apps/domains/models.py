from django.db import models, transaction

from apps.sites.models import Site, hostname_validator


class Domain(models.Model):
    class SslStatus(models.TextChoices):
        PENDING = "pending", "Pending"
        ACTIVE = "active", "Active"
        EXPIRED = "expired", "Expired"
        ERROR = "error", "Error"

    class VerificationStatus(models.TextChoices):
        PENDING = "pending", "Pending"
        VERIFIED = "verified", "Verified"
        FAILED = "failed", "Failed"

    class AdsenseStatus(models.TextChoices):
        NOT_SUBMITTED = "not_submitted", "Not submitted"
        IN_REVIEW = "in_review", "In review"
        APPROVED = "approved", "Approved"
        REJECTED = "rejected", "Rejected"

    site = models.ForeignKey(Site, on_delete=models.CASCADE, related_name="domains")
    hostname = models.CharField(max_length=253, unique=True, validators=[hostname_validator])
    is_primary = models.BooleanField(default=False)
    ssl_status = models.CharField(max_length=10, choices=SslStatus.choices, default=SslStatus.PENDING)
    verification_status = models.CharField(
        max_length=10, choices=VerificationStatus.choices, default=VerificationStatus.PENDING
    )
    adsense_status = models.CharField(
        max_length=15,
        choices=AdsenseStatus.choices,
        default=AdsenseStatus.NOT_SUBMITTED,
        help_text="Each domain must be reviewed and approved by AdSense before ads are served.",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-is_primary", "hostname"]
        constraints = [
            models.UniqueConstraint(
                fields=["site"], condition=models.Q(is_primary=True), name="one_primary_domain_per_site"
            )
        ]

    def __str__(self) -> str:
        return self.hostname

    def save(self, *args, **kwargs):
        self.hostname = self.hostname.strip().lower()
        with transaction.atomic():
            if self.is_primary:
                Domain.objects.filter(site=self.site, is_primary=True).exclude(pk=self.pk).update(is_primary=False)
            super().save(*args, **kwargs)
            if self.is_primary and self.site.domain != self.hostname:
                Site.objects.filter(pk=self.site_id).update(domain=self.hostname)
