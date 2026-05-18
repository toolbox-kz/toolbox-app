# ToolBox Frontend

Мобильный клиент на Expo и React Native.

## Требования

- Node.js 20+
- npm
- Expo Go, iOS Simulator, Android Emulator или браузер

## Установка

```bash
cd /Users/mac/Desktop/ToolBox/toolbox-frontend
npm install
```

## Настройка API

Фронтенд использует `EXPO_PUBLIC_API_BASE_URL`.

Пример `.env`:

```env
EXPO_PUBLIC_API_BASE_URL=http://192.168.1.10:3000
```

Автонастройка адреса:

- `npm run setup:api` — подставляет локальный IP для телефона в одной сети
- `npm run setup:localhost` — подставляет `localhost` для web и симуляторов

Если `EXPO_PUBLIC_API_BASE_URL` уже задан в `.env`, стартовые скрипты не перезаписывают его.

После изменения `.env` полностью перезапустите Expo.

## Запуск

Сначала запустите backend, затем фронтенд:

```bash
cd /Users/mac/Desktop/ToolBox/toolbox-frontend
npm start
```

Другие варианты запуска:

```bash
npm run android
npm run ios
npm run web
```

## Проверка

```bash
npm run typecheck
```

## Авторизация

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
- код подтверждения для демо: `1234`
