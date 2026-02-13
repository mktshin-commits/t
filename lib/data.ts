export interface TeamMember {
  id: string
  name: string
  role: string
  avatar: string
  status: "online" | "away" | "offline"
}

export interface Task {
  id: string
  title: string
  status: "backlog" | "in-progress" | "review" | "done"
  priority: "low" | "medium" | "high" | "urgent"
  assignee: TeamMember
  dueDate: string
  tags: string[]
}

export interface Project {
  id: string
  name: string
  description: string
  progress: number
  status: "active" | "paused" | "completed"
  tasks: Task[]
  team: TeamMember[]
  color: string
  icon: string
  createdAt: string
  updatedAt: string
}

export interface Metric {
  label: string
  value: string
  change: number
  trend: number[]
}

export const teamMembers: TeamMember[] = [
  { id: "1", name: "Alex Chen", role: "Lead Engineer", avatar: "AC", status: "online" },
  { id: "2", name: "Sarah Kim", role: "Designer", avatar: "SK", status: "online" },
  { id: "3", name: "James Wright", role: "Backend Dev", avatar: "JW", status: "away" },
  { id: "4", name: "Maya Patel", role: "PM", avatar: "MP", status: "online" },
  { id: "5", name: "Liam Torres", role: "Frontend Dev", avatar: "LT", status: "offline" },
  { id: "6", name: "Ava Robinson", role: "QA Engineer", avatar: "AR", status: "online" },
]

export const projects: Project[] = [
  {
    id: "p1",
    name: "Spatial UI Kit",
    description: "Next-generation spatial computing interface components",
    progress: 72,
    status: "active",
    color: "hsl(215, 80%, 60%)",
    icon: "Layers",
    createdAt: "2025-11-01",
    updatedAt: "2026-02-12",
    team: [teamMembers[0], teamMembers[1], teamMembers[4]],
    tasks: [
      { id: "t1", title: "Glass material system", status: "done", priority: "high", assignee: teamMembers[0], dueDate: "2026-01-15", tags: ["core", "design"] },
      { id: "t2", title: "Floating panel animations", status: "in-progress", priority: "high", assignee: teamMembers[4], dueDate: "2026-02-20", tags: ["animation"] },
      { id: "t3", title: "Adaptive layout engine", status: "in-progress", priority: "medium", assignee: teamMembers[0], dueDate: "2026-03-01", tags: ["core"] },
      { id: "t4", title: "Depth perception shadows", status: "review", priority: "medium", assignee: teamMembers[1], dueDate: "2026-02-18", tags: ["design"] },
      { id: "t5", title: "Touch target optimization", status: "backlog", priority: "low", assignee: teamMembers[4], dueDate: "2026-03-15", tags: ["accessibility"] },
    ],
  },
  {
    id: "p2",
    name: "Vision Analytics",
    description: "Real-time data visualization with immersive charts",
    progress: 45,
    status: "active",
    color: "hsl(175, 60%, 50%)",
    icon: "BarChart3",
    createdAt: "2025-12-10",
    updatedAt: "2026-02-11",
    team: [teamMembers[2], teamMembers[3], teamMembers[5]],
    tasks: [
      { id: "t6", title: "3D chart renderer", status: "in-progress", priority: "urgent", assignee: teamMembers[2], dueDate: "2026-02-25", tags: ["core", "3d"] },
      { id: "t7", title: "Real-time data pipeline", status: "in-progress", priority: "high", assignee: teamMembers[2], dueDate: "2026-03-05", tags: ["backend"] },
      { id: "t8", title: "Dashboard templates", status: "backlog", priority: "medium", assignee: teamMembers[3], dueDate: "2026-03-20", tags: ["design"] },
      { id: "t9", title: "Export to PDF/PNG", status: "backlog", priority: "low", assignee: teamMembers[5], dueDate: "2026-04-01", tags: ["feature"] },
    ],
  },
  {
    id: "p3",
    name: "CloudSync Pro",
    description: "Seamless cross-device synchronization platform",
    progress: 91,
    status: "active",
    color: "hsl(260, 50%, 65%)",
    icon: "Cloud",
    createdAt: "2025-09-15",
    updatedAt: "2026-02-13",
    team: [teamMembers[0], teamMembers[2], teamMembers[3]],
    tasks: [
      { id: "t10", title: "Conflict resolution engine", status: "done", priority: "urgent", assignee: teamMembers[2], dueDate: "2026-01-10", tags: ["core"] },
      { id: "t11", title: "Offline mode", status: "done", priority: "high", assignee: teamMembers[0], dueDate: "2026-01-25", tags: ["feature"] },
      { id: "t12", title: "E2E encryption", status: "done", priority: "urgent", assignee: teamMembers[2], dueDate: "2026-02-05", tags: ["security"] },
      { id: "t13", title: "Performance audit", status: "review", priority: "medium", assignee: teamMembers[5], dueDate: "2026-02-15", tags: ["ops"] },
    ],
  },
  {
    id: "p4",
    name: "NeuroType",
    description: "AI-powered adaptive typography system",
    progress: 28,
    status: "active",
    color: "hsl(340, 65%, 60%)",
    icon: "Type",
    createdAt: "2026-01-05",
    updatedAt: "2026-02-10",
    team: [teamMembers[1], teamMembers[3], teamMembers[4]],
    tasks: [
      { id: "t14", title: "Font analysis ML model", status: "in-progress", priority: "high", assignee: teamMembers[4], dueDate: "2026-03-10", tags: ["ai", "core"] },
      { id: "t15", title: "Dynamic weight adjustment", status: "backlog", priority: "medium", assignee: teamMembers[1], dueDate: "2026-03-25", tags: ["feature"] },
      { id: "t16", title: "Accessibility scoring", status: "backlog", priority: "high", assignee: teamMembers[3], dueDate: "2026-04-05", tags: ["accessibility"] },
    ],
  },
]

export const metrics: Metric[] = [
  { label: "Active Projects", value: "4", change: 12.5, trend: [2, 3, 2, 4, 3, 4] },
  { label: "Total Tasks", value: "16", change: -5.2, trend: [12, 14, 18, 15, 17, 16] },
  { label: "Team Members", value: "6", change: 20.0, trend: [3, 4, 4, 5, 5, 6] },
  { label: "Completion Rate", value: "68%", change: 8.3, trend: [52, 55, 60, 58, 65, 68] },
]

export const weeklyActivity = [
  { day: "Mon", tasks: 8, completed: 5 },
  { day: "Tue", tasks: 12, completed: 9 },
  { day: "Wed", tasks: 6, completed: 4 },
  { day: "Thu", tasks: 14, completed: 11 },
  { day: "Fri", tasks: 10, completed: 8 },
  { day: "Sat", tasks: 4, completed: 3 },
  { day: "Sun", tasks: 2, completed: 2 },
]
