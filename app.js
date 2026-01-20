let p = document.querySelector("p")
let stort = document.querySelector(".stort")

console.log(p.textContent[0] + p.textContent[1] + p.textContent[3]);
let text = p.textContent
let i = 0

p.textContent =""

function wtiter() {
    p.textContent = p.textContent + text[i]
    i++


    if(i == text.length){
        clearInterval(interval)
    }
}

let interval = setInterval(wtiter,10)

start.addEventListener("click", function (){
    function tim() {
        h1.textContent++
    }
     return interval = setInterval(tim,10)
})

stort.addEventListener("click", function (){
    p.textContent(setInterval)
})


