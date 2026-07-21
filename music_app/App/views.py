from django.shortcuts import render,redirect
# pyrefly: ignore [missing-import]
from . models import Song
from django.core.paginator import Paginator
from django.db.models import Q

def index(request):
    query = request.GET.get('q', '').strip()
    songs = Song.objects.all()
    
    if query:
        songs = songs.filter(Q(title__icontains=query) | Q(artist__icontains=query))
        
    paginator = Paginator(songs, 1)
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)
    
    context = {
        "page_obj": page_obj,
        "query": query
    }
    return render(request,"index.html",context)