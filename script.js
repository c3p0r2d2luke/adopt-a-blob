// Initialize EmailJS
(function(){
  emailjs.init("NZtGIQlEjZc8BEAU1"); // Your public key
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

  emailjs.sendForm("service_jwhkhbk", "template_c2pztel", this)
    .then(() => {
      statusEl.textContent = "Your adoption request has been sent! 💌";
      adoptForm.reset();
    }, (error) => {
      console.error("EmailJS Error:", error);

      // Show a more detailed message on the page
      if (error && error.text) {
        statusEl.textContent = "Error sending email: " + error.text;
      } else {
        statusEl.textContent = "Error sending email. Check console for details.";
      }
    });
});
