from django.urls import path
from . import views

urlpatterns = [
    path('submit/', views.submit_feedback, name='submit_feedback'),
    path('list/', views.list_feedback, name='list_feedback'),
    path('export/', views.export_csv, name='export_csv'),   # <-- new
      # <-- new
    path('reset/', views.reset_feedback, name='reset_feedback'),
    path('stats/', views.stats, name='stats_api'),
]