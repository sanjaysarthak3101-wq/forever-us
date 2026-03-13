function login(){

let password=document.getElementById("password").value

if(password==="forever123"){

window.location="dashboard.html"

}else{

alert("Wrong password ❤️")

}

}


function saveMemory(){

let text=document.getElementById("memoryText").value

let div=document.createElement("div")

div.innerText=text

div.style.background="white"
div.style.color="black"
div.style.margin="10px"
div.style.padding="10px"
div.style.borderRadius="10px"

document.getElementById("memories").appendChild(div)

}


function generateVideo(){

let text=document.getElementById("videoText").value

let words=text.split(" ")

let i=0

let video=document.getElementById("videoArea")

video.innerHTML=""

let interval=setInterval(()=>{

video.innerHTML=words[i]

i++

if(i>=words.length){

clearInterval(interval)

}

},800)

}


function sendMessage(){

let msg=document.getElementById("msg").value

let box=document.createElement("div")

box.className="chatBubble"

box.innerText=msg

document.getElementById("chatArea").appendChild(box)

}