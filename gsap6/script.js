function breakTheText(){
var h1 = document.querySelector("h1")
var h1Text = h1.textContent

var splittedText = h1Text.split("")
var halfValue = splittedText.length/2

var clutter = ""

splittedText.forEach(function(elem, idx){
    if (idx<halfValue) {
        clutter += `<span class="start">${elem}</span>`
    } else {
        clutter += `<span class="end">${elem}</span>`
    }
    
console.log(halfValue,idx)
})


h1.innerHTML = clutter

}

breakTheText()

gsap.from("h1 .start",{
    y:80,
    opacity: 0,
    duration: 0.5,
    delay:0.5,
    stagger:0.15,
})

gsap.from("h1 .end",{
    y:80,
    opacity: 0,
    duration: 0.5,
    delay:0.5,
    stagger:-0.15,
})