var bd = document.querySelector("body")
var box = document.getElementById("box")
var button = document.querySelector("button")

button.addEventListener("click", function(){
    var r1 = Math.floor(Math.random() * 256);
    var g1 = Math.floor(Math.random() * 256);
    var b1 = Math.floor(Math.random() * 256);
    bd.style.backgroundColor = `rgb(${r1}, ${g1}, ${b1})`
    box.innerHTML = `rgb(${r1}, ${g1}, ${b1})`
})