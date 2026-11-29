"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { INVITE_URL, SUPPORT_URL } from "@/lib/site";

const links = [
	{ href: "/#features", label: "Features" },
	{ href: "/#commands", label: "Commands" },
	{ href: "/#servers", label: "Servers" },
];

export function SiteHeader() {
	const [open, setOpen] = useState(false);
	const reduce = useReducedMotion();

	return (
		<header className="sticky top-0 z-50 border-b border-line/80 bg-void/85 backdrop-blur-xl">
			<div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
				<Link href="/" className="group flex shrink-0 items-center gap-3">
					<Image
						src="/brand/alya-avatar.webp"
						alt=""
						width={36}
						height={36}
						className="rounded-full ring-1 ring-accent/50"
					/>
					<span className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
						Alya-chan
					</span>
				</Link>

				<nav
					aria-label="Primary navigation"
					className="hidden items-center gap-8 md:flex"
				>
					{links.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							className="text-sm text-secondary transition-colors hover:text-ink"
						>
							{link.label}
						</Link>
					))}
					<a
						href={SUPPORT_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="text-sm text-secondary transition-colors hover:text-ink"
					>
						Support server
					</a>
				</nav>

				<div className="hidden items-center gap-3 md:flex">
					<a
						href={INVITE_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-5 text-sm font-semibold text-accent-ink transition-transform active:-translate-y-px hover:bg-accent-strong"
					>
						Invite Bot
					</a>
				</div>

				<button
					type="button"
					onClick={() => setOpen((value) => !value)}
					aria-expanded={open}
					aria-controls="mobile-menu"
					aria-label={open ? "Close menu" : "Open menu"}
					className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink md:hidden"
				>
					{open ? (
						<X size={19} strokeWidth={1.75} />
					) : (
						<Menu size={19} strokeWidth={1.75} />
					)}
				</button>
			</div>

			<AnimatePresence initial={false}>
				{open ? (
					<motion.nav
						id="mobile-menu"
						aria-label="Mobile navigation"
						initial={reduce ? false : { height: 0, opacity: 0 }}
						animate={{ height: "auto", opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ type: "spring", stiffness: 260, damping: 28 }}
						className="overflow-hidden border-t border-line bg-void md:hidden"
					>
						<div className="flex flex-col gap-1 px-5 py-4">
							{links.map((link) => (
								<a
									key={link.href}
									href={link.href}
									onClick={() => setOpen(false)}
									className="min-h-11 rounded-lg px-3 py-3 text-sm text-secondary hover:bg-raised hover:text-ink"
								>
									{link.label}
								</a>
							))}
							<a
								href={INVITE_URL}
								target="_blank"
								rel="noopener noreferrer"
								className="mt-2 inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-5 text-sm font-semibold text-accent-ink"
							>
								Invite Bot
							</a>
						</div>
					</motion.nav>
				) : null}
			</AnimatePresence>
		</header>
	);
}
