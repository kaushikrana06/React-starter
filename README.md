# React Starter (Vite + TypeScript)

## Prereqs
- Node 20+

## Development
```bash
npm i
npm run prepare   # install Husky hooks (first time)
npm run dev
```

## Quality
```bash
npm run lint
npm test
```

## Build / Preview
```bash
npm run build && npm run preview
```

## Deploy
- Container: build Dockerfile and run the image
- Static hosting: upload `dist/` to Netlify/Vercel/S3 + CloudFront
