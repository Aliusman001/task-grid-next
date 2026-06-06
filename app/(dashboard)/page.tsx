import { redirect } from "next/navigation";

// This file must exist to satisfy the (dashboard) layout group at "/",
// but we redirect to /dashboard where the actual content lives.
export default function DashboardIndexPage() {
  redirect("/dashboard");
}
