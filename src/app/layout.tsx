import type { Metadata } from "next";
import { Fira_Code, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
	variable: "--font-jakarta",
	subsets: ["latin"],
	display: "swap",
});

const fira = Fira_Code({
	variable: "--font-fira",
	subsets: ["latin"],
	display: "swap",
});

export const metadata: Metadata = {
	metadataBase: new URL("https://alya.mja.moe"),
	title: "Alya-chan · Discord companion",
	description:
		"Music, moderation, AI chat, and DNS tools for Discord. One bot built by Moduris Development.",
	openGraph: {
		title: "Alya-chan · Discord companion",
		description:
			"Music, moderation, AI chat, and DNS tools for Discord. One bot built by Moduris Development.",
		type: "website",
		images: ["/brand/alya-avatar.webp"],
	},
	icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en" className="dark">
			<body className={`${jakarta.variable} ${fira.variable} antialiased`}>
				<a
					href="#main"
					className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-surface focus:px-4 focus:py-2 focus:text-ink focus:ring-2 focus:ring-accent"
				>
					Skip to content
				</a>
				{children}
			</body>
		</html>
	);
}
