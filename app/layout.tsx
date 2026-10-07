import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Damya Sethmini | AI & Machine Learning Engineer",
  description:
    "Portfolio of Damya Sethmini, an AI and Machine Learning Engineer working across Generative AI, Agentic AI, Computer Vision, recommendation systems, and predictive ML.",
  keywords: [
    "AI Engineer",
    "Machine Learning Engineer",
    "Generative AI",
    "Agentic AI",
    "Computer Vision",
    "RAG",
    "LangGraph",
    "Python",
  ],
  authors: [{ name: "Damya Sethmini" }],
  icons: { icon: "/mark.svg" },
  openGraph: {
    title: "Damya Sethmini | AI & Machine Learning Engineer",
    description:
      "AI/ML engineering portfolio: Agentic AI, RAG, Computer Vision, recommendation systems, predictive modeling, and production-oriented AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
