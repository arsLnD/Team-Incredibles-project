# Team-Incredibles-project

Репозиторий бригады № 1 группы 644, команда **Incredibles**.

Дисциплина «Введение в профессиональную деятельность», кафедра вычислительной и прикладной математики, РГРТУ имени В. Ф. Уткина.

## Проект Incredible

Учебный прототип приложения для планирования личного и семейного бюджета. В СР6 реализованы девять экранов и переходы по макетам СР5. На учебных операциях можно проверить ввод расхода, журнал и пересчёт остатка.

[Открыть прототип](https://sites.google.com/view/incredible-sr6-644) · [Отчёт СР6](practical-works/practical-work-06/report.md) · [Индивидуальные отчёты](practical-works/practical-work-06/reports/) · [Скриншоты](practical-works/practical-work-06/assets/)

## Состав

| Участник | Роль |
|---|---|
| Гужва Дарья | Аналитик |
| Алымова Виктория | UX/UI-дизайнер |
| Алоян Натали | Тестировщик |
| Акилина Анастасия | Разработчик |
| Евстигнеев Арсений | Менеджер проекта |

## Документы

- [Командный контракт](docs/team-contract.md)
- [Роли и ответственность](docs/roles-and-responsibilities.md)
- [Матрица RACI](docs/raci-matrix.md)
- [Самостоятельная работа 1](practical-works/practical-work-01/report.md)
- [Самостоятельная работа 2](practical-works/practical-work-02/report.md)
- [Самостоятельная работа 3](practical-works/practical-work-03/report.md)
- [Самостоятельная работа 4](practical-works/practical-work-04/report.md)
- [Самостоятельная работа 5](practical-works/practical-work-05/report.md)
- [Самостоятельная работа 6](practical-works/practical-work-06/report.md)

## Структура

```text
team-incredibles-project/
├── README.md
├── docs/
│   ├── team-contract.md
│   ├── roles-and-responsibilities.md
│   └── raci-matrix.md
├── practical-works/
│   ├── practical-work-01/
│   │   ├── report.md
│   │   └── assets/
│   ├── practical-work-02/
│   │   ├── report.md
│   │   └── assets/
│   ├── practical-work-03/ … practical-work-05/
│   ├── practical-work-06/
│   │   ├── report.md
│   │   ├── assets/
│   │   ├── reports/
│   │   └── src/
│   └── practical-work-07/ … practical-work-08/
├── scripts/
│   ├── check-structure.py
│   ├── check-structure.sh
│   └── check-structure.bat
└── .gitignore
```

В каждой папке работы основной отчёт называется `report.md`. Иллюстрации и скриншоты хранятся в `assets/`, исходные материалы — в `src/`. В СР5 и СР6 индивидуальные отчёты размещены в `reports/`. Для запуска демонстрации СР6 достаточно открыть ссылку на прототип в браузере.

Проверка структуры:

```bash
python3 scripts/check-structure.py
```
