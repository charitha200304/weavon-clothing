# Weavon website (Next.js 14, Tailwind, Framer Motion)

## Run
```bash
npm install
cp .env.example .env.local   # fill in WhatsApp number + Gmail app password
npm run dev                  # http://localhost:3000
```

## Customise
- `lib/site.ts`: contact links, services, process steps, and the list of photos.
- `public/images/look-1..8.jpg`: placeholders. Replace with real Weavon photos (4:5 or 3:4 portrait works best). Replace `hero.jpg` too.
- WhatsApp number: `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` (country code, digits only).
- Email: `app/api/contact/route.ts` sends the enquiry to `CONTACT_TO` and an auto-reply to the customer via Gmail SMTP.

## Deploy
Push to GitHub and import in Vercel. Add the same env vars in the Vercel project settings.
