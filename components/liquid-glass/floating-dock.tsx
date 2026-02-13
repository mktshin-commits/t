"use client"

import { motion, AnimatePresence } from "framer-motion"
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  BarChart3,
  Settings,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "team", label: "Team", icon: Users },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
]

interface FloatingDockProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function FloatingDock({ activeTab, onTabChange }: FloatingDockProps) {
  return (
    <>
      {/* Desktop: Left sidebar dock */}
      <motion.nav
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.2 }}
        className="fixed left-4 top-1/2 z-50 hidden -translate-y-1/2 lg:flex"
      >
        <div className="glass-dock flex flex-col items-center gap-1 rounded-[28px] p-2 shadow-xl shadow-[hsl(var(--glass-shadow))]">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "group relative flex h-12 w-12 items-center justify-center rounded-full transition-colors",
                  isActive
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
              >
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      layoutId="dock-active-desktop"
                      className="absolute inset-0 rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </AnimatePresence>
                <Icon className="relative z-10 h-5 w-5" />
                {/* Tooltip */}
                <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-full bg-foreground/90 px-3 py-1.5 text-xs font-medium text-background opacity-0 transition-opacity group-hover:opacity-100">
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
      </motion.nav>

      {/* Mobile: Bottom floating dock */}
      <motion.nav
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.2 }}
        className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 lg:hidden"
      >
        <div className="glass-dock flex items-center gap-1 rounded-full p-2 shadow-xl shadow-[hsl(var(--glass-shadow))]">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "relative flex h-11 w-11 items-center justify-center rounded-full transition-colors",
                  isActive
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
              >
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      layoutId="dock-active-mobile"
                      className="absolute inset-0 rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </AnimatePresence>
                <Icon className="relative z-10 h-5 w-5" />
              </button>
            )
          })}
        </div>
      </motion.nav>
    </>
  )
}
