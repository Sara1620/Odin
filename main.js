console.log("Js file works");

let navLinks=document.querySelectorAll(".links li a");
let navToggler=document.querySelector(".nav-toggler");
let navMenu=document.querySelector(".links");

//Add active class to nav links
navLinks.forEach(links => {
    links.addEventListener("click", function(e){
        navLinks.forEach(link => link.classList.remove("active"));
        this.classList.add("active");

        if(navToggler.classList.contains("active")){
            navToggler.classList.toggle("active");
            navMenu.classList.toggle("active");
            navLinks.forEach(link => link.classList.remove("active"));
        };
    });
});

//Add active class to display nav menu and nav links on mobile
navToggler.onclick=function(){
    navToggler.classList.toggle("active");
    navMenu.classList.toggle("active");
}

//arrow icon to go to the bottom
let arrow=document.querySelector(".arrow-icon");
arrow.onclick = function(){
    window.scrollTo({
        top:document.body.scrollHeight
    });
};

//play video
let videoSection=document.querySelector(".video");
let video=document.querySelector(".video video");
let playButton=document.querySelector(".video .play-button");
playButton.onclick=function(){
    videoSection.classList.add("play");
    video.play();
}

let stopButton=document.querySelector(".video .stop");
stopButton.onclick=function(){
    videoSection.classList.remove("play");
    video.pause();
}
