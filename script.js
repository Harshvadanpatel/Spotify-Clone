console.log('Lets write JavaScript');

let currentSong = new Audio();
let songs;
let currFolder

function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}

async function getSong(folder) {
    currFolder = folder;
    let a = await fetch(`/${folder}`);
    let response = await a.text();
    console.log(response)
    let div = document.createElement("div")
    div.innerHTML = response;
    let as = div.getElementsByTagName("a")
    songs = []

    for (let i = 0; i < as.length; i++) {
        const element = as[i];
        if (element.href.endsWith(".mp3")) {
            let songName = element.href.split("/").pop();
            songs.push(songName);        }
    }


    let songUL = document.querySelector(".songList").getElementsByTagName("ul")[0];
    songUL.innerHTML = "";
    for (const song of songs) {
        songUL.innerHTML = songUL.innerHTML + `<li>
                            <img class="invert" src="img/music.svg" alt="music">
                                <div class="info">
                                    <div>${song.replaceAll("%20", " ")}</div>
                                    <div>Song Artist</div>
                                </div>
                                <div class="playnow">
                                    <div class="a">Play Now</div>
                                    <img src="img/play.svg" alt="play" class="invert">

                                </div> </li>`;

    }

    //Attach eventlisteners to all the play now buttons
    Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach((e,i) => {


        e.addEventListener("click", () => {

            // playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim());
            playMusic(songs[i]);

        })
    })
    return songs;
}




const playMusic = (track, pause = false) => {
    currentSong.src = `/${currFolder}/` + track;
     play.src = "img/play.svg";

    if (!pause) {
        currentSong.play();
        play.src = "img/pause.svg";
    }
    //  else {
    //     currentSong.pause();
    //     play.src = "img/play.svg";
    // }
    document.querySelector(".songinfo").innerHTML = decodeURI(track);
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00";
}


async function main() {



    //get the list of songs
    await getSong("song/ncs");

    playMusic(songs[0], true);

    //show all the song in the playlist


    //Attach eventlisteners to all the play previous next buttons

    

    play.addEventListener("click", () => {

        if (currentSong.paused) {
            currentSong.play();
            play.src = "img/pause.svg";
        }
        else {
            currentSong.pause();
            play.src = "img/play.svg";
        }

    });
}


currentSong.addEventListener("timeupdate", () => {
    console.log(currentSong.currentTime, currentSong.duration);
    document.querySelector(".songtime").innerHTML = secondsToMinutesSeconds(currentSong.currentTime) + " / " + secondsToMinutesSeconds(currentSong.duration);

    document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
})

//Add event listener to the seekbar
document.querySelector(".seekbar").addEventListener("click", (e) => {
    let percent = e.offsetX / e.target.getBoundingClientRect().width * 100
    document.querySelector(".circle").style.left = percent + "%";
    currentSong.currentTime = (currentSong.duration * percent) / 100;
})


//Add event listener for hamburger menu
document.querySelector(".hamburger").addEventListener("click", () => {
    document.querySelector(".Left").style.left = "0";
})

//Add event listener for close
document.querySelector(".close").addEventListener("click", () => {
    document.querySelector(".Left").style.left = "-120%";
})

//add event listener for previous and next buttons

previous.addEventListener("click", () => {
    currentSong.pause()
    console.log("previous clicked");
    let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0]);
    if ((index-1) >= 0) {
        playMusic(songs[index - 1]);
    }
});

next.addEventListener("click", () => {
    currentSong.pause()
    console.log("next clicked");
    let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0]);
    if (index + 1 < songs.length) {
        playMusic(songs[index + 1]);
    }
});

// Add event listener for volume slider

document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change", (e) => {
    console.log(e, e.target, e.target.value,"/ 100");
    currentSong.volume = parseInt(e.target.value) / 100;
})

// Load the playlist whenever card is clicked 
//..........

Array.from(document.getElementsByClassName("card")).forEach(e => {
    e.addEventListener("click", async item => {
        console.log(item.currentTarget.dataset.folder);
        songs = await getSong(`song/${item.currentTarget.dataset.folder}`)
                playMusic(songs[0], true)
    })
})




//play the first song
// var audio = new Audio(songs[0]);
// audio.play();


//Listan for time update event 

main()



