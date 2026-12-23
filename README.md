# Vishal Graphics

A Next.js site based on the Home, Services, About and Contact artboards in the supplied design export.

See [photo credits](PHOTO-CREDITS.md) for the stock images used on Services and About.

## Run locally

Use Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run build` followed by `npm start` for the production build.

## Business details and quote delivery

The site displays the Vishal Graphics contact details by default. Copy `.env.example` to `.env.local` to override them. Restart the development server or rebuild the production site after changing those details.

To deliver quote requests and their artwork attachments by email, configure a Resend API key and a verified sender in `QUOTE_FROM`. Requests go to the business email shown on the website unless you set `QUOTE_TO`. The forms support one PDF, AI, CDR, JPG or PNG file up to 3 MB. When email delivery is unconfigured, visitors can download a text brief and keep their artwork separately.

See the [Resend email API documentation](https://resend.com/docs/api-reference/emails/send-email) for the delivery configuration.
