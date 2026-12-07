const fs = require('fs');

// Validates title, description, publish_date and (on create) the image
module.exports = (isCreate) => (req, res, next) => {
  const { title, description, publish_date } = req.body;
  const errors = {};

  if (!title || title.trim().length < 3 || title.trim().length > 150) {
    errors.title = 'Title must be 3 to 150 characters';
  }
  if (!description || description.trim().length < 10) {
    errors.description = 'Description must be at least 10 characters';
  }
  if (!publish_date || isNaN(Date.parse(publish_date))) {
    errors.publish_date = 'A valid publish date is required';
  }
  if (isCreate && !req.file) {
    errors.image = 'Image is required';
  }

  if (Object.keys(errors).length > 0) {
    // Remove the file multer already saved, since the post is rejected
    if (req.file) fs.unlink(req.file.path, () => {});
    return res.status(400).json({ errors });
  }
  next();
};
