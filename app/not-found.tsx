import Link from "next/link";
import { bricolage, publicSans } from "@/lib/fonts";
import "./globals.css";

// Fallback for paths outside /nl and /en (the proxy redirects almost everything into a locale).
export default function RootNotFound() {
  return (
    <html lang="nl" className={`${bricolage.variable} ${publicSans.variable}`}>
      <body>
        <main id="main" className="section">
          <div className="wrap">
            <title>404 | Huurbaken</title>
            <h1 style={{ maxWidth: "14ch" }}>Deze pagina bestaat niet.</h1>
            <p className="lead" lang="en">This page does not exist.</p>
            <p style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "2rem" }}>
              <Link className="btn btn-primary btn-lg" href="/nl">Naar de homepage</Link>
              <Link className="btn btn-ghost btn-lg" href="/en" lang="en">Go to the homepage</Link>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
