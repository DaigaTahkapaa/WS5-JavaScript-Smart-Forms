// Targets the main signup form element used to listen for submit/clear events
const form = document.getElementById("signupForm");

// Maps input and control elements for easy access across the script.
// Access fields by name, e.g. fields.email, fields.password
const fields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    password: document.getElementById('password'),
    phone: document.getElementById('phone'),
    companyToggle: document.getElementById('companyToggle'),
    company: document.getElementById('company'),
    hp: document.getElementById('hp')
};

// Links to DOM elements where field-specific error messages are shown.
// Use errorEls.name.textContent = '...' to display an error for the name field.
const errorEls = {
    name: document.getElementById('nameError'),
    email: document.getElementById('emailError'),
    password: document.getElementById('passwordError'),
    phone: document.getElementById('phoneError'),
    company: document.getElementById('companyError')
};

// Container that holds the company-related fields (shown/hidden based on a toggle)
const companySection = document.getElementById('companyFields');

// Targets the form-level error summary (used to present overall validation errors)
const summary = document.getElementById('error-summary');

// Button that clears the form; wire up to reset logic via clearBtn.addEventListener(...)
const clearBtn = document.getElementById('clearBtn');

// Toggle company fields
fields.companyToggle.addEventListener('change', () => {
    companySection.hidden = !fields.companyToggle.checked;
    if (!companySection.hidden) fields.company.setAttribute('required', '');
    else {
        fields.company.removeAttribute('required');
        errorEls.company.textContent = '';
    }
});

// Debounce utility to limit validation frequency
function debounce(fn, wait = 250) {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => fn(...args), wait);
    };
}

// Field validation rules
// validateName: checks for the name field.
// - Ensures the field is not empty (required)
// - Ensures the trimmed value has at least 2 characters
// Updates the per-field error text and the aria-invalid attribute.
function validateName() {
    const el = fields.name;
    // Clear any previous custom error
    el.setCustomValidity('');
    // If the field is empty (required)
    if (el.validity.valueMissing)
        el.setCustomValidity('Name is required.');
    // If the trimmed value is less than 2 characters
    else if (el.value.trim().length < 2)
        el.setCustomValidity('Name must be at least 2 characters.');
    // Update the per-field error text
    errorEls.name.textContent = el.validationMessage;
    // Update aria-invalid for accessibility
    el.setAttribute('aria-invalid', String(!el.checkValidity()));
    return el.checkValidity();
}

// validateEmail: checks for the email field.
// - Ensures the field is not empty (required)
// - Ensures the value matches the browser's built-in email format
//   (typeMismatch is true if the value is not a valid email)
// Updates the per-field error text and the aria-invalid attribute.
function validateEmail() {
    const el = fields.email;
    // Clear any previous custom error
    el.setCustomValidity('');
    // If the field is empty (required)
    if (el.validity.valueMissing)
        el.setCustomValidity('Email is required.');
    // If the value is not a valid email address (typeMismatch)
    else if (el.validity.typeMismatch)
        el.setCustomValidity('Enter a valid email address.');
    // Update the per-field error text
    errorEls.email.textContent = el.validationMessage;
    // Update aria-invalid for accessibility
    el.setAttribute('aria-invalid', String(!el.checkValidity()));
    return el.checkValidity();
}

// validatePassword: checks for the password field.
// - Ensures the field is not empty (required)
// - Ensures the value is at least 8 characters (tooShort)
// - Ensures the value contains at least one uppercase letter, one lowercase letter, and one digit
//   (using a regex: /(?=.*[A-Z])(?=.*[a-z])(?=.*\d)/)
// Updates the per-field error text and the aria-invalid attribute.
function validatePassword() {
    const el = fields.password;
    // Clear any previous custom error
    el.setCustomValidity('');
    // If the field is empty (required)
    if (el.validity.valueMissing)
        el.setCustomValidity('Password is required.');
    // If the value is too short (minlength not met)
    else if (el.validity.tooShort)
        el.setCustomValidity('Password must be at least 8 characters.');
    // If the value does not contain upper, lower, and a number
    else if (!/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)/.test(el.value))
        el.setCustomValidity('Add upper, lower, and a number.');
    // Update the per-field error text
    errorEls.password.textContent = el.validationMessage;
    // Update aria-invalid for accessibility
    el.setAttribute('aria-invalid', String(!el.checkValidity()));
    return el.checkValidity();
}

// validatePhone: checks for the phone field.
// - If the field is not empty and does not match the pattern attribute, shows a custom error message
// - Uses the browser's built-in pattern validation (pattern attribute on the input)
// Updates the per-field error text and the aria-invalid attribute.
function validatePhone() {
    const el = fields.phone;
    // Clear any previous custom error
    el.setCustomValidity('');
    // If the field is not empty and does not match the pattern attribute (invalid)
    if (el.value && !el.checkValidity())
        el.setCustomValidity('Phone format example: +358 40 123 4567');
    // Update the per-field error text
    errorEls.phone.textContent = el.validationMessage;
    // Update aria-invalid for accessibility
    el.setAttribute('aria-invalid', String(!el.checkValidity()));
    return el.checkValidity();
}

// validateCompany: checks for the company name field.
// - If the company section is hidden, always returns true (no validation needed)
// - If visible, ensures the field is not empty (required)
// Updates the per-field error text and the aria-invalid attribute.
function validateCompany() {
    // If company fields are hidden, skip validation
    if (companySection.hidden) return true;
    const el = fields.company;
    // Clear any previous custom error
    el.setCustomValidity('');
    // If the field is empty (required)
    if (el.validity.valueMissing)
        el.setCustomValidity('Company name is required when registering as a company.');
    // Update the per-field error text
    errorEls.company.textContent = el.validationMessage;
    // Update aria-invalid for accessibility
    el.setAttribute('aria-invalid', String(!el.checkValidity()));
    return el.checkValidity();
}

// Live validation with debounce and summary update
// Whenever the user types in the name field, this will:
// 1. Run validateName (debounced: waits 150ms after last keystroke before running)
//    - debounce(validateName, 150)() creates a debounced version and immediately calls it
// 2. Update the error summary display by calling buildSummary()
// This provides live validation feedback and keeps the summary in sync as the user types.
fields.name.addEventListener('input', () => { debounce(validateName, 150)(); buildSummary(); });
fields.email.addEventListener('input', () => { debounce(validateEmail, 150)(); buildSummary(); });
fields.password.addEventListener('input', () => { debounce(validatePassword, 150)(); buildSummary(); });
fields.phone.addEventListener('input', () => { debounce(validatePhone, 150)(); buildSummary(); });
fields.company.addEventListener('input', () => { debounce(validateCompany, 150)(); buildSummary(); });

// buildSummary: Collects all current validation errors and displays them in the error summary box at the top of the form.
// - Calls each field's validate function; if invalid, adds a message to the problems array
// - If there are any problems, shows the summary and lists all issues
// - If no problems, hides the summary
function buildSummary() {
    const problems = [];
    // Validate each field and collect error messages if invalid
    if (!validateName())
        problems.push('Name: ' + fields.name.validationMessage);
    if (!validateEmail())
        problems.push('Email: ' + fields.email.validationMessage);
    if (!validatePassword())
        problems.push('Password: ' + fields.password.validationMessage);
    if (!validatePhone())
        problems.push('Phone: ' + fields.phone.validationMessage);
    if (!companySection.hidden && !validateCompany())
        problems.push('Company: ' + fields.company.validationMessage);
    // If there are any problems, show the summary and list them
    if (problems.length) {
        summary.classList.remove('visually-hidden');
        summary.innerHTML = 'Please fix the following: ' + problems.join('<br>');
    } else {
        // If no problems, hide the summary
        summary.classList.add('visually-hidden');
        summary.innerHTML = '';
    }
}

// Autosave and store data
const STORAGE_KEY = 'ws5-signup';
// saveDraft: Saves the current form field values as a draft in the browser's localStorage.
// - Collects all relevant field values into a data object
// - Converts the data object to a JSON string
// - Stores it in localStorage under the key STORAGE_KEY
// - This means the draft is saved locally in the user's browser and will persist across page reloads
function saveDraft() {
    const data = {
        name: fields.name.value,
        email: fields.email.value,
        phone: fields.phone.value,
        password: fields.password.value,
        companyToggle: fields.companyToggle.checked,
        company: fields.company.value
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    console.log('Saved Draft:', data);
}

// restoreDraft: Loads saved form data from localStorage and fills the form fields.
// - Reads the JSON string from localStorage using STORAGE_KEY
// - Parses the JSON into a data object
// - Sets each form field's value from the data object (or empty string if missing)
// - Restores the company toggle and shows/hides the company section accordingly
// - Logs the restored data to the console for debugging
// - If anything goes wrong (e.g. JSON parse error), logs an error to the console
function restoreDraft() {
    try {
        // Get the saved draft from localStorage
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        // Parse the JSON string into an object
        const data = JSON.parse(raw);
        // Restore each field value (or empty string if missing)
        fields.name.value = data.name || '';
        fields.email.value = data.email || '';
        fields.phone.value = data.phone || '';
        fields.password.value = data.password || '';
        // Restore the company toggle and section visibility
        fields.companyToggle.checked = Boolean(data.companyToggle);
        companySection.hidden = !fields.companyToggle.checked;
        fields.company.value = data.company || '';
        // Log the restored data for debugging
        console.log('Restored Draft:', data);
    } catch (e) {
        // Log any errors that occur during restore
        console.error('Restore Error:', e);
    }
}
// Set up autosave for the form:
// - On every input or change event in the form, run saveDraft (debounced: waits 300ms after last change)
//   This keeps the draft in localStorage up to date as the user types or changes any field.
['input', 'change'].forEach(evt => form.addEventListener(evt, debounce(saveDraft, 300)));

// On page load, restore any saved draft from localStorage and fill the form fields
restoreDraft();

// Clear form
// When the clear button is clicked:
// - Resets the form fields to their default values
// - Removes any saved draft from localStorage
// - Clears all field-specific error messages
// - Hides the company section
// - Updates the error summary display
// - Logs to the console for debugging
clearBtn.addEventListener('click', () => {
    // Reset the form fields to their default values
    form.reset();
    // Remove any saved draft from localStorage
    localStorage.removeItem(STORAGE_KEY);
    // Clear all field-specific error messages
    Object.values(errorEls).forEach(e => e.textContent = '');
    // Hide the company section
    companySection.hidden = true;
    // Update the error summary display
    buildSummary();
    // Log to the console for debugging
    console.log('Form Cleared');
});

// Submit with client-side checks and safe demo POST
form.addEventListener('submit', async (e) => {
    // Prevent the default form submission (so we can handle it in JS)
    e.preventDefault();
    // Validate all fields; if any are invalid, show summary and focus first invalid
    const isValid = validateName() && validateEmail() && validatePassword() && validatePhone() && validateCompany();
    buildSummary();
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (!isValid && firstInvalid) {
        firstInvalid.focus();
        return;
    }
    // Honeypot anti-bot check: if the hidden field has a value, block submission
    if (fields.hp.value) {
        alert('Submission blocked due to bot detection.');
        return;
    }
    // Build the payload to send (only include company if checked)
    const payload = {
        name: fields.name.value,
        email: fields.email.value,
        phone: fields.phone.value,
        company: fields.companyToggle.checked ? fields.company.value : '',
        time: new Date().toISOString()
    };
    try {
        // Send the data to a demo endpoint
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await response.json();
        // Show a success message and log the submitted data
        alert('Submitted successfully. Demo ID: ' + data.id);
        console.log('Submitted Data:', payload);
    } catch (error) {
        // Show an error if the network request fails
        alert('Network error occurred. Please try again.');
        console.error('Submission Error:', error);
    }
});

//Event listener for the blur event on the phone input
//When the user finishes editing the phone field and leaves it (the blur event), 
//the code should automatically format (normalize) the phone number to a standard style

fields.phone.addEventListener("blur", () => {
    // Extract only digits and an optional leading plus from the phone input value
    // (removes spaces, hyphens, and any other non-numeric characters except '+')
    const digits = fields.phone.value.replace(/[^0-9+]/g, '');
    // If the number starts with '0', replace it with the Finnish country code '+358'
    if (digits.startsWith('0')) {
        fields.phone.value = '+358' + digits.slice(1);
    // If the number already starts with '+', leave it as is (assume it's a full international number)
    } else if (digits.startsWith('+')) {
        fields.phone.value = digits;
    // Otherwise, treat as a Finnish number missing the country code and add '+358'
    } else {
        fields.phone.value = '+358' + digits;
    }
    //Console log for debugging
        console.log('Normalized Phone:', fields.phone.value); 
})