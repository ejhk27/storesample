# Deployment
Run `npm ci`, all checks, and `npm run build`. On Vercel, import the GitHub repository or run `npx vercel --prod`; set only required environment values. Other Node hosts run `npm start` after build. Configure canonical `NEXT_PUBLIC_SITE_URL`, monitoring, rate limits, and server secrets before launch.
