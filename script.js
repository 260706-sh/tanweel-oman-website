// The shared script runs on every page, so only set up the form when its
// elements are present.
const contactForm = document.getElementById("contact-form");
const formConfirmation = document.getElementById("form-confirmation");

if (contactForm && formConfirmation) {
  contactForm.addEventListener("submit", (event) => {
    // Stop the form from navigating or sending a request, even if JavaScript
    // is used on a host that supports static pages.
    event.preventDefault();

    // The required fields and email format are checked with HTML5 validation.
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      formConfirmation.textContent = "";
      formConfirmation.hidden = true;
      return;
    }

    formConfirmation.textContent =
      "Thank you for your enquiry. This is a demonstration only; no information has been sent or stored.";
    formConfirmation.hidden = false;
    contactForm.reset();
  });

  contactForm.addEventListener("input", () => {
    // Clear the previous confirmation when the visitor starts another enquiry.
    formConfirmation.textContent = "";
    formConfirmation.hidden = true;
  });
}