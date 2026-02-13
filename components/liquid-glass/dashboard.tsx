"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  Bell,
  Sun,
  Moon,
  FolderKanban,
  Users as UsersIcon,
  BarChart3,
  Settings,
} from "lucide-react"
import { useTheme } from "next-themes"

import { MeshBackground } from "./mesh-background"
import { FloatingDock } from "./floating-dock"
import { MetricCard } from "./metric-card"
import { ProjectCard } from "./project-card"
import { ActivityChart } from "./activity-chart"
import { TeamGrid } from "./team-grid"
import { DetailPanel } from "./detail-panel"

import { metrics, projects, type Project } from "@/lib/data"

function Header() {
  const { theme, setTheme } = useTheme()

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="flex flex-wrap items-center justify-between gap-4"
    >
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground lg:text-3xl">
          Dashboard
        </h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Welcome back. Here{"'"}s your project overview.
        </p>
      </div>
      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="glass-input hidden items-center gap-2 rounded-full px-4 py-2 sm:flex">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="w-40 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            aria-label="Search projects and tasks"
          />
        </div>
        {/* Notifications */}
        <button
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-foreground/5 text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
          aria-label="Notifications"
        >
          <Bell className="h-4.5 w-4.5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
        </button>
        {/* Theme toggle */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground/5 text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun className="h-4.5 w-4.5" />
          ) : (
            <Moon className="h-4.5 w-4.5" />
          )}
        </button>
      </div>
    </motion.header>
  )
}

function DashboardView({
  onProjectSelect,
  selectedProject,
}: {
  onProjectSelect: (project: Project) => void
  selectedProject: Project | null
}) {
  return (
    <div className="flex flex-col gap-6">
      {/* Metrics Bento Grid */}
      <section aria-label="Key metrics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric, i) => (
            <MetricCard key={metric.label} metric={metric} index={i} />
          ))}
        </div>
      </section>

      {/* Main content grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Projects list */}
        <section className="lg:col-span-2" aria-label="Projects">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mb-3 flex items-center justify-between"
          >
            <h2 className="text-sm font-semibold text-foreground">Projects</h2>
            <span className="text-xs text-muted-foreground">
              {projects.length} active
            </span>
          </motion.div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                isSelected={selectedProject?.id === project.id}
                onSelect={onProjectSelect}
              />
            ))}
          </div>
        </section>

        {/* Right column */}
        <aside className="flex flex-col gap-6">
          <TeamGrid />
        </aside>
      </div>

      {/* Activity chart */}
      <section aria-label="Weekly activity">
        <ActivityChart />
      </section>
    </div>
  )
}

function PlaceholderView({
  title,
  icon: Icon,
}: {
  title: string
  icon: React.ElementType
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="glass flex h-[60vh] flex-col items-center justify-center gap-4 rounded-[32px]"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-[20px] bg-primary/10 text-primary">
        <Icon className="h-8 w-8" />
      </div>
      <div className="text-center">
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          This section is coming soon.
        </p>
      </div>
    </motion.div>
  )
}

export function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <div className="relative min-h-screen">
      <MeshBackground />

      <FloatingDock activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main content area */}
      <main className="min-h-screen pb-24 pl-4 pr-4 pt-6 lg:pb-6 lg:pl-24 lg:pr-6">
        <div className="mx-auto max-w-7xl">
          <Header />

          <div className="mt-6">
            <AnimatePresence mode="wait">
              {activeTab === "dashboard" && (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <DashboardView
                    onProjectSelect={setSelectedProject}
                    selectedProject={selectedProject}
                  />
                </motion.div>
              )}
              {activeTab === "projects" && (
                <motion.div
                  key="projects"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <PlaceholderView title="Projects" icon={FolderKanban} />
                </motion.div>
              )}
              {activeTab === "team" && (
                <motion.div
                  key="team"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <PlaceholderView title="Team" icon={UsersIcon} />
                </motion.div>
              )}
              {activeTab === "analytics" && (
                <motion.div
                  key="analytics"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <PlaceholderView title="Analytics" icon={BarChart3} />
                </motion.div>
              )}
              {activeTab === "settings" && (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <PlaceholderView title="Settings" icon={Settings} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Detail panel */}
      <DetailPanel
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}
