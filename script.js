let crsr = document.querySelector('#cursor')
document.addEventListener("mousemove", function(dets){
    crsr.style.left = dets.x+"px";
    crsr.style.top = dets.y+"px";
})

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