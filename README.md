# spedicija

Web aplikacija za spediciju i pracenje profita po kontejneru.

## Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: PostgreSQL
- ORM: Prisma

## Lokalno pokretanje

```bash
npm ci
npm ci --prefix backend
npm ci --prefix frontend
npm run prisma:generate
npm run dev
```

Backend koristi `backend/.env`, koji nije dio git repozitorijuma.
Podesiti `DATABASE_URL`, `PORT=8590` i zaseban `JWT_SECRET` za razvoj.
Prijava zahtijeva postojećeg korisnika. Za lokalni rad koristiti Node.js 22
i ugrađeni režim `node --watch`. Vite prosljeđuje pozive za `/api` lokalnom API-ju.

## Objava na obnovljenom VPS-u

Izabrati Špediciju u panelu Knjigovodstva. Panel gradi frontend za `/api`
i postavlja aplikacijski kod iz `backend/src` bez testova. Zadržava postavke
servisa, instalirane biblioteke i generisani Prisma klijent. Folder `runtime`
čuva tačne produkcijske zavisnosti za novu instalaciju. Pri izmjenama paketa
uskladiti oba spiska i provjeriti odobrene verzije prije objave.
Stare komande `deploy_spedicija.sh` i `migrate_server.sh` predviđene su za ranije
okruženje. Na obnovljenom VPS-u servis vodi systemd, a migracije zahtijevaju
posebnu provjeru.

## Testovi

```bash
npm test
npm run test:integration
npm run lint
npm run build
```

`npm test` provjerava placanja i KIF/KUF API sa simuliranom bazom.
`npm run test:integration` koristi lokalni PostgreSQL iz `backend/.env`.
Kreira zasebne QA spedicije i podatke, testira prijavu, prava pristupa,
firme, sifrarnike, pozicije, fakture, troskove, placanja i izvjestaje,
pa uklanja samo podatke kreirane tim pokretanjem. Dozvoljena je samo
lokalna baza; test se ne pokrece na produkcijskom serveru.
