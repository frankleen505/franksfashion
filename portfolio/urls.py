from rest_framework.routers import DefaultRouter
from .views import (
    CategoryViewSet, ServiceViewSet, DesignViewSet,
    TestimonialViewSet, AppointmentViewSet
)

router = DefaultRouter()
router.register('categories', CategoryViewSet)
router.register('services', ServiceViewSet)
router.register('designs', DesignViewSet)
router.register('testimonials', TestimonialViewSet)
router.register('appointments', AppointmentViewSet)

urlpatterns = router.urls