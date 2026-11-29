# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Server admins and community members on Discord who want one bot for music, moderation, AI chat, and utilities. They evaluate the bot by what it can do inside a server, not by marketing language.

## Product Purpose

Alya-chan is a Discord bot that plays music through Lavalink, moderates members and channels, runs an AI chatbot and cross-server global chat, and answers DNS and server queries. The website's job is to explain those capabilities, show real command syntax, and make inviting the bot the obvious next step.

## Positioning

A single Bun/TypeScript bot (v2.1.1) covering roughly 22 music commands plus moderation, AI, DNS utilities, and minigames, with both slash commands and a prefix. [Inferred from the Stitch brief and the Alya-chan README; not re-confirmed by interview.]

## Operating Context

Visitors arrive from Discord invites, Top.gg, or GitHub. Live counts come from the bot's Elysia REST API (`GET /stats`, `GET /servers`); when that API is unreachable the site must show an honest empty state, never invented numbers.

## Capabilities and Constraints

- Stack in this repo: Next.js 15 App Router, Tailwind v4, shadcn/ui config present, Bun as package manager.
- Bot source: `/mnt/HDD1/Projects/Alya-chan` (Bun, TypeScript, Seyfert, Lavalink, Drizzle/Turso, Elysia).
- Real invite: `https://discord.com/oauth2/authorize?client_id=1260252174861074442`
- Real vote: `https://top.gg/bot/1260252174861074442/vote`
- Real support: `https://discord.gg/pTbFUFdppU`
- Real source: `https://github.com/Moduris/Alya-chan`
- Authorization: iaMJ / Moduris Development, Indonesia; AGPL-3.0.
- User constraint: no fake, dummy, or placeholder data. No fabricated stats or testimonials.
- Site is pinned to a dark visual world by the supplied Stitch brief.
- Motion library must be `motion` (import from `motion/react`), not `framer-motion`.

## Brand Commitments

Name "Alya-chan"; character voice inspired by Alisa Mikhailovna Kujou (tsundere, lightly playful), kept subtle. Palette from the supplied design: obsidian surfaces, Discord blurple for actions, sakura pink as a single signature accent. Icon family: lucide-react (already a project dependency).

## Evidence on Hand

- `/mnt/HDD1/Projects/Alya-chan/README.md`, `package.json`, `src/api/server.ts`, `src/commands/**` for product truth.
- Real bot avatar: `https://cdn.discordapp.com/avatars/1260252174861074442/6c002848cc5ac761aeb43513e3db5c54.webp?size=256` (verified on Top.gg).
- Supplied Stitch HTML outline (pasted 2026-11-29) for section structure only; its statistics and server names are invented and must not ship.

## Product Principles

1. Show the bot doing real work, not decorative mock screenshots.
2. Prefer a clean empty state over fabricated numbers.
3. Every command name and link must match the bot repo.
4. Motion communicates state and hierarchy; it is not decoration.
