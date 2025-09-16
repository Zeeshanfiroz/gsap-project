gsap.from("#page1 #box",{
    scale: 0,
    delay: 1,
    duration: 2,
    rotate: 360,
    
})
gsap.from("#page2 #box",{
    scale: 0,
    delay: 1,
    duration: 2,
    rotate: 360,
    scrollTrigger: {
        trigger: "#page2 #box",
        scroller: "body",
        markers: true,
        start:"top 60%",
        scrub:5,
    },
})

gsap.from("#page3 h1",{
    scale: 0,
    delay: 1,
    duration: 2,
    x:300,
    scrollTrigger: {
        trigger: "#page3 h1",
        scroller: "body",
        markers: true,
        start:"top 50%",
        scrub:1,
    },
})