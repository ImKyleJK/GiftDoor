# 🎁 GiftDoor

**GiftDoor** is a fully free and open-source digital advent calendar platform that lets people create and share personalised 25-day gift experiences with loved ones anywhere in the world.

Each day can contain messages, photos, videos, voice notes, links or gift codes, revealed one per day through a festive, mobile-friendly interface. GiftDoor is built to modernise the advent calendar tradition while remaining privacy-first, fast and community-driven.

---

## 🚀 Tech Stack

![Svelte](https://img.shields.io/badge/SvelteKit-FF3E00?style=for-the-badge&logo=svelte&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)
![Cloudflare D1](https://img.shields.io/badge/Cloudflare%20D1-FAAE40?style=for-the-badge&logo=cloudflare&logoColor=white)
![Cloudflare R2](https://img.shields.io/badge/Cloudflare%20R2-FAAE40?style=for-the-badge&logo=cloudflare&logoColor=white)
![MIT License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

## ✨ What is GiftDoor?

GiftDoor allows a **gifter** to build a digital advent calendar by filling each of the 25 days with personalised digital gifts.  
A **recipient** receives a private link by email or SMS and can open one door per day, with doors unlocking automatically based on the date.

It’s designed for:
- Families living apart
- Long-distance couples
- Friends in different countries
- Parents surprising children
- Businesses sending seasonal appreciation calendars

---

## 🧩 Features

### ✅ Milestone 1 – MVP
- User accounts (email / magic link)
- Create a 25-day digital advent calendar
- Recipient invite via email
- Daily door unlocking logic
- Gift types:
  - Text messages
  - Images
  - Links
  - Gift card codes
- Calendar themes (basic)
- Mobile-first recipient experience
- Daily reminder emails
- Open tracking (see which days were opened)

---

### 🔜 Milestone 2 – Enhanced Gifting
- Voice message uploads
- Video uploads or embeds
- Emoji reactions on opened doors
- Recipient “thank you” messages
- More themes and custom backgrounds
- Preview calendar as recipient
- Improved analytics for gifters

---

### 🚧 Milestone 3 – Premium & Scale
- Stripe payments for premium calendars
- Remove GiftDoor branding option
- Increased media limits
- Calendar cloning
- Multiple recipients per gifter
- SMS reminders
- Non-Christmas countdown calendars
  - Birthdays
  - Anniversaries
  - Custom countdowns

---

### 🌱 Milestone 4 – Community & Growth
- Corporate / team calendars
- CSV recipient imports
- Content packs (daily affirmations, jokes, challenges)
- Multi-language support
- Public demo calendars
- Plugin-style gift blocks

---

## ☁️ Cloudflare-First Architecture

GiftDoor is built entirely on Cloudflare’s edge platform to maximise performance, scalability and cost efficiency.

### Cloudflare Pages + Workers
- Runs the SvelteKit app at the edge
- Handles frontend rendering and API endpoints
- Ultra-low latency worldwide
- No traditional server required

### Cloudflare D1 (SQLite at the edge)
- Relational database for:
  - Users
  - Calendars
  - Doors
  - Gifts
  - Open events
- Perfect fit for structured, date-based data
- Simple schema, easy migrations

### Cloudflare R2
- Stores uploaded media:
  - Images
  - Audio
  - Video
- S3-compatible and zero egress fees
- Keeps the database lightweight

### Cloudflare KV
- Short-lived magic links
- Rate limiting
- Session tokens
- Caching frequently accessed data

### Cloudflare Cron Triggers & Queues
- Daily reminder emails
- Scheduled unlock checks
- Background processing without blocking requests

### Cloudflare Turnstile
- Bot protection for:
  - Sign-up
  - Login
  - Invite sending
- No CAPTCHA friction

---

## 🔐 Privacy & Open Source

- Fully **MIT licensed**
- No tracking beyond essential analytics
- No selling of user data
- Self-hostable
- Built with transparency and security in mind

---

## 🤝 Contributing

Contributions are welcome.  
Issues, feature requests and pull requests are encouraged.

Please see `CONTRIBUTING.md` for guidelines.

---

## 📄 License

This project is licensed under the **MIT License**.  
You are free to use, modify and distribute it, even commercially, with attribution.

---

**🎄 Built with care for people who want to feel closer, one door at a time.**
