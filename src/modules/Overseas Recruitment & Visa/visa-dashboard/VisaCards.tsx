const VisaDashBoardCards = () => {
  return (
    <div className="flex flex-wrap gap-2">
        {systemMetrics.map((item)=>(
            <div className="bg-white dark:bg-muted/60 flex-1 shadow-md border py-4 space-y-2 px-2 rounded-xl min-w-40" key={item.title}>
                <h1 className="text-3xl font-mono">{item.value}</h1>
                <p className="text-sm font-mono uppercase">{item.title}</p>
                <p className="text-xs">{item.description}</p>
            </div>
        ))}
    </div>
  )
}

export default VisaDashBoardCards

const systemMetrics = [
  {
    title: "Active Visa Quota",
    value: "517",
    description: "MOI sponsored list",
  },
  {
    title: "In Visa Pipeline",
    value: "34",
    description: "Current period",
  },
  {
    title: "Entry Permit Pending",
    value: 8,
    description: "Awaiting MOI approval",
  },
  {
    title: "Attestation In Process",
    value: 5,
    description: "Documents at agency",
  },
  {
    title: "QID Expiring <30 Days",
    value: 14,
    description: "Renewal action needed",
  },
  {
    title: "Overstaying",
    value: 3,
    description: "Immediate action",
  },
];