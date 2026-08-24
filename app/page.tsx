import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { redirect } from "next/navigation";
import FeatureRequestForm from "./components/FeatureRequestForm";
import LogoutButton from "./components/LogoutButton";
import Link from "next/link";


export default async function Home() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen p-8">
      <div className="flex items-center gap-3">
    {session.user.role === "ADMIN" && (
      <Link
        href="/admin"
        className="fixed top-6 right-6 rounded-lg bg-blue-600 px-5 py-3 font-medium text-sm text-white hover:bg-blue-700"
      >
        Admin Dashboard
      </Link>
    )}

    
  </div>
      <div className="mx-auto max-w-2xl rounded-lg bg-gray-800 p-8 shadow">
        <h1 className="mb-8 text-3xl font-bold text-white">
          Feature Request
        </h1>
        
        <FeatureRequestForm />
      </div>
      <LogoutButton />
    </main>
  );
}
