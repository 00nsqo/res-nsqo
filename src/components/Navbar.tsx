import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex justify-center space-x-4 py-4">
      <Link href="/" className="text-gray-600 hover:text-gray-900">Home</Link>
      <Link href="/about" className="text-gray-600 hover:text-gray-900">About</Link>
      <Link href="/info" className="text-gray-600 hover:text-gray-900">Info</Link>
      <Link href="/blog" className="text-gray-600 hover:text-gray-900">Blog</Link>
    </nav>
  );
}

