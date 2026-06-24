const Blog = require('../models/Blog');

// Get all blogs, optionally filtered by search query
exports.getAllBlogs = async (req, res, next) => {
  try {
    const search = req.query.search || '';
    const searchRegex = new RegExp(search, 'i');

    const blogs = await Blog.find({
      $or: [
        { title: searchRegex },
        { content: searchRegex },
        { category: searchRegex },
      ],
    })
      .populate('author', 'name email role')
      .sort({ createdAt: -1 });

    res.json({ blogs });
  } catch (error) {
    next(error);
  }
};

// Get a single blog by its ID
exports.getBlogById = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id)
      .populate('author', 'name email role')
      .populate('comments.author', 'name');
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }
    res.json({ blog });
  } catch (error) {
    next(error);
  }
};

// Create a new blog by logged in user
exports.createBlog = async (req, res, next) => {
  try {
    const { title, content, category } = req.body;

    if (!title || !content || !category) {
      return res.status(400).json({ message: 'Please fill all blog fields' });
    }

    const blog = await Blog.create({
      title,
      content,
      category,
      author: req.user._id,
    });

    res.status(201).json({ message: 'Blog created successfully', blog });
  } catch (error) {
    next(error);
  }
};

// Update a blog if the logged-in user owns it
exports.updateBlog = async (req, res, next) => {
  try {
    const { title, content, category } = req.body;
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    if (blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only update your own blog' });
    }

    blog.title = title || blog.title;
    blog.content = content || blog.content;
    blog.category = category || blog.category;

    await blog.save();

    res.json({ message: 'Blog updated successfully', blog });
  } catch (error) {
    next(error);
  }
};

// Delete a blog if the logged-in user owns it
exports.deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    if (blog.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'You can only delete your own blog' });
    }

    await blog.deleteOne();
    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// Like or unlike a blog
exports.toggleLike = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    const userLikeIndex = blog.likes.findIndex((like) => like.toString() === req.user._id.toString());
    if (userLikeIndex > -1) {
      // Unlike the blog
      blog.likes.splice(userLikeIndex, 1);
    } else {
      // Like the blog
      blog.likes.push(req.user._id);
    }

    await blog.save();
    res.json({ message: 'Like toggled', likes: blog.likes.length, isLiked: userLikeIndex === -1 });
  } catch (error) {
    next(error);
  }
};

// Add a comment to a blog
exports.addComment = async (req, res, next) => {
  try {
    const { content } = req.body;
    if (!content || content.trim() === '') {
      return res.status(400).json({ message: 'Comment cannot be empty' });
    }

    const blog = await Blog.findById(req.params.id).populate('comments.author', 'name');
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    const comment = {
      author: req.user._id,
      content,
    };

    blog.comments.push(comment);
    await blog.save();

    // Populate the new comment's author
    await blog.populate('comments.author', 'name');
    res.status(201).json({ message: 'Comment added', comments: blog.comments });
  } catch (error) {
    next(error);
  }
};

// Delete a comment from a blog
exports.deleteComment = async (req, res, next) => {
  try {
    const { commentId } = req.params;
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    const comment = blog.comments.id(commentId);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'You can only delete your own comments' });
    }

    blog.comments.id(commentId).deleteOne();
    await blog.save();
    await blog.populate('comments.author', 'name');

    res.json({ message: 'Comment deleted', comments: blog.comments });
  } catch (error) {
    next(error);
  }
};
