import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="admin-login">
      <div className="admin-login-card">
        <Image src="/assets/logo.svg" alt="Farshore Talent" width={182} height={44} loading="eager" />
        <h1>Sign in to admin</h1>
        <Suspense><LoginForm /></Suspense>
      </div>
    </main>
  );
}
