const select = document.querySelector('.control__select');
const arrow = document.querySelector('.control__select-arrow');

/**
 * Обработчик клика на селект (открытие или закрытие)
 */
function onSelectClick () {
  arrow.classList.toggle('control__select-arrow--open');
}

select.addEventListener('click', onSelectClick);

/**
 * Обработчик при потере фокуса у селекта
 */
function onBlurSelect() {
  arrow.classList.remove('control__select-arrow--open');
}

select.addEventListener('blur', onBlurSelect);
