const firstName = "Madison";
const major = "Food Science";
let year = 2026; 
let isFourthYear = true; 
const favoriteColor = "green";
const favoriteFood = "sushi";

console.log("Hi, I'm " + firstName + "!");
console.log("My major is " + major + ".");
console.log("I graduate in " + (year + 1) + ".");
console.log("Fourth year? " + isFourthYear + ".");
console.log(`My favorite color is ${favoriteColor} and my favorite food is ${favoriteFood}.`);

const heading = document.querySelector("h1"); 
const intro = document.querySelector(".intro");


const themeBtn = document.querySelector("#theme-btn");

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");
    });

const gameBtn = document.querySelector("#game-btn");
const score = document.querySelector("#score");
 
let count = 0;                     
 
gameBtn.addEventListener("click", function() {
        count = count + 5;
        score.textContent = count;
    });

const nameBox = document.querySelector("#name-box");
const btn = document.querySelector("#hi-btn");
const msg = document.querySelector("#msg");

nameBox.addEventListener("input", function() {
        const typed = nameBox.value;
        const upperName = typed.toUpperCase();
        const charCount = typed.length;

        msg.textContent = `Hi, ${upperName}! Welcome to my website!`;
        msg.textContent += ` You have ${charCount} characters in your name.`;
    });

const form = document.querySelector("#contact-form");
const fname = document.querySelector("#fname");
const thanks = document.querySelector("#thanks");

form.addEventListener("submit", function(event) {
        event.preventDefault();
        thanks.textContent = `Thanks, ${fname.value}! I'll be in touch.`;
    });

if (fname.value === "") {
thanks.textContent = "Please enter your name.";
} else {
thanks.textContent = `Thanks, ${fname.value}!`;
}