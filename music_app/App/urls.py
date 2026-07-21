from django.urls import path
# pyrefly: ignore [missing-import]
from . import views
app_name="App"

urlpatterns = [
    path("", views.index, name="index"),
]


