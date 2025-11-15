from django.contrib import admin
from .models import Mentor, Feedback

@admin.register(Mentor)
class MentorAdmin(admin.ModelAdmin):
    list_display = ('name',)

@admin.register(Feedback)
class FeedbackAdmin(admin.ModelAdmin):
    list_display = ('name','mentor','rating','created_at')
    list_filter = ('rating','mentor')
