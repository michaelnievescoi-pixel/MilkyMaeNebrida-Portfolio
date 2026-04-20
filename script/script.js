// Smooth Scroll

function scrollToSection(section){

document.getElementById(section).scrollIntoView({
behavior:"smooth"
});

}



// Hamburger Menu

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click",function(){

navLinks.classList.toggle("active");

});



// Skill Animation

window.addEventListener("scroll",function(){

let skills = document.querySelectorAll(".progress-bar");

skills.forEach(skill => {

let rect = skill.getBoundingClientRect();

if(rect.top < window.innerHeight){

skill.style.width = skill.dataset.width;

}

});

});



// Contact Form Validation

const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit",function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let msg = document.getElementById("message").value;

if(name === "" || email === "" || msg === ""){

message.textContent="Please fill out all fields.";
message.style.color="red";
return;

}

let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){

message.textContent="Invalid email format.";
message.style.color="red";
return;

}

message.textContent="Message sent successfully!";
message.style.color="green";

form.reset();

});



// Back to Top Button

document.getElementById("topBtn").addEventListener("click",function(){

window.scrollTo({
top:0,
behavior:"smooth"
});

});