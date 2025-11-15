Peer Feedback Hub — Full project (Django + SQLite backend + Vibrant frontend)
---------------------------------------------------------------------------
How to run (development / hackathon demo):

1) create virtualenv (recommended)
   python -m venv venv
   source venv/bin/activate   # mac/linux
   venv\Scripts\activate    # windows

2) install requirements
   pip install -r requirements.txt

3) run migrations
   python manage.py makemigrations
   python manage.py migrate

4) create a superuser (optional, to view admin)
   python manage.py createsuperuser

5) run the server
   python manage.py runserver

6) Open frontend files in a browser:
   - Open frontend/index.html directly (it will make API calls to http://127.0.0.1:8000/api)
   - Or serve frontend folder with a static server. For local dev, opening the files directly is fine.

Notes:
- The Django backend stores data in SQLite at backend/db.sqlite3
- CORS is enabled for development (CORS_ALLOW_ALL_ORIGINS = True). For production, restrict origins.
- If you want the frontend served by Django, copy the frontend folder into a Django template/static setup or configure static files.
