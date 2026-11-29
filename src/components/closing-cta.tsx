import { INVITE_URL, SUPPORT_URL } from "@/lib/site";

export function ClosingCta() {
	return (
		<section className="border-t border-line/70">
			<div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
				<div className="relative overflow-hidden rounded-[28px] border border-line bg-surface px-7 py-12 sm:px-12 sm:py-16">
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_120%_at_0%_0%,rgba(242,135,183,0.13),transparent_55%),radial-gradient(70%_90%_at_100%_100%,rgba(136,148,255,0.10),transparent_55%)]"
					/>
					<div className="relative grid gap-8 lg:grid-cols-12 lg:items-end">
						<div className="lg:col-span-8">
							<h2 className="max-w-[16ch] text-[clamp(2rem,4.8vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-ink text-balance">
								Well? Are you inviting me or not?
							</h2>
							<p className="mt-5 max-w-[56ch] text-[16px] leading-relaxed text-secondary">
								Add me to your server, try a command, and let me take care of
								the rest.
							</p>
						</div>
						<div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
							<a
								href={INVITE_URL}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-6 text-[15px] font-semibold text-accent-ink transition-transform active:-translate-y-px hover:bg-accent-strong"
							>
								Invite Bot
							</a>
							<a
								href={SUPPORT_URL}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex min-h-12 items-center justify-center rounded-lg border border-line bg-void/40 px-6 text-[15px] font-medium text-ink transition-colors hover:border-accent/50 hover:bg-raised"
							>
								Join Support Server
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
