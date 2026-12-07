'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { API_URL, imageUrl } from '../lib/api';

const MAX_SIZE = 2 * 1024 * 1024; // 2 MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// Used for both creating (no post prop) and editing (post prop)
export default function PostForm({ post }) {
  const router = useRouter();
  const isEdit = Boolean(post);

  const [title, setTitle] = useState(post ? post.title : '');
  const [description, setDescription] = useState(post ? post.description : '');
  const [publishDate, setPublishDate] = useState(
    post ? post.publish_date : new Date().toISOString().slice(0, 10)
  );
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(post ? imageUrl(post.image) : '');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setErrors({ ...errors, image: 'Only JPG, PNG or WEBP images are allowed' });
      return;
    }
    if (file.size > MAX_SIZE) {
      setErrors({ ...errors, image: 'Image must be 2 MB or smaller' });
      return;
    }

    setErrors({ ...errors, image: '' });
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const validate = () => {
    const newErrors = {};
    if (title.trim().length < 3 || title.trim().length > 150) {
      newErrors.title = 'Title must be 3 to 150 characters';
    }
    if (description.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }
    if (!publishDate) newErrors.publish_date = 'Publish date is required';
    if (!isEdit && !image) newErrors.image = 'Image is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const clientErrors = validate();
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('publish_date', publishDate);
    if (image) formData.append('image', image);

    setLoading(true);
    try {
      const url = isEdit ? `${API_URL}/api/posts/${post.id}` : `${API_URL}/api/posts`;
      const res = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) {
        // Show validation errors sent by the backend
        setErrors(data.errors || { form: data.message || 'Something went wrong' });
        setLoading(false);
        return;
      }

      const id = isEdit ? post.id : data.id;
      router.push(`/posts/${id}`);
      router.refresh();
    } catch {
      setErrors({ form: 'Could not reach the server' });
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form" noValidate>
      {errors.form && <p className="alert alert-error">{errors.form}</p>}

      <label>
        Title
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
        {errors.title && <span className="error">{errors.title}</span>}
      </label>

      <label>
        Description
        <textarea
          rows="7"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {errors.description && <span className="error">{errors.description}</span>}
      </label>

      <label>
        Publish Date
        <input
          type="date"
          value={publishDate}
          onChange={(e) => setPublishDate(e.target.value)}
        />
        {errors.publish_date && <span className="error">{errors.publish_date}</span>}
      </label>

      <label>
        Image {isEdit && <small>(leave empty to keep current image)</small>}
        <input type="file" accept="image/png, image/jpeg, image/webp" onChange={handleImageChange} />
        {errors.image && <span className="error">{errors.image}</span>}
      </label>

      {preview && <img src={preview} alt="Preview" className="preview" />}

      <button type="submit" disabled={loading} className="btn btn-primary">
        {loading ? 'Saving...' : isEdit ? 'Update Post' : 'Create Post'}
      </button>
    </form>
  );
}
