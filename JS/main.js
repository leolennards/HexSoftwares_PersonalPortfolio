/*================================= toggle icon navbar ===================================*/
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  menuIcon.classList.toggle("fa-xmark");
  navbar.classList.toggle("active");
};

/*================================= scroll section active link ===================================*/
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((links) => {
        links.classList.remove("active");
        document.querySelector("header nav a[href*=" + id + "]").classList.add("active");
      });
    }
  });

  /*================================= sticky navbar ===================================*/
  let header = document.querySelector("header");
  header.classList.toggle("sticky", window.scrollY > 100);

  /*================================= remove toggle icon and navbar ===================================*/
  menuIcon.classList.remove("fa-xmark");
  navbar.classList.remove("active");
};

/*================================= scroll reveal ===================================*/
ScrollReveal({
  //reset: true,
  distance: "80px",
  duration: 2000,
  delay: 200,
});

ScrollReveal().reveal(".home-content, heading", { origin: "top" });
ScrollReveal().reveal(".home-img, .services-container, .portfolio-box, .contact form", { origin: "bottom" });
ScrollReveal().reveal(".home-content h1, .about-img", { origin: "left" });
ScrollReveal().reveal(".home-content p, .about-content", { origin: "right" });

/*================================= typed js ===================================*/

const typed = new Typed(".multiple-text", {
  strings: ["Software Engineer", "Web & App Developer", "Tech Enthusiast"],
  typeSpeed: 70,
  backSpeed: 70,
  backDelay: 1000,
  loop: true,
});

// Read More button functionality
function toggleMoreInfo(id) {
  const moreInfo = document.getElementById(id);
  if (moreInfo.style.display === "none") {
    moreInfo.style.display = "block";
  } else {
    moreInfo.style.display = "none";
  }
}

emailjs.init("OUkm8TYPqKDes2C7X");

// Handling the form submission
document.getElementById("contact-form").addEventListener("submit", function (event) {
  event.preventDefault(); // Prevent the default form submission

  // Collecting the form data
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const mobileNumber = document.getElementById("mobileNumber").value;
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;

  // Sending email using EmailJS
  emailjs
    .send("outlook_service", "template_pt4g5ei", {
      subject: subject, // Matches {{subject}}
      name: name, // Matches {{name}}
      message: message, // Matches {{message}}
      from_name: name, // Matches {{from_name}}
      email: email, // Matches {{email}} (for reply-to)
      time: new Date().toLocaleString(), // Matches {{time}}
    })
    .then(function (response) {
      alert("Message sent successfully!");
      document.getElementById("contact-form").reset(); // Clear the form
    })
    .catch(function (error) {
      console.error("Error:", error);
      alert("Failed to send message. Please try again later.");
    });
});
