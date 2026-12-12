"use strict";


const menu = document.querySelector(".menu");
const menuLink = document.querySelectorAll(".menu-link");
const sections = document.querySelectorAll("section[id]");
const burgerBtn = document.querySelector(".burger-menu");
const taskCards = document.querySelectorAll('.task-item');
const taskDetails = document.querySelectorAll('.detail-content');
const questionBtn = document.querySelectorAll('.question-name');
const form = document.querySelector('form');
const formMessage = document.querySelector('.form-message');
const track = document.getElementById('gallery-track');
const prevBtn = document.getElementById('slider-prev');
const nextBtn = document.getElementById('slider-next');


// подсветка активной страницы
window.addEventListener("scroll", () => {
    let sectionId = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 100) {
            sectionId = section.getAttribute("id")
        }
    })

    menuLink.forEach(link => {
    link.classList.remove("active")
    if (link.getAttribute("href") === `#${sectionId}`) {
        link.classList.add("active")
    }
})
})

// работа с бургер меню по клику на кнопку, ссылку и в целом экран
if (burgerBtn && menu) {
    burgerBtn.addEventListener("click", () => {
        burgerBtn.classList.toggle("is-active");
        menu.classList.toggle("is-active");
    });
}

menuLink.forEach(link => {
    link.addEventListener("click", () => {
        if (menu.classList.contains('is-active')) {
            menu.classList.remove('is-active');
            burgerBtn.classList.remove('is-active');
        }
    });
});

document.addEventListener('click', (e) => {
    if (
        menu.classList.contains('is-active') && 
        !menu.contains(e.target) && 
        !burgerBtn.contains(e.target)
    ) {
        menu.classList.remove('is-active');
        burgerBtn.classList.remove('is-active');
    }
});

//выпадающий список
const dropdownParent = document.querySelector('.has-dropdown');
const dropdownMenu = document.querySelector('.dropdown-menu');

if (dropdownParent && dropdownMenu) {

    dropdownParent.addEventListener('mouseenter', () => {
        dropdownMenu.classList.add('is-open');
    });

    dropdownParent.addEventListener('mouseleave', () => {
        dropdownMenu.classList.remove('is-open');
    });
}


//Табы
taskCards.forEach(card => {
    card.addEventListener('click', () => {

        taskCards.forEach(c => c.setAttribute('area-pressed', 'false'));
        card.setAttribute('area-pressed', 'true');
        taskDetails.forEach(detail => detail.classList.remove('is-visible'));

        const targetID = card.dataset.value;
        const targetDetail = document.getElementById(targetID);

        if (targetDetail) {
            targetDetail.classList.add('is-visible');
        };
    });
})


//Аккордеон
questionBtn.forEach(button => {
    button.addEventListener('click', () => {
        const answer = button.nextElementSibling;
        const plusIcon = button.querySelector('.plus-icon');
        const minusIcon = button.querySelector('.minus-icon');
        const willOpen = answer.hidden;
        answer.hidden = !willOpen;
        button.setAttribute('aria-expended', String(willOpen));

        if (willOpen) {
            plusIcon.style.display = 'none';  // Прячем плюс
            minusIcon.style.display = 'block'; // Показываем минус
        } else {
            plusIcon.style.display = 'block'; // Показываем плюс
            minusIcon.style.display = 'none';  // Прячем минус
        }
    })
})


//карусель
if (track && prevBtn && nextBtn) {
    
    // вперёд
    nextBtn.addEventListener('click', () => {
        const firstSlide = track.firstElementChild;
        track.appendChild(firstSlide);
    });

    // назад
    prevBtn.addEventListener('click', () => {
        const lastSlide = track.lastElementChild;
        track.prepend(lastSlide);
    });
}

//form
form.addEventListener("submit", (event) => {
  event.preventDefault();
 
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim()
  const isEmailValid = email.includes('@') && email.includes('.');
 
  formMessage.classList.remove("is-error", "is-success");
 
  if (!name || !email) {
    formMessage.textContent = "Заполните имя и email.";
    formMessage.classList.add("is-error");
    return;
  }
 
  if (!isEmailValid) {
    formMessage.textContent = "Проверьте формат email.";
    formMessage.classList.add("is-error");
    return;
  }
 
  formMessage.textContent = `${name}, регистрация выполнена. Данные на сервер не отправлялись.`;
  formMessage.classList.add("is-success");
  form.reset();
});


//modal
const modal = document.getElementById('signup-modal');
const openBtnDesktop = document.getElementById('open-modal');
const openBtnMobile = document.getElementById('open-modal-mobile');
const closeBtn = document.getElementById('close-modal');
const openBtnBanner = document.getElementById('open-modal-banner');
const modalForm = document.querySelector('.modal-form');

if (openBtnBanner && modal) {
    openBtnBanner.addEventListener('click', () => {
        modal.classList.add('is-active');
        document.body.classList.add('no-scroll');
    });
}

function openModal() {
    if (modal) {
        modal.classList.add('is-active');
        document.body.classList.add('no-scroll');
    }
}
function closeModal() {
    if (modal) {
        modal.classList.remove('is-active');
        document.body.classList.remove('no-scroll');
        if (modalForm) {
        modalForm.reset();
        }
    }
}

// Открытие
if (openBtnDesktop) {
    openBtnDesktop.addEventListener('click', openModal);
}
if (openBtnMobile) {
    openBtnMobile.addEventListener('click', openModal);
}

// Закрытие
if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
}
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-active')) {
        closeModal();
    }
});



//куки
const cookieBanner = document.getElementById('cookie-banner');
const acceptCookiesBtn = document.getElementById('accept-cookies');

if (cookieBanner && acceptCookiesBtn) {
    acceptCookiesBtn.addEventListener('click', () => {
        cookieBanner.style.display = 'none';
    });
}