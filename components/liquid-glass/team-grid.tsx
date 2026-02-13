"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { teamMembers } from "@/lib/data"

export function TeamGrid() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, type: "spring", stiffness: 300, damping: 25 }}
      className="glass rounded-[32px] p-6"
    >
      <h3 className="mb-4 text-sm font-semibold text-foreground">Team</h3>
      <div className="flex flex-col gap-3">
        {teamMembers.map((member, i) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 + i * 0.05 }}
            className="flex items-center gap-3"
          >
            <div className="relative">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {member.avatar}
              </div>
              <span
                className={cn(
                  "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background",
                  member.status === "online"
                    ? "bg-accent"
                    : member.status === "away"
                      ? "bg-chart-5"
                      : "bg-muted-foreground"
                )}
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">
                {member.name}
              </p>
              <p className="text-xs text-muted-foreground">{member.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
