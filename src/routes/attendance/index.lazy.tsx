import { createLazyFileRoute } from "@tanstack/react-router";

import AttendanceReport from "@/modules/leavesReport/Leavereport";

export const Route = createLazyFileRoute("/attendance/")({
	component: AttendanceReport,
});
