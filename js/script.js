
window.addEventListener("scroll", function() {
    const header = document.querySelector(".head");
   if (window.scrollY > 50) {
    header.style.boxShadow = "0 10px 25px rgba(0,0,0,0.4)";
} else {
    header.style.boxShadow = "none";
}
});

function scrollToContact() {
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
}

function scrollToPortfolio() {
    document.getElementById("portfolio").scrollIntoView({
        behavior: "smooth"
    });
}

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const windowHeight = window.innerHeight;
    const revealPoint = 150;

    reveals.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - revealPoint) {
            el.classList.add("visible");
        } else {
            el.classList.remove("visible");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

const testimonials = [
    {
        name: "Rahul Sharma",
        feedback: "VertexWebCo created a stunning website for my business. Highly recommended!",
        dp: "images/rahul.jpg"
    },
    {
        name: "Aman Verma",
        feedback: "Professional, fast, and reliable. My landing page converts better than ever.",
        dp: "images/aman.jpg"
    },
    {
        name: "Priya Singh",
        feedback: "Great communication and excellent design skills. Loved working with VertexWebCo.",
        dp: "images/priya.jpg"
    }
];

const testimonialGrid = document.getElementById("testimonialGrid");

function renderTestimonials() {
    testimonialGrid.innerHTML = "";
    testimonials.forEach(t => {
        const card = document.createElement("div");
        card.classList.add("testimonial-card");

        card.innerHTML = `
            <img src="${t.dp}" alt="${t.name}" class="client-dp">
            <p class="testimonial-text">"${t.feedback}"</p>
            <h4 class="testimonial-author">— ${t.name}</h4>
        `;
        testimonialGrid.appendChild(card);
    });
}

renderTestimonials();

const modal = document.getElementById("portfolioModal");
const modalTitle = document.getElementById("modalTitle");
const modalImage = document.querySelector(".modal-img");

function openModal(title) {
    modalTitle.innerText = title;

    if (title === "Business Website") {
        modalImage.src = "images/project-business.png";
    } else if (title === "Landing Page") {
        modalImage.src = "images/project-landing.jpg";
    } else if (title === "Startup Website") {
        modalImage.src = "images/project-startup.png";
    }

    modal.style.display = "flex";
}

function closeModal() {
    modal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target === modal) {
        closeModal();
    }
};

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        alert("Please fill all fields");
        return;
    }

    alert("Demo form submission. In real project this will send message to WhatsApp.");

    this.reset();
});

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});



