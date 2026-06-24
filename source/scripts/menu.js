const button = document.querySelector('.main-header__toggle');
const menu = document.querySelector('.main-nav');

/**
 * Обработчик клика бургер кнопку
 */
function onButtonClick () {
  menu.classList.toggle('main-nav--open');
  button.classList.toggle('main-header__toggle--open');
}

button.addEventListener('click', onButtonClick);
