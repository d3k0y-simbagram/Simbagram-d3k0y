# Simbagram — приложения и сайт загрузки

Разработчик: d3k0y$uka. Веб-версия: https://simbagram.de2.netrun.io

- `site/` — сайт с кнопками «Попробовать web», «Скачать на Android», «Скачать на Windows»
- `desktop/` — приложение для Windows (Electron) и установщик (NSIS)
- `android/` — приложение для Android (Capacitor)
- `.github/workflows/build.yml` — автосборка Simbagram-Setup.exe и Simbagram.apk
- `pwa-patch/` — PNG-иконки и manifest для основного сайта

## Сайт
Загрузите папку `site/` на хостинг. В `site/config.js` замените ссылки на скачивание.

## Сборка .exe и .apk (GitHub Actions)
1. Создайте репозиторий на github.com и загрузите туда всё содержимое (включая `.github`).
2. Actions -> Build Simbagram apps -> Run workflow, или `git tag v1.0.0 && git push origin v1.0.0` (файлы появятся в Releases).
3. В `site/config.js` замените ЛОГИН/РЕПО.

Windows вручную: `cd desktop && npm install && npm run dist` -> `desktop/dist/Simbagram-Setup.exe`.
