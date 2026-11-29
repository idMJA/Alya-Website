"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";

type CategoryItem = {
	id: string;
	label: string;
};

type CommandEntry = {
	name: string;
	prefix: string;
	category: string;
	description: string;
};

export function CommandExplorer() {
	const [categories, setCategories] = useState<CategoryItem[]>([]);
	const [active, setActive] = useState<string>("");
	const [query, setQuery] = useState("");
	const [commands, setCommands] = useState<CommandEntry[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const controller = new AbortController();
		async function load() {
			try {
				const res = await fetch("/api/commands", {
					signal: controller.signal,
					cache: "no-store",
				});
				if (!res.ok) throw new Error("bad response");
				const data = (await res.json()) as {
					categories?: CategoryItem[];
					commands?: CommandEntry[];
				};
				const cats = Array.isArray(data.categories) ? data.categories : [];
				const cmds = Array.isArray(data.commands) ? data.commands : [];
				setCategories(cats);
				setCommands(cmds);
				if (cats.length > 0) setActive(cats[0].id);
			} catch (error) {
				if ((error as Error).name === "AbortError") return;
				setCategories([]);
				setCommands([]);
			} finally {
				setLoading(false);
			}
		}
		void load();
		return () => controller.abort();
	}, []);

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		return commands.filter((command) => {
			const inCategory = q ? true : command.category === active;
			if (!inCategory) return false;
			if (!q) return true;
			return (
				command.name.toLowerCase().includes(q) ||
				command.prefix.toLowerCase().includes(q) ||
				command.description.toLowerCase().includes(q)
			);
		});
	}, [active, query]);

	return (
		<section id="commands" className="border-t border-line/70 bg-void">
			<div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
				<div className="grid gap-8 lg:grid-cols-12 lg:items-end">
					<div className="lg:col-span-6">
						<h2 className="max-w-[18ch] text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-ink text-balance">
							Try a real command.
						</h2>
						<p className="mt-5 max-w-[56ch] text-[16px] leading-relaxed text-secondary">
							Look up what I can actually do. Search by name, prefix, or what
							you need.
						</p>
					</div>
					<div className="lg:col-span-6 lg:pb-1">
						<label
							htmlFor="command-search"
							className="mb-2 block text-sm text-secondary"
						>
							Search commands
						</label>
						<div className="relative">
							<Search
								size={17}
								strokeWidth={1.75}
								aria-hidden="true"
								className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
							/>
							<input
								id="command-search"
								type="search"
								value={query}
								onChange={(event) => setQuery(event.target.value)}
								placeholder="Search /play, a!ban, lyrics..."
								className="min-h-12 w-full rounded-lg border border-line bg-surface py-3 pl-11 pr-4 text-[15px] text-ink placeholder:text-muted outline-none transition-[border-color,box-shadow] focus:border-accent/70 focus:shadow-[0_0_0_3px_rgba(242,135,183,0.18)]"
							/>
						</div>
					</div>
				</div>

				<div
					role="tablist"
					aria-label="Command categories"
					className="mt-10 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]"
				>
					{categories.map((category) => {
						const selected = !query && active === category.id;
						return (
							<button
								key={category.id}
								type="button"
								role="tab"
								aria-selected={selected}
								onClick={() => {
									setActive(category.id);
									setQuery("");
								}}
								className={`min-h-10 shrink-0 rounded-full border px-4 text-sm transition-colors ${
									selected
										? "border-accent/50 bg-accent/12 text-ink"
										: "border-line bg-surface text-secondary hover:border-accent/30 hover:text-ink"
								}`}
							>
								{category.label}
							</button>
						);
					})}
				</div>

				<div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
					{filtered.map((command) => (
						<article
							key={`${command.category}-${command.name}`}
							className="rounded-panel border border-line bg-surface p-5 transition-colors hover:border-accent/25"
						>
							<div className="flex items-start justify-between gap-4">
								<div>
									<h3 className="font-mono text-[15px] font-medium text-ink">
										{command.name}
									</h3>
									<p className="mt-1 font-mono text-[12px] text-muted">
										{command.prefix}
									</p>
								</div>
								<span className="rounded-md border border-line bg-void px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
									{command.category}
								</span>
							</div>
							<p className="mt-4 text-[14px] leading-relaxed text-secondary">
								{command.description}
							</p>
						</article>
					))}
				</div>

				{filtered.length === 0 ? (
					<p className="mt-6 rounded-panel border border-line bg-surface px-5 py-8 text-sm text-secondary">
						No commands match that search. Try a command name, prefix, or
						category keyword.
					</p>
				) : null}
			</div>
		</section>
	);
}
