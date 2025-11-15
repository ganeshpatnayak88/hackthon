from django.contrib import admin
from django.urls import path, include
from django.shortcuts import render

def index(request):
    return render(request, 'index.html')

def submit(request):
    return render(request, 'submit.html')

def feedback(request):
    return render(request, 'feedback.html')

def stats(request):
    return render(request, 'stats.html')

def about(request):
    return render(request, 'about.html')

urlpatterns = [
    path('', index),
    path('submit/', submit),
    path('feedback/', feedback),
    path('stats/', stats),
    path('about/', about),

    # Backend API routes
    path('api/', include('api.urls')),

    # Django admin
    path('admin/', admin.site.urls),
    
]


