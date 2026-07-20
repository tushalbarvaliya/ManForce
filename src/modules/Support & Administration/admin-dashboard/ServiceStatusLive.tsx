import { SectionTitle } from "@/components/system/SectionTitle";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const ServiceStatusLive = () => {
	return (
		<div>
			<SectionTitle>Service Status — Live</SectionTitle>
			<Table>
                <TableHeader className="bg-muted/60">
                    <TableRow>
                        <TableHead>Service / Component</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Response Time</TableHead>
                        <TableHead>CPU %</TableHead>
                        <TableHead>Memory %</TableHead>
                        <TableHead>Last Checked</TableHead>
                        <TableHead>Notes</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {serviceStatusData.map((item)=>(
                        <TableRow key={item.service}>
                            <TableCell>{item.service}</TableCell>
                            <TableCell>{item.status}</TableCell>
                            <TableCell>{item.responseTime}</TableCell>
                            <TableCell>{item.cpu}</TableCell>
                            <TableCell>{item.memory}</TableCell>
                            <TableCell>{item.lastChecked}</TableCell>
                            <TableCell>{item.notes}</TableCell>

                        </TableRow>
                    ))}
                </TableBody>
            </Table>
		</div>
	);
};

export default ServiceStatusLive;

const serviceStatusData = [
	{
		service: "Web Application (Frontend)",
		status: "Online",
		responseTime: "1.4s",
		cpu: 32,
		memory: 45,
		lastChecked: "Just now",
		notes: null,
	},
	{
		service: "API Server (Backend)",
		status: "Online",
		responseTime: "0.8s",
		cpu: 28,
		memory: 52,
		lastChecked: "Just now",
		notes: null,
	},
	{
		service: "Database Server",
		status: "Online",
		responseTime: "0.2s",
		cpu: 41,
		memory: 68,
		lastChecked: "Just now",
		notes: "100K profiles supported",
	},
	{
		service: "Email / Notification Service",
		status: "Online",
		responseTime: null,
		cpu: 12,
		memory: 22,
		lastChecked: "Just now",
		notes: "2 delivery failures today",
	},
	{
		service: "File Storage / Document Server",
		status: "Online",
		responseTime: "0.4s",
		cpu: 18,
		memory: 34,
		lastChecked: "Just now",
		notes: null,
	},
	{
		service: "Background Job Scheduler (Reports)",
		status: "Online",
		responseTime: "<30s reports",
		cpu: 15,
		memory: 28,
		lastChecked: "Just now",
		notes: "Running as background — no impact on UI",
	},
	{
		service: "Integration Middleware",
		status: "Degraded",
		responseTime: "3.2s",
		cpu: 55,
		memory: 71,
		lastChecked: "Just now",
		notes: "QD-SBG client portal slow response",
	},
	{
		service: "Backup Service",
		status: "Online",
		responseTime: null,
		cpu: null,
		memory: null,
		lastChecked: "03:00 AM",
		notes: "Last backup: 12-Feb-26 03:00",
	},
];
