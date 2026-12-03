// PART E: CONTACT FORM VALIDATION (contact.html)
// - On submit: preventDefault, check every required field.
// - Show a specific message in the feedback div and add is-invalid.
// - Move focus to the first invalid field.
// - Clear errors as the visitor corrects a field (input event).
// - When valid: show "Thanks, <first name>! ..." in #confirmBox using
//   textContent, remove d-none, and reset the form. No alert().
const contactForm = document.querySelector("#contactForm");
const firstName = document.querySelector("#firstName");
const email = document.querySelector("#email");
const message = document.querySelector("#message");
const consent = document.querySelector("#consent");
const confirmBox = document.querySelector("#confirmBox");
const fields = [firstName, email, message, consent];

// Show or clear the error for a field.
function setError(field, error) {
  const feedback = document.querySelector(`#${field.id}Feedback`);

  field.classList.toggle("is-invalid", Boolean(error));
  field.setAttribute("aria-invalid", String(Boolean(error)));
  feedback.textContent = error;
  feedback.classList.toggle("d-block", Boolean(error));
}

for (const field of fields) {
  // Clear an old error when the visitor edits the field.
  field.addEventListener("input", function () {
    setError(field, "");
  });
}

// Validate the form and show confirmation when all fields pass.
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  confirmBox.classList.add("d-none");

  const errors = [
    firstName.value.trim() ? "" : "Enter your first name.",
    email.value.trim() && !email.validity.typeMismatch
      ? ""
      : "Enter a valid email address.",
    message.value.trim().length >= 10
      ? ""
      : "Enter a message of at least 10 characters.",
    consent.checked ? "" : "Check the box to agree to be contacted."
  ];

  for (let index = 0; index < fields.length; index += 1) {
    setError(fields[index], errors[index]);
  }

  const firstErrorIndex = errors.findIndex(Boolean);
  if (firstErrorIndex !== -1) {
    fields[firstErrorIndex].focus();
    return;
  }

  confirmBox.textContent = `Thanks, ${firstName.value.trim()}! Your form passed validation.`;
  confirmBox.classList.remove("d-none");
  contactForm.reset();
});