// ✅ Initialize EmailJS
(function() {
  emailjs.init("5MDAPAgGNQ7xP3Edq"); // Your EmailJS Public Key
})();

// ✅ Handle Contact Form Submission
document.getElementById("contact-form").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  emailjs.send("service_hdpyxmr", "template_9mzx24a", {
    from_name: name,
    from_email: email,
    message: message
  })
  .then(function(response) {
    alert("✅ Message sent successfully!");
    document.getElementById("contact-form").reset();
  }, function(error) {
    console.error("❌ FAILED", error);
    alert("❌ Failed to send message. Check console for details.");
  });
});
