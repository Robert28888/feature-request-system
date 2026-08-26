"use client";

import { useState } from "react";
import CommentItem from "./CommentItem";
import CommentForm from "./CommentForm";

type Comment = {
  id: number;
  content: string;
  createdAt: string | Date;
  user: {
    id: string;
    name: string | null;
  };
};

type CommentsListProps = {
  requestId: number;
  comments: Comment[];
  currentUserId: string;
  isAdmin: boolean;
};

export default function CommentsList({
  requestId,
  comments: initialComments,
  currentUserId,
  isAdmin,
}: CommentsListProps) {
  const [comments, setComments] = useState(initialComments);

  function handleDelete(commentId: number) {
    setComments((currentComments) =>
      currentComments.filter(
        (comment) => comment.id !== commentId
      )
    );
  }

  function handleCommentAdded(comment: Comment) {
    setComments((currentComments) => [
      ...currentComments,
      comment,
    ]);
  }

  return (
    <>
      <h3 className="text-lg font-semibold text-white">
        💬 Comments ({comments.length})
      </h3>
      <div className="mt-4 space-y-4">
        {comments.length === 0 ? (
          <p className="text-sm text-gray-400">
            No comments yet.
          </p>
        ) : (
          comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={{
                ...comment,
                createdAt: new Date(comment.createdAt),
              }}
              currentUserId={currentUserId}
              isAdmin={isAdmin}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>

      <CommentForm
        requestId={requestId}
        onCommentAdded={handleCommentAdded}
      />
    </>
  );
}
