/**
 * Хелпер для блокирования скроллинга в iOS
 * В проекте используется overflow: hidden для блокировки, но в некоторых случаях этого недостаточно. Данный хелпер призван решать эту проблему
 */

let scrollY = 0;
let prevTop = '';

export const isScrollLocked = () => document.body.classList.contains('is-locked');

export const lockScroll = () => {
    // Повторная блокировка затерла бы сохраненную позицию: у зафиксированного body window.scrollY равен 0
    if (isScrollLocked()) return;

    scrollY = window.scrollY;
    prevTop = document.body.style.top;

    // Смещение задается инлайном, а не через css-переменную: при сборке ее могут переименовать или заменить на значение
    document.body.style.top = `${-scrollY}px`;
    document.body.classList.add('is-locked');
};

export const unlockScroll = () => {
    if (!isScrollLocked()) return;

    document.body.classList.remove('is-locked');
    document.body.style.top = prevTop;
    window.scrollTo(0, scrollY);
};

/**
 * @deprecated Ничего не делает, смещение страницы задается в `lockScroll`
 */
export const syncHeight = () => {};
