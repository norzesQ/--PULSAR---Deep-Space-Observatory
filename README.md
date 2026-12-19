# PULSAR — Deep Space Observatory

Статический интерактивный сайт обсерватории глубокого космоса на React, Vite, Tailwind CSS и Framer Motion. Изучайте пульсары, исследуйте каталог объектов и задавайте вопросы астрофизическому ИИ.

## Локальный запуск

```bash
npm install
npm run dev
```

Для production-сборки выполните `npm run build`. Результат появится в `dist/`.

## Публикация на GitHub Pages

1. В настройках репозитория откройте **Settings → Pages** и выберите источник **GitHub Actions**.
2. Добавьте в **Settings → Secrets and variables → Actions → Variables** переменную `VITE_AI_PROXY_URL` со значением `https://<ваш-проект>.vercel.app/api/chat`. Это публичный адрес API, секретом он не является.
3. Отправьте изменения в `main` или `master` либо запустите workflow публикации вручную на вкладке **Actions**.

Workflow собирает сайт и публикует `dist/`. Если `VITE_AI_PROXY_URL` не задан или API недоступен, чат автоматически показывает локальные ответы из `src/chat/demoAnswers.js`.

## Подключение OpenRouter на Vercel

1. Импортируйте этот репозиторий в Vercel и разверните проект. Vercel обнаружит функцию `api/chat.js` по адресу `/api/chat`.
2. В **Project Settings → Environment Variables** добавьте `OPENROUTER_API_KEY` со своим ключом OpenRouter и `ALLOWED_ORIGIN` с точным origin сайта, например `https://<ваш-пользователь>.github.io` или origin собственного домена. Для GitHub Pages укажите только origin, без пути репозитория и завершающего слеша.
3. Выберите нужные среды развертывания и выполните повторный deploy после изменения переменных.
4. Укажите адрес функции в переменной GitHub Actions `VITE_AI_PROXY_URL`, описанной выше, и повторно опубликуйте Pages.

`OPENROUTER_API_KEY` читается только серверной функцией из `process.env`. Не задавайте его как `VITE_*` и не помещайте в код или репозиторий. Функция принимает `POST` с JSON `{ "message": "..." }`, отвечает JSON `{ "answer": "..." }`, проверяет origin, обрабатывает preflight `OPTIONS`, отклоняет пустые сообщения и текст длиннее 2 000 символов. Запрос к модели ограничен таймаутом в 20 секунд.

Для локальной конфигурации скопируйте `.env.example` в `.env.local`. Адрес `VITE_AI_PROXY_URL` используется только Vite при сборке клиента. Серверные `OPENROUTER_API_KEY` и `ALLOWED_ORIGIN` задавайте в среде Vercel. При обычном `npm run dev` без API чат продолжает работать с демо-ответами.
