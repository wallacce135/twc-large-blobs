# twc-registry-large-blob-node

Тестовое Node.js-приложение с закоммиченной в Git директорией `node_modules` (~1.42 ГБ несжимаемых данных) для проверки работы **Container Registry** с большими слоями/блобами (~1.5 ГБ).

## Структура

- `src/index.js` — Express-сервер на порту `8080` (`PORT` из env) с эндпоинтами:
  - `GET /` — информация о приложении
  - `GET /health` — проверка состояния (`200 OK`)
  - `GET /stats` — статистика по бинарным чанкам в `node_modules/@heavy-test/payload/chunks`
- `node_modules/@heavy-test/payload/chunks/chunk_01.bin` … `chunk_30.bin` — 30 файлов по 45 МиБ со случайными байтами (`os.urandom`), суммарно ~1.42 ГБ. Случайные данные не сжимаются ни Git, ни gzip-компрессией слоёв Docker.
- `Dockerfile` — использует `FROM node:22-slim` и копирует `node_modules` одним слоем (`COPY node_modules ./node_modules`) без запуска `npm install`, что создаёт один большой blob (~1.42 ГБ) в Container Registry (итоговый вес образа ~1.5 ГБ).
- `.dockerignore` — исключает `.git`, чтобы история Git не удваивала размер образа.
- `.gitattributes` — отключает delta-сжатие Git для бинарных чанков (`binary -delta`).

## Отправка в Git-репозиторий

```bash
git remote add origin <URL_ВАШЕГО_РЕПОЗИТОРИЯ>
git push -u origin feat/large-blob-node-modules
```

## Сборка и отправка в Container Registry

```bash
docker build -t <REGISTRY_URL>/twc-registry-large-blob-node:latest .
docker push <REGISTRY_URL>/twc-registry-large-blob-node:latest
```
