const root = document.documentElement;
const language = document.querySelector('#lang');
const theme = document.querySelector('#theme');
const translated = document.querySelectorAll('[data-de]');
translated.forEach(el => el.dataset.en = el.textContent);

function applyPreferences(languageChanged = true) {
  const de = root.lang === 'de';
  const dark = root.classList.contains('dark');
  if (languageChanged) {
    translated.forEach(el => el.textContent = el.dataset[root.lang]);
    renderCalendar();
    language.lang = de ? 'en' : 'de';
    for (const icon of document.querySelectorAll('.meta svg')) {
      const star = icon.querySelector('use').getAttribute('href') === '#star';
      icon.setAttribute('role','img');
      icon.setAttribute('aria-label',star ? (de ? 'Sterne' : 'Stars') : 'Forks');
    }
  }
  language.textContent = de ? 'EN' : 'DE';
  language.setAttribute('aria-label', de ? 'English' : 'Deutsch');
  theme.setAttribute('aria-label', dark ? (de ? 'Heller Modus' : 'Light mode') : (de ? 'Dunkler Modus' : 'Dark mode'));
  theme.querySelector('svg').innerHTML = dark
    ? '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>'
    : '<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>';
  try {
    localStorage.setItem('mick.lang', root.lang);
    localStorage.setItem('mick.theme.console', dark ? 'dark' : 'light');
  } catch {}
}
try {
  if (localStorage.getItem('mick.lang') === 'de') root.lang = 'de';
  root.classList.toggle('dark',localStorage.getItem('mick.theme.console') !== 'light');
} catch {}
language.onclick = () => {
  root.lang = root.lang === 'de' ? 'en' : 'de';
  applyPreferences();
};
theme.onclick = () => {
  root.classList.toggle('dark');
  applyPreferences(false);
};
applyPreferences();



function renderCalendar() {
  const { counts, start } = activity;
  const de = root.lang === 'de';
  const dayFormat = new Intl.DateTimeFormat(root.lang,{dateStyle:'medium',timeZone:'UTC'});
  const monthFormat = new Intl.DateTimeFormat(root.lang,{month:'short',timeZone:'UTC'});
  const numbers = new Intl.NumberFormat(root.lang);
  const date = i => new Date(Date.parse(start) + i * 86400000);
  const label = i => dayFormat.format(date(i));
  const period = (first,last) => label(first) + ' – ' + label(last);
  const range = document.querySelector('#range');
  const fullPeriod = period(0,counts.length-1);
  const contributions = count => numbers.format(count) + (de ? (count===1?' Beitrag':' Beiträge') : (count===1?' contribution':' contributions'));
  range.textContent = fullPeriod;
  document.querySelector('time').textContent = fullPeriod;
  document.querySelector('#total').textContent = numbers.format(counts.reduce((sum,n)=>sum+n,0));

  const months = document.querySelector('#months');
  const days = document.querySelector('#days');
  const bars = document.querySelector('#bars');
  months.replaceChildren();
  days.replaceChildren();
  bars.replaceChildren();
  const weeks = [];
  counts.forEach((value,i) => {
    const week = Math.floor(i/7);
    weeks[week] = (weeks[week] || 0) + value;
    if (date(i).getUTCDate() === 1 && week < 51) {
      const month = document.createElement('span');
      month.style.gridColumn = (week+1)+' / span 2';
      month.textContent = monthFormat.format(date(i));
      months.append(month);
    }
    const cell = document.createElement('i');
    cell.className = 'l'+(value===0 ? 0 : value<=15 ? 1 : value<=26 ? 2 : value<=45 ? 3 : 4);
    cell.title = label(i)+' · '+contributions(value);
    days.append(cell);
  });
  const peak = Math.max(1,...weeks);
  weeks.forEach((value,index) => {
    const bar = document.createElement('i');
    bar.style.height = (100*value/peak)+'%';
    bar.title = period(index*7, Math.min(index*7+6,counts.length-1))+' · '+contributions(value);
    bars.append(bar);
  });
}

const links = [...document.querySelectorAll('nav a')];
function trackSection() {
  const bottom = scrollY > 0 && scrollY + innerHeight >= root.scrollHeight - 2;
  const position = link => document.querySelector(link.hash).getBoundingClientRect().top;
  let active = links.findLast(link => position(link) <= innerHeight * .28) || links[0];
  if (bottom) {
    active = links.find(link => link.hash === location.hash && position(link) >= 0) || links.at(-1);
  }
  for (const link of links) {
    link.classList.toggle('active', link === active);
    if (link === active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('hashchange', trackSection);
addEventListener('resize', trackSection);
addEventListener('scroll', trackSection, {passive:true});
trackSection();
