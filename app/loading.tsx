import { LoaderIcon } from "lucide-react"
import Image from "next/image"
import { cn } from "@/lib/utils"

function Spinner({ className }: { className?: string }) {
  return (
    <LoaderIcon
      role="status"
      aria-label="Loading"
      className={cn("h-6 w-6 animate-spin text-gray-600", className)}
    />
  )
}

export default function Loading() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Image
        src="/assets/images/bodega-logo 1.png"
        alt="Loading"
        width={500}
        height={500}
        className="animate-pulse"
      />
      <Spinner />
    </div>
  )
}