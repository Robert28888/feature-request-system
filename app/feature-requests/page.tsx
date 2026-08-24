import { prisma } from "@/lib/prisma";
import { authOptions } from "@/auth";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import LogoutButton from "../components/LogoutButton";

export default async function FeatureRequestsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }
  const featureRequests = await prisma.featureRequest.findMany({
    orderBy: {
      createdAt: "desc",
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

            </article>
          ))}
        </div>
      </div>
      <LogoutButton />
    </main>
  );
}

