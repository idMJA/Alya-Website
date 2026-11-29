import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

type RawCommand = {
	name: string;
	description?: string;
	guild_id?: string[];
};

type CommandCategory =
	| "music"
	| "moderation"
	| "config"
	| "utils"
	| "fun"
	| "info";

type SyncedCommand = {
	name: string;
	prefix: string;
	description: string;
	category: CommandCategory;
};

const ALYA_REPO = resolve(process.cwd(), "../Alya-chan");
const COMMANDS_JSON_PATH = join(ALYA_REPO, "commands.json");
const SRC_COMMANDS_DIR = join(ALYA_REPO, "src/commands");
const OUTPUT_PATH = resolve(process.cwd(), "src/lib/commands.generated.json");

const EXCLUDED_COMMANDS = new Set([
	"dev",
	"eval",
	"emit",
	"reload",
	"reloadmodels",
	"devmode",
	"addvote",
	"premium",
	"data",
]);

const FOLDER_TO_CATEGORY: Record<string, CommandCategory> = {
	Music: "music",
	Moderations: "moderation",
	Configurations: "config",
	Utils: "utils",
	Fun: "fun",
	Informations: "info",
};

function buildCategoryIndex(): Map<string, CommandCategory> {
	const map = new Map<string, CommandCategory>();
	if (!existsSync(SRC_COMMANDS_DIR)) return map;

	for (const [folder, category] of Object.entries(FOLDER_TO_CATEGORY)) {
		const dir = join(SRC_COMMANDS_DIR, folder);
		if (!existsSync(dir)) continue;
		for (const entry of readdirSync(dir, { withFileTypes: true })) {
			const cmdName = entry.name.replace(/\.(ts|js)$/, "").toLowerCase();
			map.set(cmdName, category);
		}
	}
	return map;
}

const raw = JSON.parse(readFileSync(COMMANDS_JSON_PATH, "utf8")) as RawCommand[];
const categoryIndex = buildCategoryIndex();

const synced: SyncedCommand[] = raw
	.filter((cmd) => {
		if (!cmd.name) return false;
		if (Array.isArray(cmd.guild_id) && cmd.guild_id.length > 0) return false;
		if (EXCLUDED_COMMANDS.has(cmd.name.toLowerCase())) return false;
		return true;
	})
	.map((cmd) => ({
		name: `/${cmd.name}`,
		prefix: `a!${cmd.name}`,
		description: cmd.description ?? "",
		category: categoryIndex.get(cmd.name.toLowerCase()) ?? "utils",
	}))
	.sort((a, b) => a.name.localeCompare(b.name));

writeFileSync(OUTPUT_PATH, `${JSON.stringify(synced, null, "\t")}\n`, "utf8");
console.log(`Synced ${synced.length} public commands to ${OUTPUT_PATH}`);
