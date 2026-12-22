# Отчёт по шагу 04 — Шепутис Леонид, ИСр24-1

- **Ссылка на Pages:** https://leonidseputis2019-cmd.github.io/kitis-isr/steps/step-04-js-data/
- **Ссылка на папку шага:** https://github.com/leonidseputis2019-cmd/kitis-isr/tree/main/steps/step-04-js-data
- **Автопроверка:** 10 / 10 (прогнал check.html, число честное)

## Что сделано

- [x] Глобальная renderDay(dayIndex), обычный script src (не module)
- [x] Заголовок дня (weekday) + карточки .lesson-card, в .lesson-num — badge («К» и «1»…«6»)
- [x] room === null → «Дистант»; пустой день → «Пар нет»
- [x] При открытии — понедельник: renderDay(0)
- [x] Данные не вшиты в код: один шаблон на все 7 дней, без document.write
- [x] Бонус: карточки раскрашены данными — style="--subject-color: l.color", полоска и номер берут var(--subject-color)

## ИИ (обязательно, честно)

- **Что спрашивал:** попросил готовое решение и объяснение map/join.
- **Что взял:** script.js и style.css, перечитал и разобрал.
- **Что понял:** map проходит по массиву lessons и превращает каждую пару в строку-карточку, join('') склеивает массив строк в один HTML, innerHTML вставляет его в #app. Меняю schedule.js — страница меняется, код не трогаю.

## Затыки и вопросы

Нет.

## Готов к защите

Да.