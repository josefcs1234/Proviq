import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/dashboard/sidebar";
import { authOptions } from "@/lib/auth";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session?.user) redirect("/login");
  const plan = ((session.user as any).plan ?? "FREE") as "FREE" | "PRO";

  return (
    <div className="flex min-h-screen">
      <div className="hidden lg:block">
        <Sidebar plan={plan} />
      </div>
      <main className="flex-1 p-4 lg:p-8">{children}</main>
    </div>
  );
}
