import { prisma } from "@/lib/prisma";
import { authOptions } from "@/auth";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import LogoutButton from "../components/LogoutButton";
import VoteButton from "./VoteButton";
import CommentsList from "./CommentsList";

export default async function FeatureRequestsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const userId = session.user.id;

  const featureRequests = await prisma.featureRequest.findMany({
    orderBy: {
      createdAt: "desc",
    },
      include: {
        _count: {
          select: {
            votes: true,
            comments: true,
          },
        },
        votes: {
          where: {
            userId,
        },
        select: {
          userId: true,
        },
      },
      comments: {
        orderBy: {
          createdAt: "asc",
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
    },
  });
  
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-white">
          Feature Requests
        </h1>
        <div className="mt-8 space-y-6">
          {featureRequests.map((featureRequest) => (
            <article
              key={featureRequest.id}
              className="rounded-2xl bg-gray-800 p-6 shadow-sm"
            >
              <h2 className="text-xl font-semibold text-white">
                Feature Request
              </h2>

              <div className="mt-5">
                <p className="font-semibold text-gray-500">What:</p>
                <p className="mt-1">{featureRequest.request}</p>
              </div>

              <div className="mt-4">
                <p className="font-semibold text-gray-500">Why:</p>
                <p className="mt-1">{featureRequest.reason}</p>
              </div>

              <p className="mt-5 border-t pt-4 text-sm text-gray-500">
                Submitted:{" "}
                {featureRequest.createdAt.toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <div className="mt-4 flex items-center justify-between">
        
              <VoteButton
                requestId={featureRequest.id}
                initialVotes={featureRequest._count.votes}
                initialVoted={featureRequest.votes.length > 0}
              />
            </div>
            <div className="mt-6 border-t border-gray-700 pt-6">
                <CommentsList
                  requestId={featureRequest.id}
                  comments={featureRequest.comments}
                  currentUserId={session.user.id}
                  isAdmin={session.user.role === "ADMIN"}
                />
            </div>
            </article>
          ))}
        </div>
      </div>
      <LogoutButton />
    </main>
  );
}

