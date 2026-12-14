import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/adminAuth";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Newsroom Login",
  description: "Secure editorial desk sign-in for The Bengal Meridian.",
};

export default async function AdminLoginPage() {
  const cookieStore = await cookies();
  if (
    await isValidAdminSession(
      cookieStore.get(ADMIN_SESSION_COOKIE)?.value
    )
  ) {
    redirect("/admin");
  }

  return <LoginForm />;
}
