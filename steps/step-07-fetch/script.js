/* Шаг 07 · fetch + состояния. Контракт — в README.md. */

var DATA_URL = '../../data/schedule.json';
var lastUrl = DATA_URL;
var statusEl = document.getElementById('status');
var retryEl = document.getElementById('retry');
var appEl = document.getElementById('app');

/* --- рендер дня (из шага 4, но принимает объект дня из JSON) --- */
function renderDay(day) {
  if (!day || !day.lessons.length) {
    appEl.innerHTML = '<p class="empty">Пар нет</p>';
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
  appEl.innerHTML = '<h2 class="day-title">' + day.weekday + '</h2>' + cards;
}

/* --- загрузка: три состояния — грузится / ошибка / пусто --- */
async function loadSchedule(url) {
  lastUrl = url;
  statusEl.textContent = 'Загрузка…';
  retryEl.hidden = true;
  appEl.innerHTML = '';
  try {
    var response = await fetch(url);
    if (!response.ok) throw new Error('HTTP ' + response.status); // 404 сам в catch не попадёт!
    var data = await response.json();

    var hasLessons = data.days && data.days.some(function (d) {
      return d.lessons && d.lessons.length > 0;
    });
    if (!hasLessons) {
      statusEl.textContent = 'Пар нет';
      return;
    }

    renderDay(data.days[0]); // понедельник
    statusEl.textContent = 'Готово';
  } catch (e) {
    statusEl.textContent = 'Не удалось загрузить расписание';
    retryEl.hidden = false;
  }
}

/* Повтор — последний адрес */
retryEl.addEventListener('click', function () { loadSchedule(lastUrl); });

/* Автозагрузка при открытии */
loadSchedule(DATA_URL);
