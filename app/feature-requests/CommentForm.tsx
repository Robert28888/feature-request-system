"use client";

import { useState } from "react";

type Comment = {
  id: number;
  content: string;
  createdAt: string;
  user: {
    id: string;
    name: string | null;
  };
};

type CommentFormProps = {
  requestId: number;
  onCommentAdded: (comment: Comment) => void;
};

export default function CommentForm({
  requestId,
  onCommentAdded,
}: CommentFormProps) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");

    if (!content.trim()) {
      setError("Please write a comment.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `/api/feature-requests/${requestId}/comments`,
        {
          method: "POST",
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
        setError(data.error || "Something went wrong.");
        return;
      }

      setContent("");

      onCommentAdded(data);
    } catch {
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6">
      <label className="font-semibold text-gray-400">
        Add a comment
      </label>

      <textarea
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Write your comment..."
        maxLength={1000}
        rows={4}
        className="mt-2 w-full rounded-lg bg-gray-700 p-3 text-white"
      />

      {error && (
        <p className="mt-2 text-sm text-red-400">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {loading ? "Posting..." : "Post Comment"}
      </button>
    </form>
  );
}
