/* Шаг 06 · регистрация и вход. Контракт и правила — в README.md.
 * Учебный прототип: «база» в localStorage, пароль открыто (на шаге 9 — password_hash). */

var USERS_KEY = 'kitis-de:users';
var SESSION_KEY = 'kitis-de:session';

/* --- готовые помощники --- */
function showError(name, msg) {
  var el = document.querySelector('[data-error-for="' + name + '"]');
  if (el) el.textContent = msg;
}
function clearErrors(form) {
  form.querySelectorAll('[data-error-for]').forEach(function (el) { el.textContent = ''; });
}
function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch (e) { return []; }
}
function saveUsers(list) {
  localStorage.setItem(USERS_KEY, JSON.stringify(list));
}

/* --- правила (регулярки из README) --- */
var FIO_RE   = /^[А-ЯЁа-яё-]+ [А-ЯЁа-яё-]+( [А-ЯЁа-яё-]+)?$/;
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var PASS_RE  = /^(?=.*[A-Za-zА-Яа-яЁё])(?=.*\d).{8,}$/;
var PHONE_RE = /^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/;

/* --- маска телефона: цифры → +7(XXX)-XXX-XX-XX --- */
document.getElementById('phone').addEventListener('input', function () {
  var d = this.value.replace(/\D/g, '');      // оставить только цифры
  if (d[0] === '7' || d[0] === '8') d = d.slice(1); // ведущие 7/8 отбросить
  d = d.slice(0, 10);
  var out = '+7';
  if (d.length > 0) out += '(' + d.slice(0, 3);
  if (d.length >= 3) out += ')';
  if (d.length > 3) out += '-' + d.slice(3, 6);
  if (d.length > 6) out += '-' + d.slice(6, 8);
  if (d.length > 8) out += '-' + d.slice(8, 10);
  this.value = out;
});

/* --- регистрация --- */
document.getElementById('reg-form').addEventListener('submit', function (e) {
  e.preventDefault(); // не перезагружать страницу
  clearErrors(this);
  document.getElementById('reg-success').textContent = '';

  var fio = document.getElementById('fio').value.trim();
  var phone = document.getElementById('phone').value;
  var email = document.getElementById('email').value.trim();
  var password = document.getElementById('password').value;
  var password2 = document.getElementById('password2').value;

  var ok = true;
  if (!FIO_RE.test(fio)) { showError('fio', 'ФИО: 2–3 слова кириллицей, например Иванов Иван Иванович'); ok = false; }
  if (!PHONE_RE.test(phone)) { showError('phone', 'Введи телефон полностью: +7(XXX)-XXX-XX-XX'); ok = false; }
  if (!EMAIL_RE.test(email)) { showError('email', 'E-mail вида name@example.com'); ok = false; }
  if (!PASS_RE.test(password)) { showError('password', 'Пароль: минимум 8 символов, обязательно буквы и цифры'); ok = false; }
  if (password2 !== password) { showError('password2', 'Пароли не совпадают'); ok = false; }

  var users = getUsers();
  if (ok && users.some(function (u) { return u.email === email; })) {
    showError('email', 'Этот e-mail уже зарегистрирован');
    ok = false;
  }
  if (!ok) return;

  users.push({ fio: fio, phone: phone, email: email, password: password });
  saveUsers(users);
  document.getElementById('reg-success').textContent = 'Готово! Теперь войди.';
  this.reset();
});

/* --- вход --- */
document.getElementById('login-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var errEl = document.getElementById('login-error');
  errEl.textContent = '';
  errEl.className = 'field-error';

  var email = document.getElementById('login-email').value.trim();
  var password = document.getElementById('login-password').value;
  var user = getUsers().find(function (u) { return u.email === email; });

  // Ошибка одинаковая: не подсказываем, существует ли e-mail
  if (!user || user.password !== password) {
    errEl.textContent = 'Неверный e-mail или пароль';
    return;
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email: email }));
  errEl.className = 'success';
  errEl.textContent = 'Вход выполнен: ' + user.fio;
});
