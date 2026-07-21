# Tunes - Premium Music Streaming Web App

Tunes is a modern, high-fidelity music player web application built with a premium **Black & Spotify Green** aesthetic. Designed with a focus on immersive user experience, it features dynamic cover art animations, synchronized scrolling lyrics, a visual wave equalizer, and a responsive glassmorphism layout.

---

## Key Features

1. **Tokyo Midnight & Spotify Green Styling**:
   - Modern glassmorphism panels featuring frosted backdrops (`backdrop-filter`) and green glowing borders.
   - Clean, high-impact typography utilizing Google Font **Poppins** and **Outfit**.
   - Floating animated color blobs in the background to add depth and motion.

2. **Hero Player (Split Layout)**:
   - **Cover Art Rotation**: Album art slowly spins when the track is playing.
   - **Glow Backdrop**: Generates a blurred background reflection matching the current cover.
   - **Track Navigation**: Previous and next buttons allow seamless scrolling and loop wrap-around.
   - **Equalizer Visualizer**: Bouncing wave bars animate in response to active play states.

3. **Synced & Interactive Lyrics**:
   - Displays time-coded lyrics dynamically line-by-line.
   - Active lyrics scale up and glow green in the center of the viewport, with automatic smooth scrolling.
   - **Click-to-Seek**: Users can click directly on any lyric line to jump the player directly to that time in the song.

4. **Integrated Dashboard Panels**:
   - **Recommended Songs**: Grid of recommended tracks with hover lift states and quick play triggers.
   - **Popular Playlists**: 4 vibrant gradient mixers (Chill, Workout, Focus, Night Drive).
   - **Popular Artists**: Circular avatars showcasing fan base statistics.
   - **Recently Played**: Scrollable row of recently accessed tracks.

---

## App Interface Preview

### 1. Main Player Dashboard
![Tunes Player Dashboard](screenshots/player.png)

### 2. Recommended Tracks & Popular Mixes
![Recommended and Playlists](screenshots/recommended.png)

### 3. Recently Played Tracks
![Recently Played](screenshots/recently_played.png)

---

## Project Structure

```
music_app/
├── App/
│   ├── static/
│   │   ├── style.css      # Core premium stylesheet
│   │   └── script.js      # Player hooks, lyrics sync & seeking
│   ├── templates/
│   │   ├── index.html     # HTML page shell
│   │   └── main.html      # Navbar, player card & auxiliary grids
│   ├── models.py          # Song models schema
│   ├── views.py           # Multi-field query search & paginator logic
│   └── urls.py            # Route mappings
├── music_app/
│   ├── settings.py        # Django settings, static & media root setups
│   └── urls.py            # Global url routing & static files serving
├── media/                 # Uploaded track files & artwork images
└── db.sqlite3             # Database file
```

---

## Setup & Run Instructions

To run the Tunes app locally on your machine, follow these steps:

### 1. Clone the repository and navigate inside:
```bash
git clone https://github.com/adityamishra30/Music-Player.git
cd Music-Player
```

### 2. Set up a virtual environment (optional but recommended):
```bash
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

### 3. Install Django & required dependencies:
```bash
pip install django Pillow
```

### 4. Apply Database Migrations:
```bash
python music_app/manage.py migrate
```

### 5. Start the local server:
```bash
python music_app/manage.py runserver
```

Open your browser and navigate to `http://127.0.0.1:8000/` to stream!
