import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { getMarketSnapshot } from "@/lib/market";
import MarketDashboard from "@/components/MarketDashboard";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const initialSnapshot = getMarketSnapshot();

  return <MarketDashboard user={session} initialSnapshot={initialSnapshot} />;
}
