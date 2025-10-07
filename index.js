let audio = document.getElementById('audio');
let upload = document.getElementById('upload');
let playlist = document.getElementById('playlist');
let volume = document.getElementById('volume');

let tracks = [];
let current = 0;

upload.addEventListener('change', function(e) {
  let files = Array.from(e.target.files);
  files.forEach(file => {
    let url = URL.createObjectURL(file);
    tracks.push({ name: file.name, src: url });
  });
  renderPlaylist();
  if (tracks.length === files.length) playSong(0);
});

function renderPlaylist() {
  playlist.innerHTML = '';
  tracks.forEach((t, i) => {
    let li = document.createElement('li');
    li.textContent = t.name;
    li.className = (i === current) ? 'active' : '';
    li.onclick = () => playSong(i);
    playlist.appendChild(li);
  });
}

function playSong(i) {
  current = i;
  audio.src = tracks[i].src;
  audio.play();
  renderPlaylist();
}

function playPause() {
  if (audio.paused) audio.play();
  else audio.pause();
}

function nextSong() {
  if (tracks.length > 0) {
    current = (current + 1) % tracks.length;
    playSong(current);
  }
}

function prevSong() {
  if (tracks.length > 0) {
    current = (current - 1 + tracks.length) % tracks.length;
    playSong(current);
  }
}

function setVolume() {
  audio.volume = volume.value;
}

audio.onended = nextSong;