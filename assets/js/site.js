'use strict';
/* КАНТ · everything on the page except the booking calendar: hero, menu, hours, price board, barbers. */
{
  const $ = (s) => document.querySelector(s);
  const cfg = KANT_CONFIG;
  const DAYS = ['', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];
  const ON_DAY = ['', 'в понеделник', 'във вторник', 'в сряда', 'в четвъртък', 'в петък', 'в събота', 'в неделя'];
  const offsetFn = KantCore.intlOffset(cfg.tz);

  KantHero.init($('#top'), {
    desktop: { pattern: 'assets/frames/d/f{n}.webp', count: 192, focusX: 0.62 },
    mobile: { pattern: 'assets/frames/m/f{n}.webp', count: 96, focusX: 0.5 },
  });

  // One small scroll plays the video to its next point
  KantHeroSteps.init($('#top'), { points: 3, duration: 1500 });

  // Phone menu
  const menu = $('#menu');
  const links = $('#links');
  const toggleMenu = (show) => {
    menu.setAttribute('aria-expanded', String(show));
    links.classList.toggle('open', show);
    menu.textContent = show ? 'Затвори' : 'Меню';
  };
  const menuOpen = () => menu.getAttribute('aria-expanded') === 'true';
  menu.onclick = () => toggleMenu(!menuOpen());
  document.addEventListener('click', (e) => { if (menuOpen() && !menu.contains(e.target)) toggleMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuOpen()) { toggleMenu(false); menu.focus(); } });

  // Opening hours, today marked, and whether the shop is open right now (Sofia time)
  const today = KantCore.isoWeekday(KantCore.utcToLocal(Date.now(), offsetFn).date);
  $('#hours').innerHTML = DAYS.slice(1).map((day, i) => {
    const hours = cfg.hours[i + 1];
    const isToday = i + 1 === today;
    return `<div class="row${isToday ? ' today' : ''}"><dt>${day}${isToday ? ' · днес' : ''}</dt><dd>${hours ? hours.join(' – ') : 'Почивен ден'}</dd></div>`;
  }).join('');
  function showOpen() {
    const s = KantCore.openState(cfg, offsetFn, Date.now());
    const el = $('#open');
    el.hidden = !s;
    if (!s) return;
    el.classList.toggle('is-open', s.open);
    el.textContent = s.open
      ? `Отворено до ${s.until}`
      : `Затворено. Отваряме ${['днес', 'утре'][s.inDays] || ON_DAY[KantCore.isoWeekday(s.date)]} в ${s.time}`;
  }
  showOpen();
  setInterval(showOpen, 60000);

  // Price board and barbers: every row opens the calendar with that choice already made
  $('#board').innerHTML = cfg.services.map((s) =>
    `<a href="#booking" data-book-service="${s.id}"><span class="what"><b>${s.name}</b><span>${s.minutes} мин</span></span>` +
    `<span class="price">${s.price} €</span><span class="go">Запази <i class="arr"></i></span></a>`).join('');
  const ABOUT = {
    ivo: 'Прелива от кожа нагоре, докато границата изчезне.',
    martin: 'Гореща кърпа, бръснач и брада с ясна линия.',
    desi: 'Пази дължината, маха тежестта. Има търпение и за децата.',
  };
  $('#people').innerHTML = cfg.barbers.map((b) =>
    `<a href="#booking" data-book-barber="${b.id}" aria-haspopup="dialog"><figure><img loading="lazy" src="assets/img/barber-${b.id}.webp" width="800" height="898" alt="${b.name}, ${b.role}"></figure>` +
    `<h3>${b.name}</h3><p class="role">${b.role}</p><p class="about">${ABOUT[b.id] || ''}</p>` +
    `<p class="days">${DAYS[b.days[0]]} – ${DAYS[b.days.at(-1)]}</p><span class="go">Запази при ${b.name} <i class="arr"></i></span></a>`).join('');

  // Haircuts: opening a name shows its photo
  const looks = document.querySelectorAll('#look img');
  document.querySelectorAll('.words details').forEach((d, i) => d.addEventListener('toggle', () => {
    if (d.open) looks.forEach((img, n) => { img.classList.toggle('on', n === i); if (n === i) img.loading = 'eager'; });
  }));

  // Critique: a point on the photo shows its note
  const points = [...document.querySelectorAll('.crit-pic button')];
  const notes = [...document.querySelectorAll('#crit-notes li')];
  points.forEach((b, i) => b.addEventListener('click', () => {
    points.forEach((x, n) => x.setAttribute('aria-pressed', String(n === i)));
    notes.forEach((x, n) => x.classList.toggle('on', n === i));
  }));

  // Header: see-through over the video, solid on the page. Phone bar: between the hero and the calendar.
  const header = $('header');
  const hero = $('#top');
  const booking = $('#booking');
  const dock = $('.dock');
  function onScroll() {
    const heroEnd = hero.getBoundingClientRect().bottom;
    header.classList.toggle('solid', heroEnd <= header.offsetHeight);
    dock.classList.toggle('visible', heroEnd < 0 && booking.getBoundingClientRect().top > innerHeight * 0.7);
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  onScroll();

  // The header slides away while you scroll down and comes back when you scroll up (as on elunex);
  // it stays while its menu is open or something in it has the keyboard focus
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - lastY) < 6) return;
    const busy = document.body.classList.contains('menu-open') || header.querySelector('.open, [aria-expanded="true"]') || header.querySelector(':focus-visible');
    header.classList.toggle('away', y > lastY && y > 160 && !busy);
    lastY = y;
  }, { passive: true });
  header.addEventListener('focusin', () => header.classList.remove('away'));

  // The menu marks the section on screen
  const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    const a = links.querySelector(`a[href="#${e.target.id}"]`);
    if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  }), { rootMargin: '-45% 0px -54%' });
  links.querySelectorAll('a').forEach((a) => spy.observe($(a.getAttribute('href'))));

  KantBooking.mount();
}
