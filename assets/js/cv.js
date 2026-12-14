const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  navigation.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Atidaryti meniu');
}
toggle.addEventListener('click', () => {
  const open = navigation.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Uždaryti meniu' : 'Atidaryti meniu');
});
navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    closeMenu();
    toggle.focus();
  }
});
window.matchMedia('(min-width: 992px)').addEventListener('change', closeMenu);
document.querySelectorAll('.print-button').forEach((button) =>
  button.addEventListener('click', () => {
    closeMenu();
    window.print();
  })
);
const links = [...navigation.querySelectorAll('a')];
const sections = links.map((link) => document.querySelector(link.getAttribute('href')));
function updateNavigation() {
  let active = sections[0];
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 160) active = section;
  });
  links.forEach((link) => {
    const selected = link.getAttribute('href') === '#' + active.id;
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, { passive: true });
updateNavigation();

// Paslaugos nuoroda atveria suskleistą turinio pavyzdį.
const contentDemo = document.querySelector('#turinio-pavyzdys');
function openContentDemo() {
  if (window.location.hash === '#turinio-pavyzdys') contentDemo.open = true;
}
document.querySelector('a[href="#turinio-pavyzdys"]').addEventListener('click', () => {
  contentDemo.open = true;
});
window.addEventListener('hashchange', openContentDemo);
openContentDemo();
contentDemo.addEventListener('toggle', () => {
  if (!contentDemo.open)
    contentDemo.querySelectorAll('video, audio').forEach((media) => media.pause());
});

const resource = document.querySelector('.learning-resource');
const playerTemplate = resource.querySelector('template');
if (location.protocol === 'file:') {
  const hint = document.createElement('p');
  hint.textContent =
    'Įterptam grotuvui atverkite svetainę per „Live Server“ arba žiūrėkite įrašą tiesiogiai „YouTube“.';
  playerTemplate.replaceWith(hint);
} else {
  function updatePlayer() {
    const player = resource.querySelector('iframe');
    if (!resource.open) player?.remove();
    else if (!player) playerTemplate.after(playerTemplate.content.cloneNode(true));
  }
  resource.addEventListener('toggle', updatePlayer);
  updatePlayer();
}
