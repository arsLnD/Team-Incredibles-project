# Team-Incredibles-project

Репозиторий бригады № 1 группы 644, команда **Incredibles**.

Дисциплина «Введение в профессиональную деятельность», кафедра вычислительной и прикладной математики, РГРТУ имени В. Ф. Уткина.

## Проект Incredible

[**Открыть приложение**](https://arslnd.github.io/Team-Incredibles-project/) · [Презентация в PDF](practical-works/practical-work-08/assets/Incredible.pdf) · [PowerPoint](practical-works/practical-work-08/assets/Incredible.pptx) · [Сценарий защиты](practical-works/practical-work-08/src/defense.md)

Incredible помогает планировать личный и семейный бюджет. В девяти экранах можно записать доход или расход, исправить сумму, сравнить траты с лимитом и рассчитать взнос на покупку. На главной видны остаток на месяц и доступная сумма на день с учётом ближайших платежей.

**Пример для проверки.** При первом запуске открывается учебный журнал с остатком 7 590 ₽. Нажмите «Обед» и сохраните покупку на 350 ₽. Остаток уменьшится до 7 240 ₽. В разделе «Операции» верхнюю запись можно исправить или удалить.

Приложение хранит данные в этом браузере. В семейном режиме участники работают по очереди на одном устройстве. Для показа используйте вымышленные суммы. [Инструкция по локальному запуску и тестам](practical-works/practical-work-07/src/README.md).

## Состав

| Участник | Роль |
|---|---|
| Гужва Дарья | Аналитик |
| Алымова Виктория | UX/UI-дизайнер |
| Алоян Натали | Тестировщик |
| Акилина Анастасия | Разработчик |
| Евстигнеев Арсений | Менеджер проекта |

[Командный контракт](docs/team-contract.md) · [Роли и ответственность](docs/roles-and-responsibilities.md) · [Матрица RACI](docs/raci-matrix.md)

## Самостоятельные работы

| Отчёт | Материалы |
|---|---|
| [СР1. Профессиональные роли и команда](practical-works/practical-work-01/report.md) | [Документы команды](docs/) |
| [СР2. Организация репозитория](practical-works/practical-work-02/report.md) | [История работы с GitHub](practical-works/practical-work-02/assets/) |
| [СР3. Целевая аудитория](practical-works/practical-work-03/report.md) | [Сегменты и портреты](practical-works/practical-work-03/assets/) |
| [СР4. Функциональные требования](practical-works/practical-work-04/report.md) | [Доска идей](practical-works/practical-work-04/assets/ideas-board.png) |
| [СР5. Разработка интерфейса](practical-works/practical-work-05/report.md) | [Эскизы](practical-works/practical-work-05/assets/) · [Индивидуальные отчёты](practical-works/practical-work-05/reports/) |
| [СР6. Разработка прототипа](practical-works/practical-work-06/report.md) | [Google Sites](https://sites.google.com/view/incredible-sr6-644) · [Скриншоты](practical-works/practical-work-06/assets/) · [Индивидуальные отчёты](practical-works/practical-work-06/reports/) |
| [СР7. Проверка и доработка](practical-works/practical-work-07/report.md) | [Прототип](https://arslnd.github.io/Team-Incredibles-project/) · [До и после](practical-works/practical-work-07/assets/) · [Индивидуальные отчёты](practical-works/practical-work-07/reports/) |
| [СР8. Подготовка и защита решения](practical-works/practical-work-08/report.md) | [Презентация и структура](practical-works/practical-work-08/assets/) · [Индивидуальные отчёты](practical-works/practical-work-08/reports/) |

В СР7 отдельно приведены модельные реплики по персонажам СР3 и результаты технических проверок. Для проверки удобства с людьми подготовлен [сценарий показа](practical-works/practical-work-07/src/feedback.md).

## Структура

```text
Team-Incredibles-project/
├── README.md
├── .github/workflows/pages.yml
├── docs/
│   ├── team-contract.md
│   ├── roles-and-responsibilities.md
│   └── raci-matrix.md
├── practical-works/
│   ├── practical-work-01/ … practical-work-06/
│   ├── practical-work-07/
│   │   ├── report.md
│   │   ├── assets/
│   │   ├── reports/
│   │   └── src/
│   └── practical-work-08/
│       ├── report.md
│       ├── assets/
│       ├── reports/
│       └── src/
├── scripts/
│   ├── check-structure.py
│   ├── check-structure.sh
│   └── check-structure.bat
└── .gitignore
```

В каждом каталоге основной отчёт называется `report.md`. Иллюстрации и презентация хранятся в `assets/`, исходные материалы — в `src/`. С СР5 у каждого участника есть индивидуальный отчёт в `reports/`.

Для проверки структуры выполните в корне репозитория команду

```bash
python scripts/check-structure.py
```
