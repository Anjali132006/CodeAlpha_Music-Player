//1
let songs = [];


//2
const volumeSlider = document.getElementById("volume");
const muteBtn = document.getElementById("mute-btn");
const volumeIcon = document.getElementById("volume-icon");
const audio = document.getElementById("audio");

const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");



const playBtn = document.getElementById("play");

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const playlist = document.getElementById("playlist-container");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

//3
let currentSong = 0;
let isPlaying = false;
audio.volume = 0.8;

//4
function loadSong(index){

    const song = songs[index];

    audio.src = song.src;
    audio.load();

    cover.src = song.cover;

    title.textContent = song.title;
    artist.textContent = song.artist;
}

//5
function playSong(){

    audio.play().catch(error => console.error(error));

    isPlaying = true;

    playBtn.innerHTML =
    '<i class="fa-solid fa-pause"></i>';
}

//.
function formatTime(seconds){

    const minutes = Math.floor(seconds / 60);

    const secs = Math.floor(seconds % 60);

    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;

}

//6
function pauseSong(){

    audio.pause();

    isPlaying = false;

    playBtn.innerHTML =
    '<i class="fa-solid fa-play"></i>';
}

audio.addEventListener("loadedmetadata", () => {

    duration.textContent = formatTime(audio.duration);

});


audio.addEventListener("timeupdate", () => {

    if(audio.duration){

        const percent =
        (audio.currentTime/audio.duration)*100;

        progress.value = percent;

        progress.style.setProperty(
            "--progress",
            percent + "%"
        );

        currentTime.textContent =
        formatTime(audio.currentTime);

    }

});


progress.addEventListener("input", () => {

    audio.currentTime =
    (progress.value / 100) * audio.duration;

});

//7
playBtn.addEventListener("click",()=>{

    if(isPlaying){

        pauseSong();

    }else{

        playSong();

    }

});



//8
nextBtn.addEventListener("click",()=>{

    currentSong++;

    if(currentSong>=songs.length){

        currentSong=0;

    }

    loadSong(currentSong);

    playSong();

});

//9
prevBtn.addEventListener("click",()=>{

    currentSong--;

    if(currentSong<0){

        currentSong=songs.length-1;

    }

    loadSong(currentSong);

    playSong();

});

//
function updateVolumeIcon(){

    if(audio.volume == 0){

        volumeIcon.className =
        "fa-solid fa-volume-xmark";

    }
    else if(audio.volume < 0.5){

        volumeIcon.className =
        "fa-solid fa-volume-low";

    }
    else{

        volumeIcon.className =
        "fa-solid fa-volume-high";

    }

}


let previousVolume = 80;

muteBtn.addEventListener("click", () => {

    if(audio.volume > 0){

        previousVolume = volumeSlider.value;

        audio.volume = 0;

        volumeSlider.value = 0;

    }
    else{

        audio.volume = previousVolume / 100;

        volumeSlider.value = previousVolume;

    }

    updateVolumeIcon();

});



//10
function displayPlaylist(){

    playlist.innerHTML="";

    songs.forEach((song,index)=>{

        const div=document.createElement("div");

        div.className="song";

        div.innerHTML=`

        <img src="${song.cover}">

        <div class="song-info">

        <h4>${song.title}</h4>

        <p>${song.artist}</p>

        </div>

        `;

        div.addEventListener("click",()=>{

            currentSong=index;

            loadSong(index);

            playSong();

        });

        playlist.appendChild(div);

    });

}

volumeSlider.addEventListener("input", () => {

    audio.volume = volumeSlider.value / 100;

    updateVolumeIcon();

    localStorage.setItem("volume", volumeSlider.value);

});


const savedVolume = localStorage.getItem("volume");

if(savedVolume !== null){

    volumeSlider.value = savedVolume;

    audio.volume = savedVolume / 100;

    updateVolumeIcon();

}


//11
fetch("data/songs.json")
    .then(response => response.json())
    .then(data => {

        songs = data;

        displayPlaylist();
        loadSong(currentSong);

    })
    .catch(error => console.error("Error loading songs:", error));