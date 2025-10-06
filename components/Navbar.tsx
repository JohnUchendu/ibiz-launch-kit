import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6 bg-white shadow">
      <Link href="/" className="font-bold text-xl">iBiz Launch Kit</Link>
      <div className="space-x-6">
        <Link href="/landing">Home</Link>
        <Link href="/website-setup">Website</Link>
        <Link href="/email">Email</Link>
        <Link href="/tools">Tools</Link>
        <Link href="/admin">Admin</Link>
      </div>
    </nav>
  );
}
