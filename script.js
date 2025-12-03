// Toggle class active
const navbarNav = document.querySelector('.navbar-nav');
//ketika item menu di klik
document.querySelector('#item-menu').onclick = () => {
  navbarNav.classList.toggle('active');
};

//klik diluar sidebar untuk menghilangkan nav
const item = document.querySelector ('#item-menu');

document.addEventListener('click', function(e) {
    if(!item.contains(e.target) && !navbarNav.contains(e.target)) {
        navbarNav.classList.remove('active');
    }
});