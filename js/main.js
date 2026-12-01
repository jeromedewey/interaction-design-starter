
gsap.registerPlugin(ScrollTrigger);

// Empty on purpose. Nothing goes in here until Week 5.
// This line proves the file is connected: look for it in the browser console.
console.log('main.js is connected');


const callBtn = document.querySelector("#callbtn");
const foldBtn = document.querySelector("#foldbtn");
const modal = document.querySelector(".modal");

callBtn.addEventListener("click", function(){
    console.log("THE CALL WORKED")
});

foldBtn.addEventListener("click", function(){
    console.log("THE FOLD WORKED")
});


const tl = gsap.timeline({
  scrollTrigger: {
    trigger: "#chapter-6-thegame",
    pin: true,
    start: "top top",
    end: "+=1200%",
    scrub: 1,
  },
});

// Beat-06-thetable
tl.to("#p1fc", {x:"-300%", y: "-200%"}).
to("#p2fc", {x:"700%", y: "-200%"});


