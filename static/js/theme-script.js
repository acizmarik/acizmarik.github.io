document.addEventListener('DOMContentLoaded', () => {
    const $navbarBurgers = Array.prototype.slice.call(document.querySelectorAll('.navbar-burger'), 0);
    if ($navbarBurgers.length > 0) {
      $navbarBurgers.forEach( el => {
        el.addEventListener('click', () => {
          const target = el.dataset.target;
          const $target = document.getElementById(target);
          const isActive = el.classList.toggle('is-active');
          el.setAttribute('aria-expanded', isActive);
          $target.classList.toggle('is-active');
        });
      });
    }
});