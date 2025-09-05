import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="border-b border-gray-200 dark:border-gray-800">
      <div className="container flex items-center justify-between h-14">
        <Link href="/" className="font-semibold text-primary">MonDate</Link>
        <nav className="flex gap-4 text-sm">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/profile">Profile</Link>
          <Link href="/chat">Chat</Link>
        </nav>
      </div>
    </header>
  );
}
