document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault(); 

      let isValid = true; 

      nameError.textContent = '';
      emailError.textContent = '';
      messageError.textContent = '';

      if (nameInput.value.trim().length < 3) {
        nameError.textContent = 'Imię musi mieć co najmniej 3 znaki.';
        isValid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        emailError.textContent = 'Podaj poprawny adres e-mail.';
        isValid = false;
      }

      if (messageInput.value.trim().length < 10) {
        messageError.textContent = 'Wiadomość musi mieć co najmniej 10 znaków.';
        isValid = false;
      }

      if (isValid) {
        alert('Wiadomość została pomyślnie wysłana! (Symulacja)');
        contactForm.reset(); 
      }
    });

    [nameInput, emailInput, messageInput].forEach(input => {
      input.addEventListener('input', () => {
        const errorSpan = document.getElementById(input.id + 'Error');
        if (errorSpan) {
          errorSpan.textContent = ''; 
        }
      });
    });
  }
});