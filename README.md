# FILM! Миграция на PostgreSQL

Стартер спринта 16. Бэкенд работает на MongoDB. В проектной работе нужно реализовать PostgreSQL-репозиторий с TypeORM и сохранить API из `film.yml`.

## Запуск исходного проекта

Установите Node.js 22 и Docker Compose. Из корня проекта запустите MongoDB и загрузите учебные фильмы:

```bash
docker compose up -d --wait
docker compose exec -T mongodb mongoimport --db prac --collection films --jsonArray --mode=upsert --upsertFields=id < backend/test/mongodb_initial_stub.json
```

Запустите бэкенд:

```bash
cd backend
cp .env.example .env
npm ci
npm run start:dev
```

Для фронтенда скопируйте `frontend/.env.example` в `frontend/.env` и проверьте значения:

```dotenv
VITE_API_URL=http://localhost:3000/api/afisha
VITE_CDN_URL=http://localhost:3000/content/afisha
```

В каталоге `frontend` выполните `npm ci` и `npm run dev`.

## Переход на PostgreSQL

```bash
docker compose -f compose.postgres.yml up -d --wait
```

При первом старте PostgreSQL создаст таблицы и загрузит фильмы и сеансы из `backend/test/prac.init.sql`, `prac.films.sql` и `prac.shedules.sql`. Реализуйте подключение TypeORM и замените параметры MongoDB в `backend/.env` на настройки PostgreSQL из `backend/.env.example`.

## Самопроверка

CI запускает проверки структуры и API из `tests-migrate-db` по тегу `sprint-16-v1`. Проверки API поднимают отдельную PostgreSQL с тестовыми данными, поэтому до переключения репозитория на PostgreSQL этот прогон не пройдёт.

Для самопроверки исходной версии запустите приложение на отдельной тестовой MongoDB и заново загрузите учебные фильмы. Например, в командах импорта и в `DATABASE_URL` укажите базу `film_test`. Playwright бронирует место, поэтому используйте чистые данные для каждого прогона. Из каталога тестов выполните:

```bash
BASE_URL=http://localhost:3000/api/afisha/ bash api/run.sh --project=mongo
```
