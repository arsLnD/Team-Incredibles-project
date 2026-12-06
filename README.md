# Team-Incredibles-project

Репозиторий бригады № 1 группы 644, команда **Incredibles**.

Дисциплина «Введение в профессиональную деятельность», кафедра вычислительной и прикладной математики, РГРТУ имени В. Ф. Уткина.

Репозиторий: https://github.com/arsLnD/Team-Incredibles-project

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
│   ├── practical-work-03/ … practical-work-08/
│   │   ├── report.md
│   │   ├── src/
│   │   └── assets/
├── scripts/
│   ├── check-structure.py
│   ├── check-structure.sh
│   └── check-structure.bat
└── .gitignore
```

Работы 01–02 хранят материалы в `assets/`. В работах 03–08 исходные материалы и код прототипа размещаются в `src/`, а изображения (схемы, портреты, доски идей) — в `assets/`.

Проверка структуры:

```bash
python3 scripts/check-structure.py
```
