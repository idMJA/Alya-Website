import { NextResponse } from "next/server";
import fallbackCommands from "@/lib/commands.generated.json";

export const dynamic = "force-dynamic";

const FALLBACK_CATEGORIES = [
	{ id: "music", label: "Music" },
	{ id: "moderation", label: "Moderation" },
	{ id: "config", label: "AI & config" },
	{ id: "utils", label: "Utils & DNS" },
	{ id: "fun", label: "Fun" },
	{ id: "info", label: "Info" },
];

function fallbackResponse() {
	return NextResponse.json(
		{
			categories: FALLBACK_CATEGORIES,
			commands: fallbackCommands,
		},
		{ status: 200 },
	);
}

export async function GET() {
	const base = process.env.ALYA_API_BASE_URL;
	if (!base) {
		return fallbackResponse();
	}

	try {
		const res = await fetch(`${base.replace(/\/$/, "")}/commands`, {
			headers: { accept: "application/json" },
			cache: "no-store",
			signal: AbortSignal.timeout(3500),
		});
		if (!res.ok) {
			return fallbackResponse();
		}

		const data = (await res.json()) as {
			categories?: Array<{ id: string; label: string }>;
			commands?: Array<{
				name: string;
				prefix: string;
				description: string;
				category: string;
			}>;
		};

		const categories = Array.isArray(data.categories) ? data.categories : [];
		const commands = Array.isArray(data.commands) ? data.commands : [];

		if (commands.length === 0) {
			return fallbackResponse();
		}

		return NextResponse.json({ categories, commands }, { status: 200 });
	} catch {
		return fallbackResponse();
	}
}
