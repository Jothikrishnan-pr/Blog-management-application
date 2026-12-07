const express = require('express');
const controller = require('../controllers/postController');
const upload = require('../middleware/upload');
const validate = require('../middleware/validate');

const router = express.Router();

router.get('/', controller.getAllPosts);
router.get('/:id', controller.getPostById);
router.post('/', upload, validate(true), controller.createPost);
router.put('/:id', upload, validate(false), controller.updatePost);
router.delete('/:id', controller.deletePost);

module.exports = router;
