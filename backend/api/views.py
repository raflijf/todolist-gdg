from django.shortcuts import render
from rest_framework import viewsets

from api.models import Tasks
from api.serializer import TaskSerializer

class TaskViewSet(viewsets.ModelViewSet) : 
    queryset = Tasks.objects.all()
    serializer_class  = TaskSerializer