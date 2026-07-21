$(function() {
    // Global player instance holder for click-to-seek
    window.currentPlayer = null;

    // Helper: Convert time string "M:SS" or "MM:SS.xx" to seconds
    function timeToSeconds(timeStr) {
        if (!timeStr) return 0;
        const parts = timeStr.split(':').map(parseFloat);
        if (parts.length === 2) {
            return parts[0] * 60 + parts[1];
        }
        return parseFloat(timeStr) || 0;
    }

    // Lyrics handling variables
    let lyricsData = [];
    const lyricsList = document.getElementById('lyrics-list');

    if (lyricsList) {
        const rawLyrics = lyricsList.getAttribute('data-lyrics');
        try {
            if (rawLyrics && rawLyrics.trim() !== '') {
                lyricsData = JSON.parse(rawLyrics);
            }
        } catch (e) {
            console.error("Error parsing lyrics JSON:", e);
        }

        // Render lyrics inside the list
        if (Array.isArray(lyricsData) && lyricsData.length > 0) {
            lyricsList.innerHTML = '';
            lyricsData.forEach((item, index) => {
                const line = document.createElement('div');
                line.className = 'lyric-line';
                line.id = `lyric-line-${index}`;
                line.setAttribute('data-time', item.time);
                line.innerText = item.lyrics;

                // Click to seek to lyric line
                line.addEventListener('click', function() {
                    const targetSeconds = timeToSeconds(item.time);
                    if (window.currentPlayer) {
                        window.currentPlayer.setCurrentTime(targetSeconds);
                        window.currentPlayer.play();
                    }
                });

                lyricsList.appendChild(line);
            });
        } else {
            lyricsList.innerHTML = `
                <div class="no-lyrics-ill">
                    <i class="fa-solid fa-microphone-slash"></i>
                    <h3>Instrumental</h3>
                    <p>No lyrics available for this track.</p>
                </div>
            `;
        }
    }

    // Function to update lyrics styling and scrolling
    function updateLyrics(currentTime) {
        if (!lyricsData || lyricsData.length === 0) return;

        let activeIndex = -1;
        for (let i = 0; i < lyricsData.length; i++) {
            if (currentTime >= timeToSeconds(lyricsData[i].time)) {
                activeIndex = i;
            } else {
                break;
            }
        }

        if (activeIndex !== -1) {
            const lines = lyricsList.querySelectorAll('.lyric-line');
            lines.forEach((line, index) => {
                if (index === activeIndex) {
                    if (!line.classList.contains('active-lyric')) {
                        line.classList.add('active-lyric');
                        // Center the active lyric line inside the wrapper
                        const containerHeight = lyricsList.clientHeight;
                        const lineTop = line.offsetTop;
                        const lineHeight = line.clientHeight;
                        lyricsList.scrollTo({
                            top: lineTop - (containerHeight / 2) + (lineHeight / 2),
                            behavior: 'smooth'
                        });
                    }
                } else {
                    line.classList.remove('active-lyric');
                }
            });
        }
    }

    // Initialize MediaElement Player
    const mediaElement = $('audio.fc-media');
    if (mediaElement.length) {
        mediaElement.mediaelementplayer({
            audioHeight: 50,
            features: ['playpause', 'current', 'duration', 'progress', 'volume'],
            alwaysShowControls: true,
            timeAndDurationSeparator: '<span>/</span>',
            success: function(media, originalNode, instance) {
                window.currentPlayer = media;

                // Play / Pause / Ended hooks for UI wave visualizer, cover rotation, and auto-pagination
                media.addEventListener('play', function() {
                    $('#visualizer-wave').addClass('playing');
                    $('#player-cover').addClass('cover-spin');
                });

                media.addEventListener('pause', function() {
                    $('#visualizer-wave').removeClass('playing');
                    $('#player-cover').removeClass('cover-spin');
                });

                media.addEventListener('ended', function() {
                    $('#visualizer-wave').removeClass('playing');
                    $('#player-cover').removeClass('cover-spin');
                    
                    // Auto-advance to the next track if repeat is disabled
                    const isRepeatActive = $('#btn-repeat').hasClass('active');
                    if (isRepeatActive) {
                        media.play();
                    } else {
                        const nextBtn = document.querySelector('.custom-controls-row a.next-btn');
                        if (nextBtn && nextBtn.getAttribute('href') !== '#' && nextBtn.getAttribute('href') !== '') {
                            window.location.href = nextBtn.getAttribute('href');
                        }
                    }
                });

                // Sync lyrics scrolling on playback tick
                media.addEventListener('timeupdate', function() {
                    updateLyrics(media.currentTime);
                });
            }
        });
    }

    // Interactive button controls (Shuffle & Repeat toggles)
    $('#btn-shuffle').on('click', function() {
        $(this).toggleClass('active');
    });

    $('#btn-repeat').on('click', function() {
        $(this).toggleClass('active');
    });

    // Mock play actions for recommended songs
    $('.rec-play-btn').on('click', function(e) {
        e.stopPropagation();
        alert("Playing recommended track: " + $(this).siblings('.rec-details').find('h4').text());
    });
});