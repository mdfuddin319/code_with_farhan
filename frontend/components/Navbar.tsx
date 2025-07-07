import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 p-4 text-white flex gap-4">
      <Link href="/">Dashboard</Link>
      <Link href="/create">Create Task</Link>
      <Link href="/context">Daily Context</Link>
    </nav>
  );
}
