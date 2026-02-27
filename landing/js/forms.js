const FORM_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Отправка...';
    submitBtn.disabled = true;

    const formData = new FormData(form);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      idea: formData.get('idea'),
      consent: formData.get('consent') === 'on'
    };

    if (!validateForm(data)) {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      return;
    }

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        openModal('success-modal');
        form.reset();
      } else {
        throw new Error('Ошибка отправки');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      alert('Произошла ошибка. Пожалуйста, попробуйте позже.');
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
}

function validateForm(data) {
  if (!data.name || data.name.trim().length < 2) {
    alert('Пожалуйста, введите ваше имя');
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email)) {
    alert('Пожалуйста, введите корректный email');
    return false;
  }

  if (!data.idea || data.idea.trim().length < 10) {
    alert('Пожалуйста, опишите вашу идею подробнее');
    return false;
  }

  if (!data.consent) {
    alert('Необходимо согласие на обработку персональных данных');
    return false;
  }

  return true;
}

function initModal() {
  const modal = document.getElementById('success-modal');
  if (!modal) return;

  const closeButtons = modal.querySelectorAll('[data-modal-close]');

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => closeModal(modal));
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal(modal);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal(modal);
    }
  });
}

export function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  const firstFocusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  firstFocusable?.focus();
}

export function closeModal(modal) {
  if (!modal) return;

  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

export function initForms() {
  initContactForm();
  initModal();
}