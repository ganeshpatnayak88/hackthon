# api/views.py
import json
from django.db import models
import csv
from django.http import JsonResponse, HttpResponse, HttpResponseBadRequest
from django.views.decorators.csrf import csrf_exempt
from .models import Mentor, Feedback

@csrf_exempt
def submit_feedback(request):
    if request.method != 'POST':
        return HttpResponseBadRequest('POST only')

    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        return HttpResponseBadRequest('Invalid JSON')

    name = data.get('name', '') or 'Anonymous'
    mentor_name = data.get('mentor', '') or ''
    week = data.get('week', '') or ''
    rating = data.get('rating')
    comment = data.get('comment', '') or ''

    if rating is None:
        return JsonResponse({'error': 'rating required'}, status=400)

    mentor_obj = None
    if mentor_name:
        mentor_obj, _ = Mentor.objects.get_or_create(name=mentor_name)

    fb = Feedback.objects.create(
        name=name,
        mentor=mentor_obj,
        week=week,
        rating=int(rating),
        comment=comment
    )

    return JsonResponse({'status':'ok','id': fb.id})


def list_feedback(request):
    qs = Feedback.objects.select_related('mentor').order_by('-created_at')[:1000]
    items = []
    for f in qs:
        items.append({
            'id': f.id,
            'name': f.name,
            'mentor': f.mentor.name if f.mentor else '',
            'week': f.week,
            'rating': f.rating,
            'comment': f.comment,
            'created_at': f.created_at.strftime('%Y-%m-%d %H:%M:%S'),
        })
    return JsonResponse(items, safe=False)


def export_csv(request):
    """
    Export all feedback as a CSV download (GET).
    """
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="feedback.csv"'

    writer = csv.writer(response)
    writer.writerow(['id','name','mentor','week','rating','comment','created_at'])

    qs = Feedback.objects.select_related('mentor').all().order_by('id')
    for f in qs:
        writer.writerow([
            f.id,
            f.name,
            f.mentor.name if f.mentor else '',
            f.week,
            f.rating,
            f.comment,
            f.created_at.strftime('%Y-%m-%d %H:%M:%S')
        ])

    return response


@csrf_exempt
def reset_feedback(request):
    if request.method != 'POST':
        return HttpResponseBadRequest('POST only')

    Feedback.objects.all().delete()
    Mentor.objects.all().delete()
    return JsonResponse({'status': 'ok'})
def stats(request):
    items = Feedback.objects.select_related("mentor").all()

    total = items.count()
    avg = items.aggregate(avg=models.Avg("rating"))["avg"] or 0
    mentors = items.values("mentor__name").distinct().count()

    return JsonResponse({
        "total": total,
        "avg": round(avg, 1),
        "mentors": mentors
    })
