import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'Blog Management',
  description: 'Create, edit and manage blog posts',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="navbar">
          <div className="container nav-inner">
            <Link href="/" className="brand">MyBlog</Link>
            <Link href="/posts/new" className="btn btn-primary">+ New Post</Link>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="footer">Blog Management Application</footer>
      </body>
    </html>
  );
}
