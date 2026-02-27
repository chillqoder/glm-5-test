# MVPBot Landing Page

Статический лендинг для AI-платформы запуска стартапов.

## Запуск

Откройте `index.html` в браузере двойным кликом или запустите локальный сервер:

```bash
# Python 3
python -m http.server 8000

# Node.js (с установкой)
npx serve
```

Затем откройте http://localhost:8000

## Структура проекта

```
/mvpbot-landing
  index.html              # Главная страница
  /css
    styles.css            # Стили
  /js
    main.js               # Инициализация
    animations.js         # Анимации при скролле
    forms.js              # Обработка форм
    utils.js              # Утилиты (расчёт токенов)
  /assets
    /images               # Изображения
    /illustrations        # Иллюстрации
    /lottie               # Lottie-анимации
    /fonts                # Шрифты
  README.md
```

## Настройка формы

В файле `js/forms.js` замените `FORM_ENDPOINT` на ваш endpoint:

```javascript
const FORM_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';
```

Варианты:
- **Formspree**: https://formspree.io
- **Netlify Forms**: добавьте `netlify` атрибут к форме
- **Свой backend**: укажите URL вашего API

## Lottie-анимации

Для замены плейсхолдера в Hero-секции:

1. Поместите JSON-файл анимации в `/assets/lottie/`
2. Подключите lottie-web в `index.html`:
   ```html
   <script src="https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js"></script>
   ```
3. Инициализируйте в `main.js`:
   ```javascript
   lottie.loadAnimation({
     container: document.getElementById('hero-animation'),
     renderer: 'svg',
     loop: true,
     autoplay: true,
     path: 'assets/lottie/animation.json'
   });
   ```

## Кастомизация цветов

Измените CSS-переменные в `css/styles.css`:

```css
:root {
  --bg: #0f1720;
  --green-700: #0f8b5f;
  --green-500: #2dd4bf;
  /* ... */
}
```

## Доступность

- Семантическая HTML-разметка
- ARIA-атрибуты для интерактивных элементов
- Поддержка клавиатурной навигации
- Уважение `prefers-reduced-motion`
- Фокус-ловушка в модальном окне

## Браузеры

- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+