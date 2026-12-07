import { notFound } from 'next/navigation';
import { getPost } from '../../../../lib/api';
import PostForm from '../../../../components/PostForm';

export default async function EditPostPage({ params }) {
  const post = await getPost(params.id);
  if (!post) notFound();

  return (
    <section>
      <h1 className="page-title">Edit Post</h1>
      <PostForm post={post} />
    </section>
  );
}
