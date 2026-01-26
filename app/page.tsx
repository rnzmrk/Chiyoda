import prisma from "@/lib/db";
import Dashboard from "@/components/dashboard/home";


export default async function Home() {
  return (
    <main>
      <Dashboard />
    </main>
  );
}
