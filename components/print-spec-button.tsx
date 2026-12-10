"use client"

import { Printer } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PrintSpecButton() {
  return (
    <Button
      type="button"
      onClick={() => window.print()}
      className="bg-amber-500 hover:bg-amber-600 text-black font-semibold text-base px-6 py-3 h-auto print:hidden"
    >
      <Printer className="mr-2 h-5 w-5" />
      Print / Save as PDF
    </Button>
  )
}
