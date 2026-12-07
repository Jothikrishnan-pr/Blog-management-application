import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost, imageUrl, formatDate } from '../../../lib/api';
import DeleteButton from '../../../components/DeleteButton';

export default async function PostDetailPage({ params }) {
  const post = await getPost(params.id);
  if (!post) notFound();

  return (
    <article className="post">
      <Link href="/" className="back">&larr; Back to all posts</Link>
      <img src={imageUrl(post.image)} alt={post.title} className="post-img" />
      <p className="date">Published on {formatDate(post.publish_date)}</p>
      <h1 className="post-title">{post.title}</h1>
      <p className="post-text">{post.description}</p>

      <div className="actions">
        <Link href={`/posts/${post.id}/edit`} className="btn btn-primary">Edit</Link>
        <DeleteButton id={post.id} />
      </div>
    </article>
  );
}
