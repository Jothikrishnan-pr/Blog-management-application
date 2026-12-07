export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const imageUrl = (filename) => `${API_URL}/uploads/${filename}`;

export const formatDate = (dateString) =>
  new Date(`${dateString}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

export async function getPosts() {
  const res = await fetch(`${API_URL}/api/posts`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to load posts');
  return res.json();
}

export async function getPost(id) {
  const res = await fetch(`${API_URL}/api/posts/${id}`, { cache: 'no-store' });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Failed to load post');
  return res.json();
}
