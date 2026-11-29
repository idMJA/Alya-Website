import type { ReactNode } from "react";
import {
	Gamepad2,
	Music2,
	ShieldCheck,
	Sparkles,
	TerminalSquare,
} from "lucide-react";

type IconName = "music" | "sparkle" | "shield" | "terminal" | "game";

const icons = {
	music: Music2,
	sparkle: Sparkles,
	shield: ShieldCheck,
	terminal: TerminalSquare,
	game: Gamepad2,
};

export function IconTile({
	icon,
	accent = false,
}: {
	icon: IconName;
	accent?: boolean;
}) {
	const Glyph = icons[icon];
	return (
		<div
			className={`mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl border ${
				accent
					? "border-accent/40 bg-accent/10 text-accent"
					: "border-line bg-raised text-blurple"
			}`}
		>
			<Glyph size={20} strokeWidth={1.75} aria-hidden="true" />
		</div>
	);
}

export function CardText({ title, body }: { title: string; body: string }) {
	return (
		<>
			<h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">
				{title}
			</h3>
			<p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-secondary">
				{body}
			</p>
		</>
	);
}

export function CardData({
	children,
	className = "",
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<article
			className={`flex min-h-[248px] flex-col rounded-panel border border-line bg-surface p-6 sm:p-7 ${className}`}
		>
			{children}
		</article>
	);
}
