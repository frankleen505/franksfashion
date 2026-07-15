from django.shortcuts import render

# Create your views here.
from rest_framework import viewsets, permissions
from .models import Category, Service, Design, Testimonial, Appointment
from .serializers import (
    CategorySerializer, ServiceSerializer, DesignSerializer,
    TestimonialSerializer, AppointmentSerializer
)

class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


class ServiceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer


class DesignViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Design.objects.all()
    serializer_class = DesignSerializer
    filterset_fields = ['category', 'is_featured']


class TestimonialViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Testimonial.objects.all()
    serializer_class = TestimonialSerializer


class AppointmentViewSet(viewsets.ModelViewSet):
    """Full CRUD - customers need to be able to CREATE appointments"""
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    http_method_names = ['get', 'post']   # only allow listing + creating, not editing/deleting via API