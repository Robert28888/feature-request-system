import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import LogoutButton from "../components/LogoutButton";
import DeleteRequestButton from "./DeleteRequestButton";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  // Must be logged in
  if (!session) {
    redirect("/login");
  }

  // Must be an admin
  if (session.user.role !== "ADMIN") {
    redirect("/feature-requests");
  }

  const [
    totalUsers,
    totalRequests,
    totalComments,
    totalVotes,
    recentRequests,
    recentComments,
  ] = await Promise.all([
    prisma.user.count(),

    prisma.featureRequest.count(),

    prisma.comment.count(),

    prisma.vote.count(),

    prisma.featureRequest.findMany({
      take: 5,
      orderBy: {
        createdAt: "desc",
      },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
        _count: {
          select: {
            votes: true,
            comments: true,
          },
        },
      },
    }),

    prisma.comment.findMany({
      take: 5,
      orderBy: {
        createdAt: "desc",
      },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
        request: {
          select: {
            id: true,
            request: true,
          },
        },
      },
    }),
  ]);

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-gray-400">
              Manage your feature request system
            </p>
          </div>

          <LogoutButton />
        </div>

        {/* Statistics */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl bg-gray-800 p-6">
            <p className="text-sm text-gray-400">
              Users
            </p>

            <p className="mt-2 text-3xl font-bold text-white">
              {totalUsers}
            </p>
          </div>

          <div className="rounded-2xl bg-gray-800 p-6">
            <p className="text-sm text-gray-400">
              Feature Requests
            </p>

            <p className="mt-2 text-3xl font-bold text-white">
              {totalRequests}
            </p>
          </div>

          <div className="rounded-2xl bg-gray-800 p-6">
            <p className="text-sm text-gray-400">
              Comments
            </p>

            <p className="mt-2 text-3xl font-bold text-white">
              {totalComments}
            </p>
          </div>

          <div className="rounded-2xl bg-gray-800 p-6">
            <p className="text-sm text-gray-400">
              Votes
            </p>

            <p className="mt-2 text-3xl font-bold text-white">
              {totalVotes}
            </p>
          </div>

        </div>

        {/* Recent Requests */}
        <section className="mt-10">
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-white">
              Recent Feature Requests
            </h2>

            <p className="mt-1 text-gray-400">
              The latest requests submitted by users
            </p>
          </div>

          <div className="space-y-4">
            {recentRequests.map((featureRequest) => (
              <article
                key={featureRequest.id}
                className="rounded-2xl bg-gray-800 p-6 shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {featureRequest.request}
                    </h3>

                    <p className="mt-2 text-gray-400">
                      {featureRequest.reason}
                    </p>
                  </div>

                  <span className="rounded bg-blue-600 px-3 py-1 text-sm text-white">
                    #{featureRequest.id}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-400">
                  <span>
                    👤{" "}
                    {featureRequest.user.name ||
                      featureRequest.user.email ||
                      "Unknown user"}
                  </span>

                  <span>
                    👍 {featureRequest._count.votes}{" "}
                    {featureRequest._count.votes === 1
                      ? "vote"
                      : "votes"}
                  </span>

                  <span>
                    💬 {featureRequest._count.comments}{" "}
                    {featureRequest._count.comments === 1
                      ? "comment"
                      : "comments"}
                  </span>

                  <span>
                    {featureRequest.createdAt.toLocaleDateString(
                      "en-GB",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }
                    )}
                  </span>
                </div>

                <div className="mt-5 flex justify-end">
                  <DeleteRequestButton
                    id={featureRequest.id}
                  />
                </div>
              </article>
            ))}

            {recentRequests.length === 0 && (
              <div className="rounded-2xl bg-gray-800 p-6 text-gray-400">
                No feature requests yet.
              </div>
            )}
          </div>
        </section>

        {/* Recent Comments */}
        <section className="mt-10">
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-white">
              Recent Comments
            </h2>

            <p className="mt-1 text-gray-400">
              Latest activity from your users
            </p>
          </div>

          <div className="space-y-4">
            {recentComments.map((comment) => (
              <article
                key={comment.id}
                className="rounded-2xl bg-gray-800 p-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="font-semibold text-white">
                    {comment.user.name ||
                      comment.user.email ||
                      "Unknown user"}
                  </p>

                  <span className="text-sm text-gray-500">
                    {comment.createdAt.toLocaleDateString(
                      "en-GB"
                    )}
                  </span>
                </div>

                <p className="mt-3 text-gray-300">
                  {comment.content}
                </p>

                <p className="mt-3 text-sm text-gray-500">
                  On request #{comment.request.id}:{" "}
                  {comment.request.request}
                </p>
              </article>
            ))}

            {recentComments.length === 0 && (
              <div className="rounded-2xl bg-gray-800 p-6 text-gray-400">
                No comments yet.
              </div>
            )}
          </div>
        </section>

      </div>
    </main>
  );
}
