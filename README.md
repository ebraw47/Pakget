# Pakget APK — pakgetapk.com.pk

Next.js App Router site for **Pakget** (Pakistan APK download, deposit, withdraw, and PC emulator guides).

## Run

```bash
npm install
npm run dev
# or
npm run build && npm run start
```

## Public images

Guide and page assets live in `public/`, including:

- `pakget-logo.webp`
- `pakgetapk-game-regsiter.webp`, `pakgetapk-game-login.webp`
- `pakgetapk-game-deposit_1.webp`, `pakgetapk-game-deposit-crypto.webp`
- `pakgetapk-game-withdrawl.webp`, `pakgetapk-game-withdrawl_1.webp`
- `pakgetapk-slide-aviator.webp`, `pakgetapk-slide-mystery-bonus.webp`
- `pakgetapk-slide-recommendation-bonus.webp`, `pakgetapk-slide-redeem-code.webp`
- `pakgetapk-slide-invite-friends.webp`
- `feature/og-image.webp`

## Config

`.env.local`:

- `NEXT_PUBLIC_DOWNLOAD_URL` — real APK / offer link
- `NEXT_PUBLIC_GSC_VERIFICATION` — Search Console (optional)

## Key routes

Home, Download (`/download-pakget`), Deposit, Withdraw, PC (`/pakget-for-pc`), About, Contact, Privacy, Disclaimer, Blog, and blog posts.