const tracks = document.querySelectorAll('.track');
const video = document.getElementById('video');
const nowPlaying = document.getElementById('now-playing');


let currentTrack = 0;
let playlist = [];

// extract video IDs from YouTube links
function getVideoId(link) {
    try {

        //converts link into url object
        const url = new URL(link);

        //for shortened youtube links
        if (url.hostname === 'youtu.be') {
            return url.pathname.split('/')[1];
        }

        //gets the video id from these types of links
        if (url.hostname === 'www.youtube.com' ||
            url.hostname === 'youtube.com' ||
            url.hostname === 'm.youtube.com') {
            return url.searchParams.get('v');
        }

    } catch (error) {
        return null;
    }

    return null;
}

// create playlist
tracks.forEach(function (track) {
    //get the video id from the link
    const videoId = getVideoId(track.dataset.url);

    //checks for valid characters in the link
    if (videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId)) {

        //add the songs video ID, title, artist to the playlist
        playlist.push({
            videoId: videoId,
            title: track.dataset.title,
            artist: track.dataset.artist
        });
    }
});

// Display a song, autoplay is off
function loadSong(autoplay = false) {
    if (playlist.length === 0) {
        nowPlaying.textContent = 'No songs available yet.';
        return;
    }

    const song = playlist[currentTrack];

    //updates the iframe with the link
    video.src = 'https://www.youtube.com/embed/' +
        song.videoId + (autoplay ? '?autoplay=1' : '');

        // shows the current song title and artist
    nowPlaying.textContent = song.title + ' - ' + song.artist;
}

// back button
document.getElementById('previous')
    .addEventListener('click', function () {
        if (playlist.length === 0) return;

        currentTrack = (currentTrack - 1 + playlist.length)
            % playlist.length;

        loadSong();
    });


// next button
document.getElementById('next')
    .addEventListener('click', function () {
        if (playlist.length === 0) return;

        currentTrack = (currentTrack + 1) % playlist.length;

        loadSong();
    });

// Play button
document.getElementById('play')
    .addEventListener('click', function () {
        loadSong(true);
    });

// Load the first song
loadSong();
