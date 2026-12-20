# Rabiya Custom: сайт-портфолио на React

Сайт для кастомной одежды, кукол OOAK, 3D-фигурок и других работ.
Стек: React 18, Vite, чистый CSS.

## Запуск
```bash
npm install
npm run dev      # режим разработки
npm run build    # сборка в папку dist
npm run preview  # просмотр сборки
```

## Как менять контент
Все тексты и работы лежат в `src/data.js`.
1. Положи фото в `public/images/`.
2. В `WORKS` укажи `image: 'images/имя-файла.jpg'` для нужной работы.
3. Замени названия и описания на свои.
4. Контакты (Telegram, почта) меняются в `SITE`.

## Структура
- `src/App.jsx`: сборка страницы
- `src/components/`: Header, Hero, Works (фильтр и карточки), Modal, Services, Contact, Footer
- `src/data.js`: данные
- `src/styles.css`: стили и цвета (переменные в `:root`)

## Публикация
Самый простой способ: залить на GitHub и подключить репозиторий к Vercel или Netlify (команда сборки `npm run build`, папка `dist`).
