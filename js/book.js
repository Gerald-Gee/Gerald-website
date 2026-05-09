/* ════════════════════════════════════════════
   BOOK GERALD — FORM JS
════════════════════════════════════════════ */

const bookForm = document.getElementById('bookForm');
const formSuccess = document.getElementById('formSuccess');
const submitBtn = document.getElementById('submitBtn');

if (bookForm) {
  bookForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation
    const required = bookForm.querySelectorAll('[required]');
    let valid = true;

    required.forEach(field => {
      field.style.borderColor = '';
      if (field.type === 'checkbox') {
        if (!field.checked) {
          valid = false;
          field.closest('.form-check').querySelector('label').style.color = '#FCF9DA';
        }
      } else if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = 'rgba(252, 249, 218, 0.7)';
      }
    });

    if (!valid) {
      // Scroll to first error
      const firstError = bookForm.querySelector('[style*="borderColor"]');
      if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }


    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;

    const formData = new FormData(bookForm);

    fetch(bookForm.action, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    })
    .then(response => {
      if (response.ok) {
        bookForm.style.display = 'none';
        formSuccess.style.display = 'block';
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        submitBtn.textContent = 'Get My Diagnosis →';
        submitBtn.disabled = false;
        alert('Something went wrong. Please try again or contact Gerald directly on WhatsApp.');
      }
    })
    .catch(() => {
      submitBtn.textContent = 'Get My Diagnosis →';
      submitBtn.disabled = false;
      alert('Connection error. Please check your internet and try again.');
    });

    /*
      ─── TO CONNECT A REAL BACKEND ───
      Replace the setTimeout above with a fetch() call, e.g.:

      fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(bookForm)))
      }).then(res => {
        if (res.ok) {
          bookForm.style.display = 'none';
          formSuccess.style.display = 'block';
        }
      });

      OR use Netlify Forms by adding: data-netlify="true" to the <form> tag.
    */
  });
}