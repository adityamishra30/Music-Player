from django.contrib import admin
# pyrefly: ignore [missing-import]
from . models import Song

admin.site.register(Song)
