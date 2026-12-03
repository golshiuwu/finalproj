// define constants, including the form to be parsed, the success modal prompt
// close modal button prompt & phone input
const form = document.getElementById("questionForm");
const successModal = document.getElementById("successModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const phoneInput = document.getElementById("tel"); 

// event listener to check for form submission values
// define validation according to assignment guidelines
form.addEventListener("submit", function (event) {
    event.preventDefault();
    // push field values as constants
    const email = document.getElementById("email").value.trim();
    const tel = phoneInput.value.trim();
    const emailError = document.getElementById("emailError");
    const telError = document.getElementById("telError");

    emailError.textContent = "";
    telError.textContent = "";

    // define email restriction: one or more characters, @ symbol required, 2+ letters/numbers, period, 3 characters.
    const emailRegex =
        /^[^\s@]+@[a-zA-Z0-9]{2,}\.[a-zA-Z]{3}$/;
    
    // define phone restriction to 10 numbers
    const telRegex = /^\d{10}$/;

    // if email register =! restrictions, returns error
    if (!emailRegex.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        return;
    }
    // if tel register =! restrictions, returns error
    if (!telRegex.test(tel)) {
        telError.textContent = "Please enter a valid 10-digit phone number.";
        return;
    }

    // Success prompt after form submission
    successModal.showModal();
    form.reset();
});

// Close modal
closeModalBtn.addEventListener("click", () => {
    successModal.close();
});

// phone input 10 digits
phoneInput.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "").slice(0, 10);
});
