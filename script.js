
// ACTIVE NAV LINK (AUTO PAGE DETECT)

const links = document.querySelectorAll(".nav-link");
const currentPage = window.location.pathname.split("/").pop();

for (let i = 0; i < links.length; i++) {

    const linkPage = links[i].getAttribute("href");

    if (linkPage === currentPage) {
        links[i].classList.add("active");
    }
}

// WELCOME MESSAGE (HOME PAGE)

const welcomeText = document.getElementById("welcomeMsg");

if (welcomeText != null) {

    let userName = localStorage.getItem("userName");

    if (userName == null) {
        userName = prompt("Enter your name:");

        if (userName != null && userName != "") {
            localStorage.setItem("userName", userName);
        }
    }

    if (userName != null) {
        welcomeText.innerHTML = "Welcome, " + userName + "!";
    }
}

// CONTACT FORM VALIDATION

const form = document.getElementById("contactForm");

if (form != null) {

    form.addEventListener("submit", function(event) {

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;

        if (name == "" || email == "" || subject == "" || message == "") {
            alert("Please fill in all fields");
            event.preventDefault();
            return;
        }

        if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
            alert("Please enter a valid email");
            event.preventDefault();
            return;
        }

        alert("Message sent successfully!");
    });
}

// DARK / LIGHT MODE

const themeBtn = document.getElementById("themeBtn");

if (themeBtn != null) {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        themeBtn.innerHTML = "☀️";
    }

    themeBtn.onclick = function () {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
            themeBtn.innerHTML = "☀️";
        } else {
            localStorage.setItem("theme", "light");
            themeBtn.innerHTML = "🌙";
        }
    };
}

// SHOW / HIDE PROJECTs

const toggleBtn = document.getElementById("toggleProjects");
const projects = document.getElementById("projects");

if (toggleBtn != null && projects != null) {

    toggleBtn.addEventListener("click", function() {

        if (projects.classList.contains("hidden")) {
            projects.classList.remove("hidden");
            toggleBtn.innerHTML = "Hide Projects";
        } else {
            projects.classList.add("hidden");
            toggleBtn.innerHTML = "View Projects";
        }
    });
}


// BACK TO TOP BUTTON

const topBtn = document.getElementById("topBtn");

window.onscroll = function () {

    if (topBtn != null) {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }
    }
};

if (topBtn != null) {
    topBtn.onclick = function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
}
