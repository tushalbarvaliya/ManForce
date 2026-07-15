export type LeaveDataType = {
	type: string;
	description: string;
};

export const LeaveTypeList: LeaveDataType[] = [
	{ type: "NF", description: "This leave for national Holiday" },
	{ type: "GF", description: "This leave for national Holiday" },
	{ type: "BF", description: "This leave for national Holiday" },
	{ type: "NH", description: "This leave for national Holiday" },
];
