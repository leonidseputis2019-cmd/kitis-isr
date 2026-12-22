/* Шаг 05 · дни, избранное, таймер. Контракт — в README.md. */

var FAV_KEY = 'kitis-de:fav';
var GROUP = 'ИСр24-1';
var currentDay = 0;

/* --- рендер дня (перенесён из шага 4) --- */
function renderDay(dayIndex) {
  var app = document.getElementById('app');
  var day = SCHEDULE.days[dayIndex];
  if (!day || !day.lessons.length) {
    app.innerHTML = '<p class="empty">Пар нет</p>';
    return;
  }
  var cards = day.lessons.map(function (l) {
    var room = l.room === null ? 'Дистант' : 'ауд. ' + l.room;
    return '<div class="lesson-card">' +
      '<span class="lesson-num">' + l.badge + '</span>' +
      '<div><div class="lesson-subject">' + l.subject + '</div>' +
      '<div class="lesson-meta">' + l.start + '–' + l.end + ' · ' + l.teacher + ' · ' + room + '</div></div>' +
      '</div>';
  }).join('');
  app.innerHTML = '<h2 class="day-title">' + day.weekday + '</h2>' + cards;
}

/* --- выбор дня: active переезжает на нажатую кнопку --- */
function selectDay(i) {
  currentDay = i;
  document.querySelectorAll('.day-btn').forEach(function (btn) {
    btn.classList.toggle('active', Number(btn.dataset.day) === i);
  });
  renderDay(i);
  tick();
}

document.querySelectorAll('.day-btn').forEach(function (btn) {
  btn.addEventListener('click', function () { selectDay(Number(btn.dataset.day)); });
});

/* --- избранное: localStorage переживает перезагрузку --- */
function updateFavBtn() {
  var on = localStorage.getItem(FAV_KEY) === GROUP;
  var btn = document.getElementById('fav-btn');
  btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  btn.textContent = on ? '★ В избранном' : '☆ В избранное';
}

document.getElementById('fav-btn').addEventListener('click', function () {
  if (localStorage.getItem(FAV_KEY) === GROUP) localStorage.removeItem(FAV_KEY);
  else localStorage.setItem(FAV_KEY, GROUP);
  updateFavBtn();
});

/* --- время: реальное или демо из ?now=YYYY-MM-DDTHH:MM --- */
function getNow() {
  var param = new URLSearchParams(location.search).get('now');
  return param ? new Date(param) : new Date();
}

// «ЧЧ:ММ» → минуты от полуночи
function toMin(t) {
  var p = t.split(':');
  return Number(p[0]) * 60 + Number(p[1]);
}

/* --- таймер: подсветить текущую пару и показать остаток --- */
function tick() {
  var now = getNow();
  var nowMin = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  var day = SCHEDULE.days[currentDay];
  var timer = document.getElementById('timer');

  document.querySelectorAll('#app .lesson-card').forEach(function (card) {
    card.classList.remove('current');
  });

  var index = -1;
  if (day) {
    day.lessons.forEach(function (l, i) {
      if (toMin(l.start) <= nowMin && nowMin < toMin(l.end)) index = i;
    });
  }

  if (index === -1) { timer.textContent = 'Пар нет'; return; }

  var cards = document.querySelectorAll('#app .lesson-card');
  cards[index].classList.add('current');
  timer.textContent = 'До конца пары: ' + Math.ceil(toMin(day.lessons[index].end) - nowMin) + ' мин';
}

/* --- старт: с ?now открываем день из даты, иначе понедельник --- */
var startIndex = 0;
if (new URLSearchParams(location.search).get('now')) {
  var now = getNow();
  SCHEDULE.days.forEach(function (d, i) {
    var p = d.date.split('-');
    if (Number(p[0]) === now.getFullYear() &&
        Number(p[1]) === now.getMonth() + 1 &&
        Number(p[2]) === now.getDate()) startIndex = i;
  });
}
selectDay(startIndex);
updateFavBtn();
setInterval(tick, 1000);
