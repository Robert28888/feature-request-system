"use client";

import { useState } from "react";

type CommentItemProps = {
  comment: {
    id: number;
    content: string;
    createdAt: Date;
    user: {
      id: string;
      name: string | null;
    };
  };
  currentUserId: string;
  isAdmin: boolean;
  onDelete: (commentId: number) => void;
};

export default function CommentItem({
  comment,
  currentUserId,
  isAdmin,
  onDelete,
}: CommentItemProps) {
  const [content, setContent] = useState(comment.content);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const isOwner = comment.user.id === currentUserId;

  async function handleEdit() {
    if (!content.trim()) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `/api/comments/${comment.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            content,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Could not edit comment.");
        return;
      }

      setContent(data.content);
      setEditing(false);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this comment?"
    );

    if (!confirmed) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `/api/comments/${comment.id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Could not delete comment.");
        return;
      }

      onDelete(comment.id);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-lg bg-gray-700 p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-300">
            {comment.user.name || "User"}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            {new Date(comment.createdAt).toLocaleDateString("en-GB")}
          </p>
        </div>

        <div className="flex gap-2">
          {isOwner && (
            <button
              type="button"
              onClick={() => setEditing(!editing)}
              className="text-sm text-blue-400 hover:text-blue-300"
            >
              {editing ? "Cancel" : "Edit"}
            </button>
          )}

          {(isOwner || isAdmin) && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={loading}
              className="text-sm text-red-400 hover:text-red-300 disabled:opacity-50"
            >
              Delete
            </button>
          )}
        </div>
      </div>

      {editing ? (
        <div className="mt-3">
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            maxLength={1000}
            rows={3}
            className="w-full rounded-lg bg-gray-800 p-3 text-white"
          />

          <button
            type="button"
            onClick={handleEdit}
            disabled={loading}
            className="mt-2 rounded-lg bg-blue-600 px-3 py-2 text-sm text-white disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      ) : (
        <p className="mt-3 text-white">
          {content}
        </p>
      )}
    </div>
  );
}
