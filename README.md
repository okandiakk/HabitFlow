<h1 align="center">🌱 HabitFlow — сучасний веб-додаток для відстеження звичок</h1>

<p align="center">
  <em>Функціональний та зручний застосунок для формування корисних звичок, аналізу прогресу та підвищення особистої продуктивності.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HabitFlow-Habit%20Tracker-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite" />
</p>

---

## Опис проєкту

**HabitFlow** — це сучасний веб-додаток для створення, керування та аналізу особистих звичок. Застосунок дозволяє користувачам формувати нові звички, відстежувати їх виконання, аналізувати прогрес та візуалізувати результати у зручному інтерфейсі. Проєкт реалізований як односторінковий веб-застосунок (SPA) з використанням сучасних frontend-технологій.

---

## Скріншоти

### Автентифікація
![Authentication](public/assets/screenshots/signin.png)

### Головна сторінка
![Home](public/assets/screenshots/Dashboard.png)

### Історія виконання
![History](public/assets/screenshots/History.png)

### Аналітика
![Analytics](public/assets/screenshots/Analytics.png)

### Профіль користувача
![Profile](public/assets/screenshots/profile.png)

---

## Використані технології

| Категорія | Технології |
|-----------|-------------|
| **Frontend** | React, TypeScript, Vite |
| **UI / Design** | Tailwind CSS, shadcn/ui, Radix UI, Lucide Icons |
| **Маршрутизація** | React Router |
| **Стан і логіка** | React Hooks, Context API |
| **Аналітика** | Recharts |
| **Автентифікація** | Firebase Authentication |
| **Зберігання даних** | Local Storage |
| **Повідомлення** | Sonner (toast) |
| **Дата і час** | dayjs |

---

## Структура проєкту

```
src/
├── _auth/              # Логіка автентифікації
├── _root/              # Основні сторінки додатку
├── components/         # Повторно використовувані компоненти
│   ├── shared/
│   └── ui/
├── hooks/              # Користувацькі React-хуки
├── lib/                # Firebase та допоміжні утиліти
├── services/           # Логіка збереження та обробки даних
├── styles/             # Глобальні стилі та анімації
├── theme/              # Тема та керування виглядом
├── types/              # Типи TypeScript
├── App.tsx
└── main.tsx
```

---

## Основний функціонал

| Функція | Опис |
|---------|------|
| **Автентифікація** | Реєстрація та вхід користувача через Firebase Authentication |
| **Керування звичками** | Створення, редагування та видалення звичок |
| **Налаштування** | Категорії, кольори, пріоритети, нагадування |
| **Історія** | Перегляд виконання звичок за датами |
| **Аналітика** | Графіки, статистика та прогрес |
| **Профіль** | Редагування особистої інформації користувача |

---

## Дизайн та UX

- Підтримка світлої та темної теми
- Адаптивний дизайн для різних пристроїв
- Доступний інтерфейс (Radix UI)
- Плавні анімації та переходи

---

## Безпека

- Firebase Authentication для автентифікації користувачів
- Захищені маршрути
- Персональні дані користувача ізольовані
- Дані звичок зберігаються локально у браузері

---

## Запуск проєкту локально

```bash
git clone https://github.com/okandiakk/HabitFlow.git
cd HabitFlow
npm install
npm run dev
```

---

## Авторка

**Ольга Кандяк**

📧 Email: olyk9836@gmail.com  
🌐 GitHub: https://github.com/okandiakk

---

## Подяка

Дякую за перегляд проєкту! Якщо вам сподобався HabitFlow — поставте зірочку репозиторію ⭐
