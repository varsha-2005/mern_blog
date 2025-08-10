import { useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "../utils/Animation";
import { useApp } from "../store/Context";

interface CommentListProps {
  comments: any;
  blogId: string;
}

const StarRatingInput = ({
  rating,
  onChange,
}: {
  rating: number;
  onChange: (val: number) => void;
}) => {
  return (
    <div className="flex items-center gap-1 cursor-pointer">
      {[1, 2, 3, 4, 5].map((star) => (
        <motion.span
          key={star}
          onClick={() => onChange(star)}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          className="text-2xl"
          role="button"
          aria-label={`Rate ${star} stars`}
        >
          {star <= rating ? (
            <span className="text-yellow-400">★</span>
          ) : (
            <span className="text-gray-300">★</span>
          )}
        </motion.span>
      ))}
    </div>
  );
};

const StarRatingDisplay = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-xl ${
            star <= rating ? "text-yellow-400" : "text-gray-200"
          }`}
        >
          ★
        </span>
      ))}
      <span className="ml-2 text-sm font-medium text-gray-500">
        {rating.toFixed(1)}/5
      </span>
    </div>
  );
};

const CommentList = ({ comments, blogId }: CommentListProps) => {
  const { user, deleteComment, updateComment } = useApp();
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editedContent, setEditedContent] = useState("");
  const [editedRating, setEditedRating] = useState(0);

  const getAuthorId = (author: any) =>
    typeof author === "string" ? author : author?._id || author?.id;

  const isOwner = (commentAuthor: any) =>
    user?._id && getAuthorId(commentAuthor) === user._id;

  const startEditing = (comment: any) => {
    setEditingCommentId(comment._id);
    setEditedContent(comment.content);
    setEditedRating(comment.star || 0);
  };

  const cancelEditing = () => {
    setEditingCommentId(null);
    setEditedContent("");
    setEditedRating(0);
  };

  const saveEdit = async (commentId: string) => {
    if (editedContent.trim() === "") return;
    await updateComment(commentId, editedContent, editedRating, blogId);
    cancelEditing();
  };

  if (!Array.isArray(comments)) {
    return (
      <div className="p-4 text-center text-red-500 bg-red-50 rounded-lg">
        Failed to load comments.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <motion.div
          key={comment._id}
          className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          whileHover={{ boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)" }}
        >
          <div className="p-5">
            {/* Comment Header */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 flex items-center justify-center">
                <span className="font-medium text-indigo-600">
                  {comment.author?.name?.charAt(0).toUpperCase() || "U"}
                </span>
              </div>
              <div>
                <h4 className="font-medium text-gray-800">
                  {comment.author?.name || "Anonymous"}
                </h4>
                <p className="text-xs text-gray-500">
                  {new Date(comment.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>

            {/* Comment Content */}
            {editingCommentId === comment._id ? (
              <div className="space-y-4">
                <textarea
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  rows={3}
                  value={editedContent}
                  onChange={(e) => setEditedContent(e.target.value)}
                  placeholder="Update your comment..."
                />
                <StarRatingInput
                  rating={editedRating}
                  onChange={setEditedRating}
                />
                <div className="flex gap-3">
                  <motion.button
                    onClick={() => saveEdit(comment._id)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-5 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Update
                  </motion.button>
                  <motion.button
                    onClick={cancelEditing}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-5 py-2 border border-gray-300 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </motion.button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-gray-700 leading-relaxed">
                  {comment.content}
                </p>
                {typeof comment.star === "number" && (
                  <StarRatingDisplay rating={comment.star} />
                )}
              </div>
            )}

            {/* Action Buttons */}
            {isOwner(comment.author) && editingCommentId !== comment._id && (
              <motion.div
                className="flex gap-4 mt-4 pt-3 border-t border-gray-100"
                initial={{ opacity: 0.7 }}
                whileHover={{ opacity: 1 }}
              >
                <motion.button
                  onClick={() => startEditing(comment)}
                  whileHover={{ x: 2 }}
                  className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center text-sm"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                  Edit
                </motion.button>
                <motion.button
                  onClick={() => deleteComment(comment._id, blogId)}
                  whileHover={{ x: 2 }}
                  className="text-red-600 hover:text-red-800 font-medium flex items-center text-sm"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                  Delete
                </motion.button>
              </motion.div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default CommentList;
