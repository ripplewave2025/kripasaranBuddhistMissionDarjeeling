"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import supabase from "@/lib/supabaseClient";
import type { Session, AuthChangeEvent } from "@supabase/supabase-js";

export default function Members() {
  const [session, setSession] = useState<Session | null>(null);
  const router = useRouter();

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }: { data: { session: Session | null } }) => {
      if (!mounted) return;
      if (!data.session) router.push("/login");
      else setSession(data.session);
    });

    const { data: sub } = supabase.auth.onAuthStateChange(
      (event: AuthChangeEvent, sess: Session | null) => {
        if (event === "SIGNED_OUT" || !sess) router.push("/login");
        else setSession(sess);
      }
    );

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [router]);

  if (!session) return null;

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-4xl px-4">
        <div className="bg-white rounded-2xl border shadow-sm p-6">
          <h1 className="text-2xl font-extrabold text-green-800">Welcome, {session.user.email}</h1>
          <p className="text-gray-600 mt-2">
            Private area for staff/supporters. Add reports, photo uploads, newsletters, etc.
          </p>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <a className="p-4 border rounded-lg hover:bg-gray-50" href="/gallery">Manage Gallery</a>
            <a className="p-4 border rounded-lg hover:bg-gray-50" href="/donate">Update Donate Info</a>
          </div>

          <button
            className="mt-8 px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
            onClick={() => supabase.auth.signOut().then(() => router.push("/login"))}
          >
            Logout
          </button>
        </div>
      </div>
    </main>
  );
}
