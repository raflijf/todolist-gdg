
from django.urls import path
from rest_framework import routers

from api.views import TaskViewSet

router = routers.SimpleRouter()
router.register('tasks', TaskViewSet)
urlpatterns = router.urls
