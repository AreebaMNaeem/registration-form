const form = document.getElementById('regForm');

const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const surname = document.getElementById('surname');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const genderRadios = document.querySelectorAll('input[name="gender"]');
const country = document.getElementById('country');
const terms = document.getElementById('terms');
const submitBtn = document.getElementById('submitBtn');


const firstNameError = document.getElementById('firstNameError');
const lastNameError = document.getElementById('lastNameError');
const surnameError = document.getElementById('surnameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const genderError = document.getElementById('genderError');
const countryError = document.getElementById('countryError');
const termsError = document.getElementById('termsError');

const summary = document.getElementById('summary');

submitBtn.disabled = true;

function showError(container, message) {
    container.innerHTML = ""; 
    const p = document.createElement("p"); 
    p.textContent = message;
    p.classList.add("error-message");
    container.appendChild(p);
}

function clearError(container) {
    container.innerHTML = "";
}


function checkFirstName() {
    const value = firstName.value.trim();
    if (value.length < 5) {
        showError(firstNameError, "First Name must be at least 5 characters");
        return false;
    } else {
        clearError(firstNameError);
        return true;
    }
}

function checkEmail() {
    const value = email.value.trim();
    if (!value.includes("@")) {
        showError(emailError, "Email must contain '@' for in your email adress");
        return false;
    } else {
        clearError(emailError);
        return true;
    }
}

function checkPassword() {
    const value = password.value.trim();
    if (value.length < 8 || !/[A-Z]/.test(value)) {
        showError(passwordError, "Password must contain at least 8 characters and one uppercase letter");
        return false;
    } else {
        clearError(passwordError);
        return true;
    }
}

function checkConfirmPassword() {
    const value = confirmPassword.value.trim();
    if (value !== password.value.trim()) {
        showError(confirmPasswordError, "Passwords do not match");
        return false;
    } else {
        clearError(confirmPasswordError);
        return true;
    }
}

function checkGender() {
    let selected = false;
    genderRadios.forEach(radio => {
        if (radio.checked) selected = true;
    });

    if (!selected) {
        showError(genderError, "Please select your gender");
        return false;
    } else {
        clearError(genderError);
        return true;
    }
}

function checkCountry() {
    if (country.value === "") {
        showError(countryError, "Please select a country");
        return false;
    } else {
        clearError(countryError);
        return true;
    }
}

function checkTerms() {
    if (!terms.checked) {
        showError(termsError, "You must agree to the terms and conditions");
        return false;
    } else {
        clearError(termsError);
        return true;
    }
}

function checkFormValidity() {
    submitBtn.disabled = !(
        checkFirstName() &&
        checkEmail() &&
        checkPassword() &&
        checkConfirmPassword() &&
        checkGender() &&
        checkCountry() &&
        checkTerms()
    );
}
 
[firstName, email, password, confirmPassword].forEach(input => {
    input.addEventListener('input', checkFormValidity);
});

genderRadios.forEach(radio => radio.addEventListener('change', checkFormValidity));
country.addEventListener('change', checkFormValidity);
terms.addEventListener('change', checkFormValidity);

form.addEventListener('submit', function(e) {
    e.preventDefault();
    summary.innerHTML = "";

    const h3 = document.createElement("h3");
    h3.textContent = "Registration Summary";

    const p1 = document.createElement("p");
    p1.textContent = "Name: " + firstName.value;

    const p2 = document.createElement("p");
    p2.textContent = "Email: " + email.value;

    const p3 = document.createElement("p");
    p3.textContent = "Country: " + country.value;

    let genderValue = "";
    genderRadios.forEach(r => {
        if (r.checked) genderValue = r.value;
    });
    const p4 = document.createElement("p");
    p4.textContent = "Gender: " + genderValue;

    summary.appendChild(h3);
    summary.appendChild(p1);
    summary.appendChild(p2);
    summary.appendChild(p3);
    summary.appendChild(p4);
});

firstName.addEventListener('input', checkFirstName);
email.addEventListener('input', checkEmail);
password.addEventListener('input', checkPassword);
confirmPassword.addEventListener('input', checkConfirmPassword);
genderRadios.forEach(radio => radio.addEventListener('change', checkGender));
country.addEventListener('change', checkCountry);
terms.addEventListener('change', checkTerms);
