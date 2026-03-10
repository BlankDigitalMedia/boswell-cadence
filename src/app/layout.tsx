import type { Metadata } from "next";
import { Geist, Geist_Mono, Dancing_Script } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Next Consulting | Sam Boswell Lead Management Playbook",
  description: "Lead management playbook prepared by Next Consulting for Sam Boswell Automotive Group",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${dancingScript.variable} antialiased`}
      >
        <ConvexClientProvider>
          <EditModeProvider>
          <CommentProvider>
            <Nav />
            <main className="pt-20 min-h-screen">
              {children}
            </main>
            <footer className="bg-brand-dark border-t border-white/10 py-8">
              <div className="mx-auto max-w-4xl px-4 text-center text-sm">
                <p className="text-white/40">
                  Prepared by <span className="text-white/70 font-semibold">NE<span className="text-brand-red">X</span>T Consulting</span> for Sam Boswell Automotive Group
                </p>
                <p className="mt-1 text-white/30">
                  GONEXTCONSULTING.COM — Lead Management Playbook — March 2026
                </p>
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
