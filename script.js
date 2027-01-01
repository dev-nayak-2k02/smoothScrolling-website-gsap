let crsr = document.querySelector('#cursor')
let blur = document.querySelector('#cursor-blur');

document.addEventListener("mousemove", function(dets){
    crsr.style.left = dets.x+"px";
    crsr.style.top = dets.y+"px";
    blur.style.left = dets.x - 200 +"px";
    blur.style.top = dets.y - 200 +"px";
})

//for smooth scrolling and stuff
gsap.to('#nav', {
    y:0,
    backgroundColor:'#000',
    duration:1,
    height:"72px",
    scrollTrigger: {
        trigger:"#nav",
        scroller:"body",
        markers: false,
        start:"top -10%",
        end:"top -11%",
        scrub:2
    }
})

//for background color changing effect
gsap.to("#main", {
    backgroundColor : "#000",
    scrollTrigger: {
        trigger: "#main",
        scroller: "body",
        start: "top -25%",
        end: "top -70%",
        scrub: 2

    }
})