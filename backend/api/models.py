from django.db import models

# Create your models here.

class Tasks(models.Model) :
    STATUS = {
        "PENDING" : 'PENDING',
        "INPROGRESS" : 'INPROGRESS',
        "COMPLETED" : 'COMPLETED',
        "CANCEL" : 'CANCEL',
    }

    title = models.CharField(max_length=50)
    status = models.CharField(max_length=15, choices=STATUS, default="PENDING")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title