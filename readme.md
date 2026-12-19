# Marcelo Cagara · Full-Stack Developer

I’m a full-stack developer based in Cebu City, Philippines. I build web applications and REST APIs. At Leuterio Realty & Brokerage, I built event registration and raffle tools for Homes.ph. For PicklePlay, I built maps that help players find courts and dashboards that help owners track bookings and revenue.

[View my résumé](public/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/marcelo-cagara-7813a2430/)

## Selected projects

- **[iDontTrustYourServer](https://i-dont-trust-your-server.vercel.app/)** compresses images, converts them to PDFs, and merges files in the browser. Files stay on your device.
- **[Authentiq](https://authentiq-zeta.vercel.app/)** uses SHA-256 hashes and timestamped records to check whether a digital asset has changed.
- **AutoReport+SaaS** turns CSV and Excel files into interactive charts and downloadable PDF reports. I built it with React, Node.js, Express, and MongoDB.

## About this site

I built this portfolio with Next.js, React, TypeScript, and Tailwind CSS. Drag the stickers around, tap the TypeScript card to flip it, or use Reset to put everything back. Hover over a project or select it to see the details.

## Run locally

Use Node.js 24 or newer and pnpm 12.11.2.

```sh
git clone https://github.com/m4rc-dev/portfolio.git
cd portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:4321](http://localhost:4321). If PowerShell blocks scripts, use `pnpm.cmd` in place of `pnpm`.

## Update the portfolio

| What to change                                   | Where to edit                                                        |
| ------------------------------------------------ | -------------------------------------------------------------------- |
| Introduction and page layout                     | [src/views/index.tsx](src/views/index.tsx)                           |
| Projects, experience, skills, and certifications | [src/data/marcelo.ts](src/data/marcelo.ts)                           |
| Sticker interactions                             | [src/components/sticker-board.tsx](src/components/sticker-board.tsx) |
| Sticker colors and animations                    | [src/styles/stickers.css](src/styles/stickers.css)                   |
| Résumé                                           | [public/resume.pdf](public/resume.pdf)                               |

Run `pnpm verify:ci` to audit dependencies, check formatting and types, build the site, and run the tests. Only add trusted Markdown and MDX files because the build can execute embedded code.

## Credits

I adapted [Milind Mishra’s portfolio](https://github.com/thatbeautifuldream/portfolio) for this site.
