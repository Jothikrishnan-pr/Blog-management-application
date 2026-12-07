import Link from 'next/link';
import { getPosts, imageUrl, formatDate } from '../lib/api';

export default async function HomePage() {
  let posts = [];
  let error = '';

  try {
    posts = await getPosts();
  } catch (err) {
    error = 'Could not load posts. Is the backend running?';
  }

  return (
    <section>
      <h1 className="page-title">Latest Posts</h1>

      {error && <p className="alert alert-error">{error}</p>}

      {!error && posts.length === 0 && (
        <p className="empty">
          No posts yet. <Link href="/posts/new">Create the first one</Link>.
        </p>
      )}

      <div className="grid">
        {posts.map((post) => (
          <Link href={`/posts/${post.id}`} key={post.id} className="card">
            <img src={imageUrl(post.image)} alt={post.title} className="card-img" />
            <div className="card-body">
              <p className="date">{formatDate(post.publish_date)}</p>
              <h2 className="card-title">{post.title}</h2>
              <p className="card-text">{post.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
