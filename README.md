# ДЗ 57.1 — HTTP сервер на Node.js

HTTP сервер реалізований на чистому Node.js без використання сторонніх бібліотек. Сервер обробляє GET/POST запити, повертає HTML-сторінки та виконує базову валідацію вхідних даних.

## Запуск

Для роботи потрібен Node.js 18+.

Запуск сервера:
npm start

або напряму:
node src/server.js

## Маршрути

### GET запити

/ - головна сторінка  
/about - сторінка з інформацією  
/contact - сторінка контактів  

Приклад запиту:
curl http://localhost:3000/about

Для неіснуючих маршрутів сервер повертає статус 404 Not Found з HTML-сторінкою.

### POST запити

/submit

Маршрут для обробки форми у форматі application/x-www-form-urlencoded.

Приклад успішного запиту:
curl -X POST http://localhost:3000/submit -H "Content-Type: application/x-www-form-urlencoded" -d "name=John&email=john@example.com"

При успішній обробці сервер повертає HTML сторінку:
<h1>Form Submitted</h1>
<p>Name: John</p>
<p>Email: john@example.com</p>

Якщо поля name або email порожні, або формат даних некоректний, сервер повертає статус 400 Bad Request.

## Обмеження та обробка помилок

- Максимальний розмір тіла POST-запиту: 1 МБ. При перевищенні ліміту - завершується зʼєднання з сервером.
- Валідація полів name та email.
- Вхідні дані санітизуються перед виведенням для захисту від XSS.
- Сервер обробляє наступні помилки:
  - 404 Not Found - маршрут не існує
  - 400 Bad Request - некоректні дані
  - 413 Payload Too Large - перевищено ліміт тіла запиту
  - 500 Internal Server Error - внутрішня помилка сервера

## Заголовки відповідей

Для всіх відповідей встановлюються наступні заголовки:
- Content-Type: text/html; charset=utf-8
- Content-Length
- X-Content-Type-Options: nosniff