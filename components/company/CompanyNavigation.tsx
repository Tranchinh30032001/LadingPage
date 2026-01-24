"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"

const navItems = [
  { id: "about", label: "About VAIX Vietnam" },
  { id: "message", label: "Message from the CEO" },
  { id: "corporate-info", label: "Corporate Information" },
  { id: "philosophy", label: "Our Philosophy" },
  { id: "tie-up", label: "Capital Tie-up with Systems Nakashima" },
  { id: "management-board", label: "Management Board" },
  { id: "contact", label: "Contact" },
]

export function CompanyNavigation() {
  const [activeSection, setActiveSection] = useState("")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        rootMargin: "-20% 0px -50% 0px",
      }
    )

    navItems.forEach((item) => {
      const element = document.getElementById(item.id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const element = document.getElementById(id)
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100, // Adjust for sticky header/offset
        behavior: "smooth",
      })
    }
  }

  return (
    <nav className="space-y-4 py-8">
      {navItems.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          onClick={(e) => handleClick(e, item.id)}
          className={cn(
            "block text-lg font-bold transition-colors hover:text-primary",
            activeSection === item.id
              ? "text-[oklch(0.577_0.245_150)]"
              : "text-muted-foreground"
          )}
        >
          {item.label}
        </a>
      ))}
    </nav>
  )
}
