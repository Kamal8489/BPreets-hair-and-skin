document.querySelector(".frm").addEventListener("submit", function (event) {
  event.preventDefault();

  // Form values
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let service = document.getElementById("serviceSelect").value;
  let date = document.getElementById("appointmentDate").value.trim();
  let time = document.getElementById("appointmentTime").value.trim();
  let message = document.getElementById("message").value.trim();

  let errorBox = document.getElementById("errorMsg");
  let popup = document.getElementById("successPopup");

  // ------------------- VALIDATION -------------------
  if (!name || !email || !phone || !service || !date || !time) {
    errorBox.textContent = "Please fill all required fields!";
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    errorBox.textContent = "Please enter a valid email address!";
    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    errorBox.textContent = "Please enter a valid 10-digit phone number!";
    return;
  }

  // Clear previous error
  errorBox.textContent = "";

  // ------------------- SEND WHATSAPP -------------------
  let adminNumber = "916380506199"; // Admin WhatsApp number
  let textMessage =
    `New Appointment Request:%0A` +
    `----------------------------%0A` +
    `Name: ${name}%0A` +
    `Email: ${email}%0A` +
    `Phone: ${phone}%0A` +
    `Service: ${service}%0A` +
    `Date: ${date}%0A` +
    `Time: ${time}%0A` +
    `Message: ${message}%0A` +
    `----------------------------`;

  let whatsappURL = `https://wa.me/${adminNumber}?text=${textMessage}`;
  window.open(whatsappURL, "_blank");

  // ------------------- SUCCESS POPUP -------------------
  popup.style.display = "block";
  setTimeout(() => (popup.style.display = "none"), 3000);

  // Reset form
  document.querySelector(".frm").reset();
});
