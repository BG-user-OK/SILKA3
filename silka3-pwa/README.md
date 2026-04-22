# SIŁKA3

Statyczna aplikacja PWA do wrzucenia np. na GitHub Pages.

## Co jest w środku
- `index.html` – główny ekran aplikacji
- `styles.css` – ciemny interfejs mobilny
- `app.js` – logika ekranów, historii, treningu i localStorage
- `manifest.json` – konfiguracja PWA
- `sw.js` – Service Worker z cache-first i działaniem offline
- `assets/icons/` – ikony 192 i 512 px
- `images/` – tu wrzuć pliki `1.jpg` do `15.jpg`
- `helper-images/` – opcjonalne zdjęcia pomocnicze

## Jak uruchomić
1. Skopiuj cały folder do repozytorium.
2. Wrzuć zdjęcia ćwiczeń do `images/` jako `1.jpg`, `2.jpg`, ..., `15.jpg`.
3. Opublikuj przez GitHub Pages albo inny hosting HTTPS.
4. Otwórz na Androidzie w Chrome i wybierz „Dodaj do ekranu głównego”.

## Założenie użyte przy historii
Plik z historią nie zawierał lat, więc zostały odtworzone automatycznie po skokach miesięcy:
- `2026`: od 19-kwi do 4-lut
- `2025`: od 23-paź do 6-sty
- `2024`: od 28-gru do 19-lis

## Dane lokalne
Aplikacja zapisuje wszystko w `localStorage`, więc:
- historia,
- edycje ćwiczeń,
- aktywny trening

zostają na urządzeniu po odświeżeniu.
