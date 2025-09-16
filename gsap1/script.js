var tl = gsap.timeline()

tl.from("h2",{
    y:-30,
    opacity: 0,
    duration: 1,
})

tl.from("h4",{
    y:-30,
    opacity:0,
    duration:1,
    stagger:0.4
})

tl.from("h1",{
    y:20,
    opacity: 0,
    duration:1,
    scale:0.2
})