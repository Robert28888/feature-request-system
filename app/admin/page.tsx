import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import LogoutButton from "../components/LogoutButton";
import DeleteRequestButton from "./DeleteRequestButton";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  if (session.user.role !== "ADMIN") {
    redirect("/feature-requests");
  }

  const featureRequests = await prisma.featureRequest.findMany({
    orderBy: {
      createdAt: "desc",
    },
     include: {
      _count: {
        select: {
          votes: true,
        },
      },
    },
  });

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-gray-400">
              Manage feature requests
            </p>
          </div>

          <LogoutButton />
        </div>

        <div className="mt-8 space-y-6">
          {featureRequests.map((featureRequest) => (
            <article
              key={featureRequest.id}
              className="rounded-2xl bg-gray-800 p-6 shadow"
            >
              <div className="flex items-start justify-between">
                <h2 className="text-xl font-semibold text-white">
                  Feature Request
                </h2>

                <span className="rounded bg-blue-600 px-3 py-1 text-sm text-white">
                  {featureRequest.id}
                </span>
              </div>

              <div className="mt-5">
                <p className="font-semibold text-gray-400">
                  What:
                </p>

                <p className="mt-1 text-white">
                  {featureRequest.request}
                </p>
              </div>

              <div className="mt-4">
                <p className="font-semibold text-gray-400">
                  Why:
                </p>

                <p className="mt-1 text-white">
                  {featureRequest.reason}
                </p>
              </div>

              <p className="mt-5 border-t border-gray-700 pt-4 text-sm text-gray-500">
                Submitted:{" "}
                {featureRequest.createdAt.toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <p className="mt-4 text-sm text-gray-400">
                  👍 {featureRequest._count.votes}{" "}
                  {featureRequest._count.votes === 1 ? "vote" : "votes"}
                </p>

                <div className="mt-6 flex justify-end">
                  <DeleteRequestButton id={featureRequest.id} />
                </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
