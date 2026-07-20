const AdminDashboardCards = () => {
  return (
    <div className="flex flex-wrap gap-2">
        {systemMetrics.map((item)=>(
            <div className="bg-white dark:bg-muted/60 flex-1 border-2 border-black dark:border-white shadow-sm py-4 space-y-2 px-2 rounded-xl min-w-40" key={item.title}>
                <h1 className="text-3xl font-mono">{item.value}</h1>
                <p className="text-xs font-mono">{item.title}</p>
                <p className="text-xs">{item.description}</p>
            </div>
        ))}
    </div>
  )
}

export default AdminDashboardCards

const systemMetrics = [
  {
    title: "System Uptime",
    value: "99.94%",
    description: "Last 30 days (target: 99.9%)",
  },
  {
    title: "Avg. Page Load",
    value: "1.8s",
    description: "Target: <3 seconds ✓",
  },
  {
    title: "Active Users Now",
    value: 342,
    description: "Peak: 1,240 today",
  },
  {
    title: "Total Users",
    value: 72,
    description: "Across all roles",
  },
  {
    title: "Open Support Tickets",
    value: 3,
    description: "1 Critical · 2 High",
  },
  {
    title: "Warranty Remaining",
    value: "127 days",
    description: "180-day warranty period",
  },
];