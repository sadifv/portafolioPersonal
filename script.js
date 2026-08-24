(function() {
  'use strict';

  // ---------- MENÚ HAMBURGUESA ----------
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navList = document.getElementById('navList');

  if (hamburgerBtn && navList) {
    hamburgerBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      navList.classList.toggle('open');
      const icon = this.querySelector('i');
      if (navList.classList.contains('open')) {
        icon.className = 'fas fa-times';
      } else {
        icon.className = 'fas fa-bars';
      }
    });

    // Cerrar menú al hacer clic en un enlace
    navList.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navList.classList.remove('open');
        const icon = hamburgerBtn.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      });
    });
  }

  // ---------- BARRAS DE PROGRESO ANIMADAS (CORREGIDO) ----------
  const skillFills = document.querySelectorAll('.skill-bar-fill');
  // CORREGIDO: el ID en tu HTML es 'habilidades', no 'skills'
  const skillsSection = document.getElementById('habilidades');

  function resetBars() {
    skillFills.forEach(fill => {
      fill.style.width = '0%';
    });
  }

  function animateBars() {
    skillFills.forEach((fill, index) => {
      const width = fill.getAttribute('data-width');
      if (width) {
        // Pequeño delay escalonado para cada barra
        setTimeout(() => {
          fill.style.width = width + '%';
        }, index * 150); // 150ms de diferencia entre cada barra
      }
    });
  }

  // Si hay IntersectionObserver disponible
  if (skillsSection && 'IntersectionObserver' in window) {
    // Resetear barras antes de observar
    resetBars();
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateBars();
        } else {
          // Resetear cuando salga de vista para volver a animar
          resetBars();
        }
      });
    }, { threshold: 0.3 });
    
    observer.observe(skillsSection);
  } else if (skillsSection) {
    // Fallback para navegadores sin IntersectionObserver
    resetBars();
    setTimeout(animateBars, 300);
  }

  // Si la sección ya está visible al cargar la página
  if (skillsSection && skillsSection.getBoundingClientRect().top < window.innerHeight) {
    resetBars();
    setTimeout(animateBars, 200);
  }

  // ---------- VALIDACIÓN FORMULARIO ----------
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const formSuccess = document.getElementById('formSuccess');

  function validateName() {
    const val = nameInput.value.trim();
    if (val.length < 2) {
      nameError.textContent = '⛔ Mínimo 2 caracteres';
      return false;
    } else {
      nameError.textContent = '';
      return true;
    }
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(val)) {
      emailError.textContent = '⛔ Email inválido';
      return false;
    } else {
      emailError.textContent = '';
      return true;
    }
  }

  function validateMessage() {
    const val = messageInput.value.trim();
    if (val.length < 5) {
      messageError.textContent = '⛔ Mínimo 5 caracteres';
      return false;
    } else {
      messageError.textContent = '';
      return true;
    }
  }

  if (nameInput) nameInput.addEventListener('input', validateName);
  if (emailInput) emailInput.addEventListener('input', validateEmail);
  if (messageInput) messageInput.addEventListener('input', validateMessage);

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isMessageValid = validateMessage();

      if (isNameValid && isEmailValid && isMessageValid) {
        formSuccess.textContent = '✅ ¡Mensaje enviado correctamente! (demo)';
        formSuccess.style.color = '#0b5e42';
        // Opcional: resetear campos
        // this.reset();
        // nameError.textContent = '';
        // emailError.textContent = '';
        // messageError.textContent = '';
      } else {
        formSuccess.textContent = '❌ Revisa los campos resaltados.';
        formSuccess.style.color = '#b91c1c';
      }
    });
  }

  // ---------- INTERACCIÓN CARDS PROYECTOS ----------
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function() {
      this.style.backgroundColor = 'rgba(79,70,229,0.05)';
      setTimeout(() => this.style.backgroundColor = '', 400);
    });
  });

  console.log('✅ Portafolio cargado correctamente.');
})();