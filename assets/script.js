'use strict';



/**
 * add event on multiple elements
 */

const addEventOnElements = function (elements, eventType, callback) {
  for (let i = 0, len = elements.length; i < len; i++) {
    elements[i].addEventListener(eventType, callback);
  }
}



/**
 * MOBILE NAVBAR
 * navbar will show after clicking menu button
 */

const navbar = document.querySelector("[data-navbar]");
const navToggler = document.querySelector("[data-nav-toggler]");
const navLinks = document.querySelectorAll("[data-nav-link]");

const toggleNav = function () {
  navbar.classList.toggle("active");
  this.classList.toggle("active");
}

navToggler.addEventListener("click", toggleNav);

const navClose = () => {
  navbar.classList.remove("active");
  navToggler.classList.remove("active");
}

addEventOnElements(navLinks, "click", navClose);



/**
 * HEADER and BACK TOP BTN
 * header and back top btn will be active after scrolled down to 100px of screen
 */

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

const activeEl = function () {
  if (window.scrollY > 100) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
}

window.addEventListener("scroll", activeEl);



/**
 * Button hover ripple effect
 */

const buttons = document.querySelectorAll("[data-btn]");

const buttonHoverRipple = function (event) {
  this.style.setProperty("--top", `${event.offsetY}px`);
  this.style.setProperty("--left", `${event.offsetX}px`);
}

addEventOnElements(buttons, "mousemove", buttonHoverRipple);



/**
 * Scroll reveal
 */

const revealElements = document.querySelectorAll("[data-reveal]");

const revealElementOnScroll = function () {
  for (let i = 0, len = revealElements.length; i < len; i++) {
    const isElementInsideWindow = revealElements[i].getBoundingClientRect().top < window.innerHeight / 1.1;

    if (isElementInsideWindow) {
      revealElements[i].classList.add("revealed");
    }
  }
}

window.addEventListener("scroll", revealElementOnScroll);

window.addEventListener("load", revealElementOnScroll);



/**
 * Custom cursor
 */

const cursor = document.querySelector("[data-cursor]");
const hoverElements = [...document.querySelectorAll("a"), ...document.querySelectorAll("button")];

const cursorMove = function (event) {
  cursor.style.top = `${event.clientY}px`;
  cursor.style.left = `${event.clientX}px`;
}

window.addEventListener("mousemove", cursorMove);

addEventOnElements(hoverElements, "mouseover", function () {
  cursor.classList.add("hovered");
});

addEventOnElements(hoverElements, "mouseout", function () {
  cursor.classList.remove("hovered");
});





//--- Добавленная часть кода всплывающее окно с загадкой---//

window.onload = function () {
  // --- создаём затемнённый фон ---
  const popup = document.createElement("div");
  popup.style.position = "fixed";
  popup.style.inset = "0";
  popup.style.background = "rgba(0,0,0,0.6)";
  popup.style.display = "flex";
  popup.style.alignItems = "center";
  popup.style.justifyContent = "center";
  popup.style.zIndex = "9999";
  popup.style.animation = "fadeIn 0.6s ease forwards";

  // --- создаём само окно ---
  const content = document.createElement("div");
  content.style.background = "white";
  content.style.padding = "25px";
  content.style.borderRadius = "15px";
  content.style.textAlign = "center";
  content.style.width = "300px";
  content.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";
  content.style.animation = "slideDown 0.5s ease forwards";

  const title = document.createElement("h2");
  title.textContent = "Вы преподаватель?";
  content.appendChild(title);

  // --- кнопки ---
  const yesBtn = document.createElement("button");
  yesBtn.textContent = "Да";
  const noBtn = document.createElement("button");
  noBtn.textContent = "Нет";

  [yesBtn, noBtn].forEach((btn) => {
    btn.style.margin = "10px";
    btn.style.padding = "8px 15px";
    btn.style.border = "none";
    btn.style.borderRadius = "8px";
    btn.style.backgroundColor = "#0078ff";
    btn.style.color = "white";
    btn.style.cursor = "pointer";
    btn.onmouseover = () => (btn.style.backgroundColor = "#005fcc");
    btn.onmouseout = () => (btn.style.backgroundColor = "#0078ff");
  });

  // --- загадка ---
  const riddleText = document.createElement("p");
  riddleText.textContent = "Загадка: Что можно увидеть с закрытыми глазами?";
  const input = document.createElement("input");
  input.placeholder = "Ваш ответ...";
  input.style.padding = "8px";
  input.style.width = "90%";
  input.style.marginTop = "10px";
  input.style.borderRadius = "6px";
  input.style.border = "1px solid #000000ff";
  const checkBtn = document.createElement("button");
  checkBtn.textContent = "Проверить";
  checkBtn.style.marginTop = "10px";
  checkBtn.style.padding = "8px 15px";
  checkBtn.style.border = "none";
  checkBtn.style.borderRadius = "8px";
  checkBtn.style.backgroundColor = "#0078ff";
  checkBtn.style.color = "white";
  checkBtn.style.cursor = "pointer";
  const msg = document.createElement("p");

  const riddleBlock = document.createElement("div");
  riddleBlock.style.display = "none";
  riddleBlock.append(riddleText, input, checkBtn, msg);

  // --- добавляем кнопки и блоки в окно ---
  const btnBlock = document.createElement("div");
  btnBlock.append(yesBtn, noBtn);
  content.append(btnBlock, riddleBlock);
  popup.appendChild(content);
  document.body.appendChild(popup);

  // --- логика ---
  const correctAnswer = "сон";

  yesBtn.onclick = () => popup.remove();

  noBtn.onclick = () => {
    btnBlock.style.display = "none";
    riddleBlock.style.display = "block";
  };

  checkBtn.onclick = () => {
    const answer = input.value.trim().toLowerCase();
    if (answer === correctAnswer) {
      msg.textContent = "Верно! Добро пожаловать!";
      msg.style.color = "green";
      setTimeout(() => popup.remove(), 1000);
    } else {
      msg.textContent = "Неправильно! Попробуйте ещё раз.";
      msg.style.color = "red";
    }
  };


  const style = document.createElement("style");
  style.textContent = `
    @keyframes fadeIn { from {opacity: 0;} to {opacity: 1;} }
    @keyframes slideDown { from {transform: translateY(-30px); opacity:0;} to {transform: translateY(0); opacity:1;} }
  `;
  document.head.appendChild(style);
};






window.addEventListener("scroll", function () {
  const header = document.querySelector("header"); // твоя шапка
  if (!header) return; // если шапки нет — выходим

  // Когда прокрутка больше 50px
  if (window.scrollY > 50) {
    header.style.position = "fixed";
    header.style.top = "0";
    header.style.left = "0";
    header.style.right = "0";
    header.style.width = "100%";
    header.style.zIndex = "1000";

    // Анимация уменьшения
    header.style.transition = "all 0.3s ease";
    header.style.padding = "10px 0";
    header.style.background = "#2a1953ff";
    header.style.fontSize = "1.2rem";
    header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.3)";
  } else {
    // Возврат исходного состояния
    header.style.position = "relative";
    header.style.padding = "30px 0";
    header.style.background = "#2a1953ff";
    header.style.fontSize = "1.6rem";
    header.style.boxShadow = "none";
  }
});






// === Прелоадер ===

// Создаём контейнер
const preloader = document.createElement("div");
preloader.style.position = "fixed";
preloader.style.top = "0";
preloader.style.left = "0";
preloader.style.width = "100%";
preloader.style.height = "100%";
preloader.style.background = "#0d1117"; // тёмный фон, как у геймерских сайтов
preloader.style.display = "flex";
preloader.style.alignItems = "center";
preloader.style.justifyContent = "center";
preloader.style.zIndex = "9999";
preloader.style.transition = "opacity 0.6s ease";

// Создаём спиннер
const spinner = document.createElement("div");
spinner.style.width = "60px";
spinner.style.height = "60px";
spinner.style.border = "6px solid #333";
spinner.style.borderTop = "6px solid #00ff88";
spinner.style.borderRadius = "50%";
spinner.style.animation = "spin 1s linear infinite";

// Добавляем спиннер в прелоадер
preloader.appendChild(spinner);
document.body.appendChild(preloader);

// === Анимация вращения (создаётся через JS) ===
const style = document.createElement("style");
style.textContent = `
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
`;
document.head.appendChild(style);

// === Когда страница загрузилась ===
window.addEventListener("load", () => {
  preloader.style.opacity = "0";
  setTimeout(() => {
    preloader.remove();
  }, 600); // через 0.6 сек прелоадер исчезает
});









// === Создаём полосу прогресса ===
const progressBar = document.createElement("div");
progressBar.style.position = "fixed";
progressBar.style.top = "0";
progressBar.style.left = "0";
progressBar.style.height = "6px";
progressBar.style.width = "0%";
progressBar.style.background = "linear-gradient(90deg, #00ff88, #0078ff)";
progressBar.style.zIndex = "9999";
progressBar.style.transition = "width 0.1s linear";
document.body.appendChild(progressBar);



// === Отслеживаем прокрутку ===
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY; // сколько прокрутили сверху
  const docHeight = document.documentElement.scrollHeight - window.innerHeight; // общая прокручиваемая высота
  const progress = (scrollTop / docHeight) * 100;
  progressBar.style.width = progress + "%";
});











