"use client"

import { motion, AnimatePresence } from "framer-motion"
import {
  X,
  Clock,
  CheckCircle2,
  Circle,
  AlertCircle,
  Eye,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { Project, Task } from "@/lib/data"

const statusConfig: Record<
  Task["status"],
  { label: string; icon: React.ElementType; color: string }
> = {
  backlog: { label: "Backlog", icon: Circle, color: "text-muted-foreground" },
  "in-progress": { label: "In Progress", icon: Clock, color: "text-primary" },
  review: { label: "Review", icon: Eye, color: "text-chart-5" },
  done: { label: "Done", icon: CheckCircle2, color: "text-accent" },
}

const priorityConfig: Record<Task["priority"], { label: string; color: string }> = {
  low: { label: "Low", color: "bg-muted text-muted-foreground" },
  medium: { label: "Medium", color: "bg-primary/15 text-primary" },
  high: { label: "High", color: "bg-chart-5/15 text-chart-5" },
  urgent: { label: "Urgent", color: "bg-destructive/15 text-destructive" },
}

interface DetailPanelProps {
  project: Project | null
  onClose: () => void
}

function TaskRow({ task }: { task: Task }) {
  const status = statusConfig[task.status]
  const priority = priorityConfig[task.priority]
  const StatusIcon = status.icon

  return (
    <motion.div
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      className="group flex items-center gap-3 rounded-[16px] p-3 transition-colors hover:bg-foreground/[0.03]"
    >
      <StatusIcon className={cn("h-4 w-4 flex-shrink-0", status.color)} />
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "truncate text-sm font-medium text-foreground",
            task.status === "done" && "line-through opacity-60"
          )}
        >
          {task.title}
        </p>
        <div className="mt-1 flex items-center gap-2">
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-medium",
              priority.color
            )}
          >
            {priority.label}
          </span>
          {task.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-foreground/5 px-2 py-0.5 text-[10px] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-shrink-0 items-center gap-2">
        <div
          className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground/5 text-[9px] font-semibold text-foreground"
          title={task.assignee.name}
        >
          {task.assignee.avatar}
        </div>
      </div>
    </motion.div>
  )
}

export function DetailPanel({ project, onClose }: DetailPanelProps) {
  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop for mobile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-background/40 backdrop-blur-sm lg:hidden"
            onClick={onClose}
          />
          <motion.div
            layoutId={`project-panel-${project.id}`}
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-lg overflow-y-auto lg:right-4 lg:top-4 lg:h-[calc(100%-2rem)] lg:rounded-[32px]"
          >
            <div className="glass h-full lg:rounded-[32px] lg:shadow-2xl lg:shadow-[hsl(var(--glass-shadow))]">
              {/* Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-foreground/5 p-6">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-[14px]"
                    style={{
                      backgroundColor: `${project.color}20`,
                      color: project.color,
                    }}
                  >
                    <AlertCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      {project.name}
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      {project.description}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground/5 text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
                  aria-label="Close detail panel"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3 p-6">
                <div className="rounded-[16px] bg-foreground/[0.03] p-3 text-center">
                  <p className="text-xl font-semibold text-foreground">
                    {project.progress}%
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Progress
                  </p>
                </div>
                <div className="rounded-[16px] bg-foreground/[0.03] p-3 text-center">
                  <p className="text-xl font-semibold text-foreground">
                    {project.tasks.length}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Tasks
                  </p>
                </div>
                <div className="rounded-[16px] bg-foreground/[0.03] p-3 text-center">
                  <p className="text-xl font-semibold text-foreground">
                    {project.team.length}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Members
                  </p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="px-6 pb-4">
                <div className="h-2 overflow-hidden rounded-full bg-foreground/5">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: project.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${project.progress}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </div>

              {/* Team */}
              <div className="px-6 pb-4">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Team
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.team.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center gap-2 rounded-full bg-foreground/[0.03] px-3 py-1.5"
                    >
                      <div
                        className="flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-semibold text-foreground"
                        style={{ backgroundColor: `${project.color}30` }}
                      >
                        {member.avatar}
                      </div>
                      <span className="text-xs text-foreground">{member.name}</span>
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          member.status === "online"
                            ? "bg-accent"
                            : member.status === "away"
                              ? "bg-chart-5"
                              : "bg-muted-foreground"
                        )}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Tasks */}
              <div className="px-6 pb-6">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Tasks
                </h3>
                <div className="flex flex-col gap-1">
                  {project.tasks.map((task) => (
                    <TaskRow key={task.id} task={task} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
