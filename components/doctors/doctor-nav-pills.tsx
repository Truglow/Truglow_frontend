"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

export interface DoctorNavItem {
  id: string
  label: string
}

interface DoctorNavPillsProps {
  items: DoctorNavItem[]
}

export function DoctorNavPills({ items }: DoctorNavPillsProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "")

  const handleScrollTo = (id: string) => {
    setActiveId(id)
    const target = document.getElementById(id)
    if (!target) return

    const header = document.querySelector("header")
    const headerHeight = header ? header.getBoundingClientRect().height : 96
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: "smooth",
    })

    if (window.history?.replaceState) {
      window.history.replaceState(null, "", `#${id}`)
    }
  }

  return (
    <nav
      aria-label="Jump to doctor profile or recommendation guide"
      className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto sm:flex-wrap sm:justify-center pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {items.map((item) => {
        const isSelected = activeId === item.id
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleScrollTo(item.id)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap",
              isSelected
                ? "bg-[#4B3024] text-[#FAF8F3] border-[#4B3024]"
                : "bg-transparent text-[#4B3024] border-[#CBB69D] hover:border-[#4B3024] hover:bg-[#F1E3D0]/60"
            )}
          >
            {item.label}
          </button>
        )
      })}
    </nav>
  )
}
