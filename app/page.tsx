import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { redirect } from "next/navigation";
import FeatureRequestForm from "./components/FeatureRequestForm";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen p-8">
      <div className="mx-auto max-w-2xl rounded-lg bg-gray-800 p-8 shadow">
        <h1 className="mb-8 text-3xl font-bold">
          Feature Request
        </h1>

        <FeatureRequestForm />
      </div>
    </main>
  );
}
