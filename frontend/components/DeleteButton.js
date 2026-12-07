'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { API_URL } from '../lib/api';

export default function DeleteButton({ id }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/posts/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      router.push('/');
      router.refresh();
    } catch {
      alert('Failed to delete the post');
      setLoading(false);
    }
  };

  return (
    <button onClick={handleDelete} disabled={loading} className="btn btn-danger">
      {loading ? 'Deleting...' : 'Delete'}
    </button>
  );
}
