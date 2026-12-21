'use strict';
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#landing-nav');
if (toggle && nav) {
  const close = () => {nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');};
  toggle.addEventListener('click', () => {const open = nav.classList.toggle('is-open');toggle.setAttribute('aria-expanded',String(open));});
  nav.addEventListener('click', e => {if(e.target.closest('a')) close();});
  document.addEventListener('keydown', e => {if(e.key==='Escape' && nav.classList.contains('is-open')) {close();toggle.focus();}});
}
