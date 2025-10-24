// Initialize EmailJS
(function(){
  emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key
})();

const adoptButton = document.getElementById("adoptButton");
const formSection = document.getElementById("formSection");
const adoptForm = document.getElementById("adoptForm");
const statusEl = document.getElementById("status");

adoptButton.addEventListener("click", () => {
  formSection.classList.toggle("hidden");
  formSection.scrollIntoView({ behavior: "smooth" });
});

adoptForm.addEventListener("submit", function(e) {
  e.preventDefault();
  statusEl.textContent = "Sending...";

  emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
    .then(() => {
      statusEl.textContent = "Your adoption request has been sent! 💌";
      adoptForm.reset();
    }, (error) => {
      console.error(error);
      statusEl.textContent = "Error sending email. Please try again later.";
    });
});
