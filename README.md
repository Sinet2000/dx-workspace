## nx commands

```bash
pnpm nx add @nx/express
pnpm add -D @faker-js/faker

# Genreate api project
pnpm nx g @nx/express:application apps/api \
  --frontendProject=dx-app \
  --unitTestRunner=jest
```

## Angular projects

```bash
pnpm nx g @nx/angular:interceptor auth \
  --project=dx-app
```
