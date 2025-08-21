# deploy with cloudflare

## setup cloudflare

- init cloudflare
  - create a worker: `npm create cloudflare:@latest`
  - deploy worker: `npx wrangler deploy src/index.js`
- connect cloudflare with openai
  - `npm i openai`
  - `npx wrangler secret put OPENAI_API_KEY`
> problems: 
> - cloudflare worker (run on a thousand server system of cloudflare)
> - openai api check ip addr and define location
> ⇒cloudflare worker is runnning in server (server in country that NOT in supported list of OPENAI)
> detail: cloudflare redirect ur req to server that nearest location + good status BUT unlucky that server is in rejected location.