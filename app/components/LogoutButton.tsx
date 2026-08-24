"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="fixed bottom-6 left-6 rounded bg-red-600 px-5 py-3 font-medium text-white hover:bg-red-700"
    >
      Log out
    </button>
  );
}
