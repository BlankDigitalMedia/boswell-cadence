import type { Metadata } from "next";
import { Geist, Geist_Mono, Dancing_Script, Barlow_Condensed } from "next/font/google";
import Nav from "@/components/Nav";
import ConvexClientProvider from "@/components/ConvexClientProvider";
import EditModeProvider from "@/components/EditModeProvider";
import CommentProvider from "@/components/comments/CommentProvider";
import CommentFAB from "@/components/comments/CommentFAB";
import CommentPanel from "@/components/comments/CommentPanel";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-signature",
  subsets: ["latin"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "The Next Consulting Playbook | Sam Boswell Automotive Group",
  description:
    "Sales performance, leadership accountability, and floor execution system for Sam Boswell Automotive Group.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${dancingScript.variable} ${barlowCondensed.variable} antialiased`}
      >
        <ConvexClientProvider>
          <EditModeProvider>
          <CommentProvider>
            <Nav />
            <main className="pt-[53px] min-h-screen bg-brand-dark">
              {children}
            </main>
            <footer className="bg-brand-dark border-t border-white/10 py-8">
              <div className="mx-auto max-w-5xl px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-6 w-0.5 bg-brand-red" />
                    <span className="text-white/70 font-bold text-sm">
                      NE<span className="text-brand-red">X</span>T Consulting
                    </span>
                    <span className="text-white/20 text-xs">×</span>
                    <span className="text-client-gold text-sm font-semibold">Sam Boswell Automotive Group</span>
                  </div>
                  <p className="text-white/25 text-xs tracking-wide">
                    The Next Consulting Playbook — March 2026
                  </p>
                </div>
              </div>
            </footer>
            <CommentFAB />
            <CommentPanel />
          </CommentProvider>
          </EditModeProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
