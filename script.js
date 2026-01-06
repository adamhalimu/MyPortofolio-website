let progress = document.getElementById("progress");
let song = document.getElementById("song");
let ctrlIcon = document.getElementById("ctrlIcon");

song.onloadedmetadata = function(){
    progress.max = song.duration;
    progress.value = song.currentTime;
}
//the playPause function allows the user to play or pause the music.//

function playPause(){
    if(ctrlIcon.classList.contains("fa-pause")){
        song.pause();
        // the classList.remove code removes the pause icon from the screen and displays the play icon instead//
       ctrlIcon.classList.remove("fa-pause");
              ctrlIcon.classList.add("fa-play");


    } else {
        song.play();
         ctrlIcon.classList.add("fa-pause");
              ctrlIcon.classList.remove("fa-play");
    }
}
// the code below updates the time interval andsets it to the time of the song//
if(song.play()){
    setInterval(() => {
        progress.value = song.currentTime
    },500)
}
// the code belowallowsus to change time of the progress slide by clicking anywhere on the progressbar//
progress.onchange = function(){
    song.play();
    song.currentTime = progress.value;
     ctrlIcon.classList.add("fa-pause");
              ctrlIcon.classList.remove("fa-play");
}