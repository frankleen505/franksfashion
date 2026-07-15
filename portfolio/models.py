from django.db import models

# Create your models here.


class Category(models.Model):
    """e.g. Wedding Gowns, Senator Wear, Native Wear, Corporate Wear"""
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)

    class Meta:
        verbose_name_plural = "Categories"

    def __str__(self):
        return self.name


class Service(models.Model):
    """What you offer, shown on the Services page"""
    title = models.CharField(max_length=150)
    description = models.TextField()
    price_from = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    image = models.ImageField(upload_to="services/", blank=True, null=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.title


class Design(models.Model):
    """Each outfit/piece in your portfolio gallery"""
    title = models.CharField(max_length=150)
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name="designs")
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to="designs/")
    is_featured = models.BooleanField(default=False, help_text="Show this on the homepage")
    date_added = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-date_added"]

    def __str__(self):
        return self.title


class Testimonial(models.Model):
    """Customer reviews"""
    customer_name = models.CharField(max_length=100)
    message = models.TextField()
    rating = models.PositiveSmallIntegerField(default=5)  # 1-5 stars
    photo = models.ImageField(upload_to="testimonials/", blank=True, null=True)
    date_added = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.customer_name} ({self.rating}★)"


class Appointment(models.Model):
    """Booking form submissions"""
    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("confirmed", "Confirmed"),
        ("completed", "Completed"),
        ("cancelled", "Cancelled"),
    ]

    full_name = models.CharField(max_length=150)
    phone_number = models.CharField(max_length=30)
    email = models.EmailField(blank=True)
    service = models.ForeignKey(Service, on_delete=models.SET_NULL, null=True, blank=True)
    preferred_date = models.DateField()
    message = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="pending")
    date_submitted = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-date_submitted"]

    def __str__(self):
        return f"{self.full_name} — {self.preferred_date}"