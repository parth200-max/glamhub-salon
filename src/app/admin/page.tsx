import type { Metadata } from "next";
import { AdminDashboard } from "@/components/AdminDashboard";
import { getAdminAuthConfig, getServerAdminSession } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "GlamHub Management — Internal Salon Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const config = getAdminAuthConfig();
  const session = await getServerAdminSession();

  return (
    <AdminDashboard
      initialAuthenticated={Boolean(session)}
      mode={config.mode}
      isProductionAuthConfigured={config.isProductionAuthConfigured}
    />
  );
}
