# NestJS middleware - interceptors

Toda la información la estoy sacando del canal de [Sakura Dev](https://youtu.be/xXtPHQynz60?si=8grMzlNu1DGg6OG5)

## Middleware

```bash
# Crear Middleware
nest g mi middleware/nombreMiddlware
```

Archivos:
logger.middleware.ts
main.ts (global)

Archivos:
auth.middleware.ts
app.module.ts

## Interceptors

```bash
nest g itc /interceptors/logger --no-spec
```

Archivos
logger.interceptor.ts
main.ts (global)
