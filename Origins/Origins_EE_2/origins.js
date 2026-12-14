const headerNav = document.querySelector('.header_container');

const fireNav = document.querySelector('.fire_nav');
const iceNav = document.querySelector('.ice_nav');
const lightningNav = document.querySelector('.lightning_nav');
const windNav = document.querySelector('.wind_nav');

const cloneNav = headerNav.cloneNode(true);
// No page has a .fire_nav yet, so skip it instead of stopping with an error.
fireNav?.appendChild(cloneNav);
