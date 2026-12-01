import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getSessionCookieName, verifySessionToken } from "@/lib/auth-session";
import HomeClient from "./HomeClient";

export const dynamic = "force-dynamic";

export default async function Home() {
  const cookieStore = await cookies();

  const sessionToken = cookieStore.get(getSessionCookieName())?.value;

  if (sessionToken && verifySessionToken(sessionToken)) {
    redirect("/dashboard");
  }

  return <HomeClient />;
}
