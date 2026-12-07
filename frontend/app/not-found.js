import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="empty">
      <h1>Post not found</h1>
      <Link href="/">Go back home</Link>
    </div>
  );
}
