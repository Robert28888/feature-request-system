
"use client";

import { FormEvent, useState } from "react";

export default function Home() {
  const [what, setWhat] = useState("");
  const [why, setWhy] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!what.trim() || !why.trim()) {
      setError("Both fields are required.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/feature-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          request: what,
          reason: why,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      setMessage("Feature request submitted successfully.");
      setWhat("");
      setWhy("");
    } catch {
      setError("Could not submit the feature request.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen p-8">
      <div className="mx-auto max-w-2xl rounded-lg bg-gray-800 p-8 shadow">
        <h1 className="mb-8 text-3xl font-bold">
          Feature Request
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label
              htmlFor="what"
              className="mb-2 block text-lg font-medium"
            >
              What do you want?
            </label>
            
            <textarea
              id="what"
              required
              value={what}
              onChange={(event) => setWhat(event.target.value)}
              placeholder="I want dark mode in the application."
              rows={5}
              className="w-full rounded-md border border-gray-300 p-3"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="why"
              className="mb-2 block text-lg font-medium"
            >
              Why do you want it?
            </label>
          
            <textarea
              id="why"
              required
              value={why}
              onChange={(event) => setWhy(event.target.value)}
              placeholder="Because I often use the application at night."
              rows={5}
              className="w-full rounded-md border border-gray-300 p-3"
            />
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="mx-auto block rounded-md bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {isSubmitting ? "Submitting..." : "Submit Request"}
          </button>

          {message && (
            <p className="mt-4 text-green-600">
              {message}
            </p>
          )}

          {error && (
            <p className="mt-4 text-red-600">
              {error}
            </p>
          )}
        </form>
      </div>
      <a
        href="http://localhost:3000/feature-requests"
        className="fixed right-6 bottom-6 rounded-md bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
        >
        Feature requests
      </a>
    </main>
  );
}
