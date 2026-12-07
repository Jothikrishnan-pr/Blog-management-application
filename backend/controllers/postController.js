const fs = require('fs');
const path = require('path');
const db = require('../config/db');

const uploadsDir = path.join(__dirname, '..', 'uploads');

const removeImage = (filename) => {
  if (filename) fs.unlink(path.join(uploadsDir, filename), () => {});
};

exports.getAllPosts = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM posts ORDER BY publish_date DESC, id DESC'
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch posts' });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM posts WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Post not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch post' });
  }
};

exports.createPost = async (req, res) => {
  try {
    const { title, description, publish_date } = req.body;
    const [result] = await db.query(
      'INSERT INTO posts (title, description, image, publish_date) VALUES (?, ?, ?, ?)',
      [title.trim(), description.trim(), req.file.filename, publish_date]
    );
    res.status(201).json({ id: result.insertId, message: 'Post created' });
  } catch (err) {
    console.error(err);
    removeImage(req.file && req.file.filename);
    res.status(500).json({ message: 'Failed to create post' });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM posts WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      if (req.file) removeImage(req.file.filename);
      return res.status(404).json({ message: 'Post not found' });
    }

    const { title, description, publish_date } = req.body;
    // Keep the old image unless a new one was uploaded
    const image = req.file ? req.file.filename : rows[0].image;

    await db.query(
      'UPDATE posts SET title = ?, description = ?, image = ?, publish_date = ? WHERE id = ?',
      [title.trim(), description.trim(), image, publish_date, req.params.id]
    );

    if (req.file) removeImage(rows[0].image);
    res.json({ message: 'Post updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update post' });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT image FROM posts WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Post not found' });

    await db.query('DELETE FROM posts WHERE id = ?', [req.params.id]);
    removeImage(rows[0].image);
    res.json({ message: 'Post deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete post' });
  }
};
