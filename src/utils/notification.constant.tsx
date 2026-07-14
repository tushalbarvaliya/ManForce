import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import type { ReactNode } from "react";

interface NotificationType {
	id: number;
	title: string;
	description: string;
	time: string;
	unread: boolean;
	icon: ReactNode;
}

export const notifications: NotificationType[] = [
  {
    id: 1,
    title: "New Client Request",
    description: "John Doe submitted a new service request.",
    time: "2 min ago",
    unread: true,
    icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
  },
  {
    id: 2,
    title: "Payment Received",
    description: "Invoice #1024 has been paid successfully.",
    time: "15 min ago",
    unread: true,
    icon: <Info className="h-5 w-5 text-blue-500" />,
  },
  {
    id: 3,
    title: "System Alert",
    description: "Scheduled maintenance starts at 11:00 PM.",
    time: "1 hour ago",
    unread: false,
    icon: <AlertCircle className="h-5 w-5 text-orange-500" />,
  },
];
