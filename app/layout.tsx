import "../styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Top ML Papers",
  description: "Curated summaries of five influential machine learning papers.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
  metadataBase: new URL("https://agentic-a406921b.vercel.app")
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container">
            <h1>Top 5 Machine Learning Papers</h1>
            <p className="tagline">Essential readings with concise takeaways</p>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <div className="container">
            <p>Built for quick learning. Updated 2025-11.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
