"use client"

import { motion } from "framer-motion"
import { Layers, BarChart3, Cloud, Type, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Project } from "@/lib/data"

const iconMap: Record<string, React.ElementType> = {
  Layers,
  BarChart3,
  Cloud,
  Type,
}

interface ProjectCardProps {
  project: Project
  index: number
  isSelected: boolean
  onSelect: (project: Project) => void
}

export function ProjectCard({
  project,
  index,
  isSelected,
  onSelect,
}: ProjectCardProps) {
  const Icon = iconMap[project.icon] || Layers
  const completedTasks = project.tasks.filter((t) => t.status === "done").length
  const totalTasks = project.tasks.length

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.3 + index * 0.08,
        type: "spring",
        stiffness: 300,
        damping: 25,
      }}
      onClick={() => onSelect(project)}
      className={cn(
        "glass glass-hover group relative w-full rounded-[28px] p-5 text-left transition-all",
        isSelected && "ring-2 ring-primary/50"
      )}
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      aria-pressed={isSelected}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-[14px]"
            style={{ backgroundColor: `${project.color}20`, color: project.color }}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">{project.name}</h3>
            <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
              {project.description}
            </p>
          </div>
        </div>
        <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
      </div>

      {/* Progress bar */}
      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {completedTasks}/{totalTasks} tasks
          </span>
          <span className="text-xs font-medium text-foreground">
            {project.progress}%
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-foreground/5">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: project.color }}
            initial={{ width: 0 }}
            animate={{ width: `${project.progress}%` }}
            transition={{ delay: 0.5 + index * 0.1, duration: 0.8, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Team avatars */}
      <div className="mt-3 flex items-center gap-1">
        {project.team.slice(0, 3).map((member, i) => (
          <div
            key={member.id}
            className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-background/60 text-[10px] font-semibold text-foreground"
            style={{
              backgroundColor: `${project.color}30`,
              marginLeft: i > 0 ? "-4px" : "0",
              zIndex: 3 - i,
            }}
          >
            {member.avatar}
          </div>
        ))}
        {project.team.length > 3 && (
          <span className="ml-1 text-xs text-muted-foreground">
            +{project.team.length - 3}
          </span>
        )}
      </div>
    </motion.button>
  )
}
