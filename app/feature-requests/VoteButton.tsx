"use client";

import { useState } from "react";

type VoteButtonProps = {
  requestId: number;
  initialVotes: number;
  initialVoted: boolean;
};

export default function VoteButton({
  requestId,
  initialVotes,
  initialVoted,
}: VoteButtonProps) {
  const [votes, setVotes] = useState(initialVotes);
  const [voted, setVoted] = useState(initialVoted);
  const [loading, setLoading] = useState(false);

  async function handleVote() {
    if (loading) return;

    setLoading(true);

    try {
      const response = await fetch(
        `/api/feature-requests/${requestId}/vote`,
        {
          method: "POST",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Something went wrong.");
        return;
      }

      setVoted(data.voted);

      setVotes((current) =>
        data.voted ? current + 1 : current - 1
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleVote}
      disabled={loading}
      className={`rounded-lg px-4 py-2 font-medium ${
        voted
          ? "bg-blue-600 text-white"
          : "bg-gray-700 text-gray-200"
      }`}
    >
      👍 {votes} {votes === 1 ? "vote" : "votes"}

      
    </button>
  );
}
