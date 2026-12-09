import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema(
  {
    title: { type: String, unique: true },
    body: String,
    createdAt: { type: Date, default: Date.now },
    author: String,
  },
  {
    timestamps: true,
  },
);

const BlogModal = mongoose.models.Blogs || mongoose.model("Blogs", BlogSchema);

export default BlogModal;
