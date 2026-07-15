from django.contrib import admin

# Register your models here.
from .models import Category, Service, Design, Testimonial, Appointment

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ["name", "slug"]
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ["title", "price_from", "is_active"]
    list_filter = ["is_active"]


@admin.register(Design)
class DesignAdmin(admin.ModelAdmin):
    list_display = ["title", "category", "is_featured", "date_added"]
    list_filter = ["category", "is_featured"]
    search_fields = ["title"]


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ["customer_name", "rating", "date_added"]


@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
    list_display = ["full_name", "phone_number", "service", "preferred_date", "status"]
    list_filter = ["status", "preferred_date"]