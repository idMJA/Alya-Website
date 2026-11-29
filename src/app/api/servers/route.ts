import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type RawServer = {
	id?: string;
	name?: string;
	icon?: string | null;
	avatar?: string | null;
	memberCount?: number;
	partnered?: boolean;
	verified?: boolean;
	badges?: {
		verified?: boolean;
		partnered?: boolean;
	};
};

export async function GET() {
	const base = process.env.ALYA_API_BASE_URL;
	if (!base) {
		return NextResponse.json({ servers: [] }, { status: 200 });
	}

	try {
		const res = await fetch(`${base.replace(/\/$/, "")}/servers`, {
			headers: { accept: "application/json" },
			cache: "no-store",
			signal: AbortSignal.timeout(3500),
		});
		if (!res.ok) return NextResponse.json({ servers: [] }, { status: 200 });
		const data = (await res.json()) as { servers?: RawServer[] } | RawServer[];
		const servers = Array.isArray(data) ? data : (data.servers ?? []);
		const normalized = servers.slice(0, 10).map((server, index) => {
			const rawIcon = server.icon ?? server.avatar;
			return {
				id: String(server.id ?? index),
				name: String(server.name ?? "Unknown server"),
				icon:
					typeof rawIcon === "string" && rawIcon.length > 0 ? rawIcon : null,
				memberCount: Number.isFinite(server.memberCount)
					? Number(server.memberCount)
					: 0,
				partnered: Boolean(server.badges?.partnered ?? server.partnered),
				verified: Boolean(server.badges?.verified ?? server.verified),
			};
		});
		return NextResponse.json({ servers: normalized }, { status: 200 });
	} catch {
		return NextResponse.json({ servers: [] }, { status: 200 });
	}
}
