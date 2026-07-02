let time = document.querySelector(".time");
let score = document.querySelector(".score");
let clickb = document.querySelector(".click");
let startb = document.querySelector(".start");
let total = document.querySelector(".total");
let restart = document.querySelector(".restart");

clickb.disabled = true;
let clicks = 0;
let check = 10;
let kavya;
function timeout() {
    kavya = setInterval(() => {
        check--
        time.innerText = `time left: ${check}s`
    },1000)
}

function stop(){
setTimeout(()=>{
    fscore();
   
     

},10000)
}

function fscore() {
    check = 10;
    clearInterval(kavya)
     clickb.disabled = true;
    
    total.classList.remove("hide")
    total.innerText = `your final score is = ${clicks}`
    restart.classList.remove("hide")


}

function doo(){
    timeout();
    stop();

}

function adding(){
    clicks = 0;
    clickb.disabled = false;

}

startb.addEventListener("click", ()=>{
    adding();
    doo();
    startb.disabled = true;


})

clickb.addEventListener("click" ,() =>{
    clicks++
    score.innerText = `score: ${clicks}`
})

restart.addEventListener("click", ()=>{
    clicks = 0;

    clickb.disabled = true;
    total.classList.add("hide")
    restart.classList.add("hide")
    startb.disabled = false;
    score.innerText = "score: 0"
    check = 10;
    time.innerText = "time left: 10s"

})


