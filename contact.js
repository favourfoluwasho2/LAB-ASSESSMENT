/* =========================================================
   Fofa Portfolio — contact.js
   Contact form validation. This is a front-end only demo —
   there's no backend, so "sending" just simulates success.
   To send real messages, connect this form to a service like
   Formspree or EmailJS (no server required — see README).
   ========================================================= */

(function () {
  const form = document.getElementById('contact-form');
  if (!form) return; // only run this script on contact.html

  const fields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    message: document.getElementById('message')
  };
  const successBox = document.getElementById('form-success');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[0-9]+$/;

  function showError(field, msg) {
    const group = field.closest('.form-group');
    group.classList.add('error');
    group.querySelector('.error-message').textContent = msg;
  }

  function clearError(field) {
    const group = field.closest('.form-group');
    group.classList.remove('error');
    group.querySelector('.error-message').textContent = '';
  }

  function validateField(field) {
    const value = field.value.trim();

    if (field === fields.name && !value) {
      showError(field, 'Please enter your name.');
      return false;
    }

    if (field === fields.email) {
      if (!value) { showError(field, 'Please enter your email address.'); return false; }
      if (!emailPattern.test(value)) {
        showError(field, 'Please enter a valid email address (e.g. name@example.com).');
        return false;
      }
    }

    if (field === fields.phone) {
      if (!value) { showError(field, 'Please enter your phone number.'); return false; }
      if (!phonePattern.test(value)) {
        showError(field, 'Phone number should contain digits only — no spaces, dashes, or letters.');
        return false;
      }
    }

    if (field === fields.message && !value) {
      showError(field, 'Please enter a message.');
      return false;
    }

    clearError(field);
    return true;
  }

  // Live validation: re-check a field once the user leaves it,
  // and clear the error as soon as they fix it.
  Object.keys(fields).forEach(function (key) {
    fields[key].addEventListener('blur', function () { validateField(fields[key]); });
    fields[key].addEventListener('input', function () {
      if (fields[key].closest('.form-group').classList.contains('error')) {
        validateField(fields[key]);
      }
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    successBox.classList.remove('show');

    let isValid = true;
    Object.keys(fields).forEach(function (key) {
      if (!validateField(fields[key])) isValid = false;
    });
    if (!isValid) return;

    successBox.textContent = 'Thanks, ' + fields.name.value.trim() + '! Your message has been received — I\'ll get back to you soon.';
    successBox.classList.add('show');
    form.reset();
    Object.keys(fields).forEach(function (key) { clearError(fields[key]); });
  });
})();
