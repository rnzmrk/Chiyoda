import { redirect } from "next/navigation"
import prisma from "@/lib/db"

export default async function Home() {
  // simulate loading delay (optional)
  await new Promise((res) => setTimeout(res, 2000))

  redirect("/Login")
}
