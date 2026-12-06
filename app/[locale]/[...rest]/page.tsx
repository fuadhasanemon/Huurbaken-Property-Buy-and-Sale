import { notFound } from "next/navigation";

// Any unknown path under /nl or /en renders the localised not-found page.
export default function CatchAll() {
  notFound();
}
