// Typing animation

const text=["Data Scientist","Machine Learning Engineer","Backend Developer"]

let count=0
let index=0
let currentText=""
let letter=""

function type(){

if(count===text.length){
count=0
}

currentText=text[count]

letter=currentText.slice(0,++index)

document.querySelector(".typing").textContent=letter

if(letter.length===currentText.length){
count++
index=0
}

setTimeout(type,120)
}

type()

// GitHub project loader

fetch("https://api.github.com/users/Wandawa16/repos")
.then(res=>res.json())
.then(data=>{

const container=document.querySelector(".projects")

data.slice(0,6).forEach(repo=>{

const card=document.createElement("div")

card.className="project"

card.innerHTML=`
<h3>${repo.name}</h3>
<p>${repo.description || "Data science project"}</p>
<a href="${repo.html_url}" target="_blank">View Code</a>
`

container.appendChild(card)

})

})

// Chart

const ctx=document.getElementById("skillsChart")

new Chart(ctx,{
type:"bar",
data:{
labels:["Python","SQL","Machine Learning","Visualization"],
datasets:[{
label:"Skill Level",
data:[90,85,80,75]
}]
}
})

// Scroll animation

const sections=document.querySelectorAll("section")

window.addEventListener("scroll",()=>{

sections.forEach(section=>{

const top=section.getBoundingClientRect().top

if(top<window.innerHeight-100){
section.classList.add("show")
}

})

})

// AI assistant

function sendMessage(){

let input = document.getElementById("userInput").value.toLowerCase()

let chat = document.getElementById("chatBody")

let response = "Sorry, I don't understand. Try asking about Gerald's skills, projects, experience or education."

// Skills
if(input.includes("skill") || input.includes("technology")){
response = "Gerald's main skills are Python, SQL, Machine Learning, Data Visualization, HTML and CSS."
}

// Projects
else if(input.includes("project") || input.includes("built")){
response = "Gerald has built projects such as Fake News Detection using NLP, a Music Recommendation System and Data Analytics dashboards."
}

// Experience
else if(input.includes("experience") || input.includes("work")){
response = "Gerald is an early career data professional with strong training in data science from Moringa School and hands-on projects in machine learning and analytics."
}

// Education
else if(input.includes("school") || input.includes("study") || input.includes("education") || input.includes("university")){
response = "Gerald studied Computer Information Systems and also trained in Data Science at Moringa School."
}

// Contact
else if(input.includes("contact") || input.includes("email")){
response = "You can contact Gerald at geraldwandabwa@gmail.com or through his GitHub profile."
}

// Greeting
else if(input.includes("hello") || input.includes("hi")){
response = "Hello! I'm Gerald's portfolio assistant. You can ask me about his skills, projects, experience or education."
}

chat.innerHTML += `<p><b>You:</b> ${input}</p>`
chat.innerHTML += `<p><b>Bot:</b> ${response}</p>`

document.getElementById("userInput").value = ""

}