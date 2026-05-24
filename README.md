# ToolBox Frontend

Мобильный клиент ToolBox на Expo и React Native. Приложение подключается к основному backend `tool-box`, хранит JWT-сессию локально и дает пользователю доступ к каталогу, арендам и профилю.

## Стек

- Expo 54
- React 19
- React Native 0.81
- TypeScript
- React Navigation
- Axios
- AsyncStorage

## Возможности

- табы: `Каталог`, `Аренды`, `Профиль`;
- авторизация, регистрация и восстановление пароля по номеру телефона;
- экран подтверждения SMS-кода;
- хранение токена в `AsyncStorage`;
- автоматический выход при ответе API `401`;
- редирект обратно в нужный таб после входа или регистрации.

Сейчас код подтверждения демо-режима зафиксирован в приложении:

```text
1234
```

## Требования

- Node.js 20+
- npm
- Expo Go, iOS Simulator, Android Emulator или браузер
- запущенный backend из `../tool-box`

Backend по умолчанию запускается на порту `3000`.

## Установка

```bash
cd /Users/mac/Desktop/ToolBox/toolbox-frontend
npm install
```

## Настройка API

Фронтенд читает адрес API из `.env`.

Основная переменная:

```env
EXPO_PUBLIC_API_BASE_URL=http://localhost:3000
```

Также поддерживается старое имя:

```env
EXPO_PUBLIC_API_URL=http://localhost:3000
```

Если приложение запускается на телефоне через Expo Go, `localhost` указывает на сам телефон, а не на компьютер. В этом случае нужен локальный IP компьютера:

```env
EXPO_PUBLIC_API_BASE_URL=http://192.168.1.10:3000
```

Автоматическая настройка `.env`:

```bash
npm run setup:api
```

Команда определяет локальный IP компьютера и записывает:

```env
EXPO_PUBLIC_API_BASE_URL=http://<local-ip>:3000
```

Для web, iOS Simulator и большинства локальных сценариев можно использовать:

```bash
npm run setup:localhost
```

Если в `.env` уже задан `EXPO_PUBLIC_API_BASE_URL`, стартовые команды не перезаписывают его. Чтобы принудительно обновить адрес, запусти скрипт напрямую:

```bash
node ./scripts/setup-api-url.mjs lan 3000 --force
node ./scripts/setup-api-url.mjs localhost 3000 --force
```

После изменения `.env` полностью перезапусти Expo.

## Запуск

Сначала запусти backend:

```bash
cd /Users/mac/Desktop/ToolBox/tool-box
npm run dev
```

Затем запусти frontend:

```bash
cd /Users/mac/Desktop/ToolBox/toolbox-frontend
npm start
```

Другие варианты:

```bash
npm run android
npm run ios
npm run web
```

## Проверка

```bash
npm run typecheck
```

Команда запускает TypeScript без сборки и проверяет типы проекта.

## Команды

```bash
npm run setup:api
```

Создает `.env` с IP компьютера в локальной сети. Если API URL уже задан, оставляет его без изменений.

```bash
npm run setup:localhost
```

Создает `.env` с `http://localhost:3000`. Если API URL уже задан, оставляет его без изменений.

```bash
npm start
```

Настраивает API URL, затем запускает Expo.

```bash
npm run android
```

Запускает приложение на Android. Если в `.env` указан `localhost`, код автоматически заменит его на `10.0.2.2` для Android Emulator.

```bash
npm run ios
```

Запускает приложение на iOS Simulator.

```bash
npm run web
```

Запускает web-версию через Expo.

## Авторизация

Основной сценарий:

1. Пользователь вводит телефон и пароль.
2. Приложение открывает экран подтверждения кода.
3. Для демо используется код `1234`.
4. После подтверждения приложение вызывает API.
5. Полученный JWT сохраняется в `AsyncStorage`.
6. При следующих запросах токен отправляется в заголовке `Authorization: Bearer <token>`.

Используемые endpoint'ы:

```http
POST /auth/register
POST /auth/login
POST /auth/reset-password
GET /auth/me
```

Ожидаемый ответ для входа, регистрации и восстановления пароля:

```json
{
  "token": "jwt-token",
  "user": {
    "id": 1,
    "phone": "77000000000"
  }
}
```

`GET /auth/me` может вернуть пользователя напрямую:

```json
{
  "id": 1,
  "phone": "77000000000"
}
```

или внутри поля `user`/`data`. Клиент нормализует эти варианты.

## Структура

```text
App.tsx                              Корень приложения и провайдеры
app.json                             Конфигурация Expo
scripts/setup-api-url.mjs            Автонастройка EXPO_PUBLIC_API_BASE_URL
src/components                       Общие UI-компоненты
src/constants                        Цвета и константы
src/context/AuthContext.tsx          Состояние авторизации
src/navigation                       Stack и bottom tabs
src/screens/auth                     Экраны входа, регистрации, кода и сброса пароля
src/screens/tabs                     Основные табы приложения
src/screens/shared                   Общие экранные контейнеры
src/services/api.ts                  Axios instance и interceptors
src/services/auth.service.ts         Запросы авторизации
src/storage/tokenStorage.ts          Работа с JWT в AsyncStorage
src/utils                            Утилиты ошибок и телефона
```

## Частые проблемы

### Приложение на телефоне не видит backend

Проверь, что телефон и компьютер в одной сети, backend запущен с `HOST=0.0.0.0`, а в `.env` указан IP компьютера:

```env
EXPO_PUBLIC_API_BASE_URL=http://192.168.1.10:3000
```

### После изменения `.env` адрес API не поменялся

Полностью останови Expo и запусти приложение заново:

```bash
npm start
```

### Android Emulator не подключается к `localhost`

Для Android Emulator используется адрес `10.0.2.2`. Если в `.env` стоит `http://localhost:3000`, приложение заменит его автоматически при запуске на Android.
