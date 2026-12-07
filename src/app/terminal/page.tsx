import type { Metadata } from "next";
import Terminal from "@/terminal/Terminal";

export const metadata: Metadata = {
  title: "Terminal",
  description: "Suyash Mishra's portfolio as an interactive terminal: 30+ commands, 12 themes, a virtual filesystem and a few secrets.",
  alternates: { canonical: "/gui" },
};

export default function TerminalPage() {
  return <Terminal />;
}
