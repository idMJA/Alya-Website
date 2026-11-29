"use client";

import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

type Server = {
	id: string;
	name: string;
	icon: string | null;
	memberCount: number;
	partnered: boolean;
	verified: boolean;
};

type ServerState =
	| { status: "loading" }
	| { status: "ready"; servers: Server[] }
	| { status: "empty" }
	| { status: "error" };

function badgeLabel(server: Server) {
	if (server.partnered) return "Partnered";
	if (server.verified) return "Verified";
	return null;
}

function formatCount(count: number) {
	return new Intl.NumberFormat("en-US").format(count);
}

function ServerCard({ server }: { server: Server }) {
	const badge = badgeLabel(server);
	return (
		<li className="w-[280px] shrink-0 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-accent/50">
			<div className="flex items-center gap-3">
				<Avatar className="h-11 w-11 shrink-0 rounded-xl border border-line bg-raised">
					{server.icon ? (
						<AvatarImage
							src={server.icon}
							alt=""
							className="object-cover"
						/>
					) : null}
					<AvatarFallback className="rounded-xl bg-raised font-mono text-sm text-secondary">
						{server.name.slice(0, 1).toUpperCase()}
					</AvatarFallback>
				</Avatar>
				<div className="min-w-0 flex-1">
					<p className="truncate text-sm font-semibold text-ink">
						{server.name}
					</p>
					<p className="mt-1 inline-flex items-center gap-1.5 rounded-md border border-line bg-void/70 px-2 py-0.5 font-mono text-[11px] text-secondary tabular">
						<Users size={11} strokeWidth={1.75} aria-hidden="true" />
						{formatCount(server.memberCount)} Members
					</p>
				</div>
				{badge ? (
					<Badge
						variant="outline"
						className="shrink-0 rounded-md border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-accent"
					>
						{badge}
					</Badge>
				) : null}
			</div>
		</li>
	);
}
export function TopServers() {
	const [state, setState] = useState<ServerState>({ status: "loading" });

	useEffect(() => {
		const controller = new AbortController();
		async function load() {
			try {
				const res = await fetch("/api/servers", {
					signal: controller.signal,
					cache: "no-store",
				});
				if (!res.ok) throw new Error("bad response");
				const data = (await res.json()) as { servers?: Server[] };
				const servers = Array.isArray(data.servers) ? data.servers : [];
				setState(
					servers.length > 0
						? { status: "ready", servers }
						: { status: "empty" },
				);
			} catch (error) {
				if ((error as Error).name === "AbortError") return;
				setState({ status: "error" });
			}
		}
		void load();
		return () => controller.abort();
	}, []);

	return (
		<section id="servers" className="border-t border-line/70">
			<div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
				<div className="max-w-2xl">
					<h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-ink text-balance">
						Servers that actually trust me.
					</h2>
					<p className="mt-5 text-[16px] leading-relaxed text-secondary">
						Busy voice channels, strict moderation, and AI chat—I handle them
						all without slowing down.
					</p>
				</div>

				{state.status === "loading" ? (
					<div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
						{Array.from({ length: 5 }).map((_, i) => (
							<div
								key={i}
								className="h-[132px] animate-pulse rounded-panel border border-line bg-surface"
							/>
						))}
					</div>
				) : null}

				{state.status === "ready"
					? (() => {
							const row1 = state.servers.filter((_, i) => i % 2 === 0);
							const row2 = state.servers.filter((_, i) => i % 2 === 1);
							const secondRow = row2.length > 0 ? row2 : row1;
							return (
								<div className="marquee-fade mt-10 space-y-3 overflow-hidden">
									<div className="marquee-row flex w-max">
										<ul className="animate-marquee-left flex gap-3 pr-3">
											{[...row1, ...row1].map((server, idx) => (
												<ServerCard
													key={`row1-${server.id}-${idx}`}
													server={server}
												/>
											))}
										</ul>
									</div>
									<div className="marquee-row flex w-max">
										<ul className="animate-marquee-right flex gap-3 pr-3">
											{[...secondRow, ...secondRow].map((server, idx) => (
												<ServerCard
													key={`row2-${server.id}-${idx}`}
													server={server}
												/>
											))}
										</ul>
									</div>
								</div>
							);
						})()
					: null}

				{state.status === "empty" || state.status === "error" ? (
					<div className="mt-10 rounded-panel border border-dashed border-line bg-surface/60 px-6 py-10">
						<p className="text-[15px] font-medium text-ink">
							Live server list is unavailable right now.
						</p>
						<p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-secondary">
							This section shows real communities from the bot API. When the API
							is reachable, top servers appear here automatically.
						</p>
					</div>
				) : null}
			</div>
		</section>
	);
}
