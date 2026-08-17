 let playbtn =document.querySelector(" #play");
 let progress = document.querySelector("#progress")
let song = document.querySelector("#song");

song.addEventListener("loadedmetadata" ,function(){
    progress.max = song.duration;
    progress.value = song.currentTime
})

function playpause (){
    console.log(playbtn)
    if(playbtn.classList.contains("ri-pause-fill")){
        song.pause()
        playbtn.classList.remove("ri-pause-fill")
        playbtn.classList.add("ri-play-fill")
    }
    else{
        song.play()
         playbtn.classList.add("ri-pause-fill")
        playbtn.classList.remove("ri-play-fill")
    }


        
}

if(song.play()){
    setInterval(()=>{
        progress.value =song.currentTime
    },3000)
}
playbtn.addEventListener("click",()=>{
    playpause()
})


