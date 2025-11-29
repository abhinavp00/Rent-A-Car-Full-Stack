from django.urls import path,include
from django.conf.urls.static import static
from django.conf import settings
from rest_framework.routers import DefaultRouter
from .views import OwnerViewSet,CarViewSet,CustViewSet

router = DefaultRouter()
router.register(r'owner',OwnerViewSet)
router.register(r'car',CarViewSet)
router.register(r'customer',CustViewSet)

urlpatterns = [
    path("",include(router.urls))
]
