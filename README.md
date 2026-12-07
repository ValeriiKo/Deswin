# Deswin Healthcare Website

Статический одностраничный сайт, экспортированный из Figma Make и подготовленный для production-сборки на Vite + React + TypeScript.

## Требования

- Node.js 22.12+ (для локальной разработки и сборки)
- npm 10+
- Для Docker-развёртывания — Docker Engine и Docker Compose plugin (если используется compose)

## Локальный запуск

```bash
npm install
cp .env.example .env.local
npm run dev
```

Откройте http://localhost:5173.

## Production-сборка

```bash
npm install
npm run build
```

Результат сборки находится в `dist/`. Это статические файлы — Node.js на целевом сервере не нужен. Содержимое `dist/` можно разместить в корне сайта Nginx/Apache/CDN.

В репозитории есть `nginx.conf` с SPA fallback, gzip и cache headers.

## Docker

```bash
docker build -t deswin-site .
docker run --rm -p 8080:80 deswin-site
```

Сайт будет доступен на http://localhost:8080.

## Форма обратной связи

Форма отправляет JSON POST на `VITE_CONTACT_FORM_ENDPOINT`. Задайте переменную при сборке, например:

```bash
VITE_CONTACT_FORM_ENDPOINT=https://api.example.ru/contact npm run build
```

API должен принимать `POST` с `Content-Type: application/json`, обрабатывать согласие на обработку персональных данных и возвращать успешный HTTP-статус. В этом комплекте API находится в папке `../api/Deswin.ContactApi`. Форма также отправляет honeypot-поле `website`; не удаляйте его на backend. Секреты SMTP нельзя помещать в `VITE_*` переменные: они встраиваются в публичный клиентский код.

Если endpoint не задан, сайт не имитирует отправку заявки, а показывает пользователю сообщение о том, что форма ещё не подключена.

## Проверки перед публикацией

1. Указать production URL API обратной связи и проверить реальную доставку заявок.
2. Сверить телефон, email, наименование ИП и реквизиты в футере.
3. Заменить шаблонные тексты политики конфиденциальности и согласия на юридически согласованные документы. Текущий текст в макете прямо помечен как шаблон.
4. Решить, нужно ли оставлять демонстрационные карточки проектов: в макете указано, что это концепции, а не реальные клиентские кейсы.
5. Указать домен и при необходимости добавить canonical URL, sitemap.xml и production Open Graph image.
6. Проверить сайт на целевых мобильных устройствах и после подключения API.

## Стек

React 19, TypeScript, Vite 8, Tailwind CSS 4, Nginx.
