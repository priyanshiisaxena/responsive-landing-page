const themeBtn = document.getElementById("themeBtn");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeBtn.innerText = "Light Mode";
}

// Toggle theme
themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.innerText = "Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        themeBtn.innerText = "Dark Mode";
        localStorage.setItem("theme", "light");
    }

});

// Background Image Slider

const hero = document.getElementById("hero");

const images = [
    "images/image1.jpg",
    "images/image2.jpg",
    "images/image3.jpg"
];

let currentImage = 0;

setInterval(() => {

    currentImage = (currentImage + 1) % images.length;

    hero.style.backgroundImage = `url('${images[currentImage]}')`;

}, 3000);

const questions = document.querySelectorAll(".question");

questions.forEach(question => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        if(answer.style.display === "block"){
            answer.style.display = "none";
        }else{
            answer.style.display = "block";
        }

    });

});

fetch("data.json")
.then(response => response.json())
.then(data => {

    const courses = document.getElementById("courses");

    data.forEach(course => {

        courses.innerHTML += `
            <div class="card">
                <h3>${course.title}</h3>
                <p>${course.description}</p>
            </div>
        `;

    });

})
.catch(error => console.log(error));
// Contact Form API

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const response = await fetch("http://localhost:5000/contact", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            email,
            message
        })

    });

    const data = await response.json();

    alert(data.message);

    contactForm.reset();

});