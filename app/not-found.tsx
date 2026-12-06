import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-32">
      <div className="mono text-[13px] text-[var(--deny)]">404 · scope check failed</div>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">This page isn&apos;t in my scopes.</h1>
      <Link href="/" className="btn btn-ghost mt-8">Back home</Link>
    </div>
  );
}
