import Link from "next/link";

export function Button({ href, children, kind = "main" }: { href: string; children: React.ReactNode; kind?: "main" | "quiet" | "light" }) {
  return <Link href={href} className={`button button-${kind}`}>{children}</Link>;
}
