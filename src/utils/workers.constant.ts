export type WorkDataType = {
	id: number | string;
	personalInfo: {
		firstName: string;
		photo: string;
		lastName: string;
		email: string;
		phoneNumber: string;
		panNumber: string;
		aadharCardNumber: string;
		residentialAddress: string;
		state: string;
		nationality: string;
		passPortNumber: string;
	};
	professionalInfo: {
		experience: string;
		skills: string[];
		specialization: string[];
		availability: string;
		company: string;
		jobTitle: string;
		cv: string;
		status: string;
	};
	visaInfo: {
		passportNumber: string;
		visa: {
			contry: string;
			duration: string;
			issueDate: string;
			expiryDate: string;
			image: string;
		}[];
	};
	documents: {
		docName: string;
		docBase64: string;
		docExtention: string;
	}[];
};

export const workerData: WorkDataType[] = [
	{
		id: 1,
		personalInfo: {
			firstName: "Rahul",
			lastName: "Patel",
			photo: "https://i.pravatar.cc/300?img=1",
			email: "rahul.patel@example.com",
			phoneNumber: "9876543210",
			panNumber: "ABCDE1234F",
			aadharCardNumber: "123412341234",
			residentialAddress: "12 SG Highway, Ahmedabad",
			state: "Gujarat",
			nationality: "Indian",
			passPortNumber: "P1234567",
		},
		professionalInfo: {
			experience: "5 Years",
			skills: ["Welding", "Fabrication", "Safety"],
			specialization: ["Industrial"],
			availability: "Available",
			company: "L&T Construction",
			jobTitle: "Welder",
			cv: "/mock/cv/rahul-patel.pdf",
			status: "Approved",
		},
		visaInfo: {
			passportNumber: "P1234567",
			visa: [
				{
					contry: "UAE",
					duration: "2 Years",
					issueDate: "2024-01-15",
					expiryDate: "2026-01-14",
					image: "/mock/visa/uae-rahul.png",
				},
			],
		},
		documents: [
			{
				docName: "Passport",
				docBase64: "passport-base64-1",
				docExtention: "pdf",
			},
			{
				docName: "Aadhar Card",
				docBase64: "aadhar-base64-1",
				docExtention: "pdf",
			},
			{
				docName: "PAN Card",
				docBase64: "pan-base64-1",
				docExtention: "pdf",
			},
		],
	},

	{
		id: 2,
		personalInfo: {
			firstName: "Amit",
			lastName: "Sharma",
			photo: "https://i.pravatar.cc/300?img=2",
			email: "amit.sharma@example.com",
			phoneNumber: "9876543211",
			panNumber: "FGHIJ5678K",
			aadharCardNumber: "234523452345",
			residentialAddress: "45 Ring Road, Surat",
			state: "Gujarat",
			nationality: "Indian",
			passPortNumber: "P2234567",
		},
		professionalInfo: {
			experience: "7 Years",
			skills: ["Electrical", "Maintenance", "PLC"],
			specialization: ["Commercial", "Industrial"],
			availability: "Busy",
			company: "Tata Projects",
			jobTitle: "Electrician",
			cv: "/mock/cv/amit-sharma.pdf",
			status: "Pending",
		},
		visaInfo: {
			passportNumber: "P2234567",
			visa: [
				{
					contry: "Saudi Arabia",
					duration: "1 Year",
					issueDate: "2025-02-01",
					expiryDate: "2026-02-01",
					image: "/mock/visa/saudi-amit.png",
				},
			],
		},
		documents: [
			{
				docName: "Passport",
				docBase64: "passport-base64-2",
				docExtention: "pdf",
			},
			{
				docName: "Driving License",
				docBase64: "license-base64-2",
				docExtention: "pdf",
			},
		],
	},

	{
		id: 3,
		personalInfo: {
			firstName: "Vikram",
			lastName: "Singh",
			photo: "https://i.pravatar.cc/300?img=3",
			email: "vikram.singh@example.com",
			phoneNumber: "9876543212",
			panNumber: "LMNOP9012Q",
			aadharCardNumber: "345634563456",
			residentialAddress: "90 Civil Lines, Jaipur",
			state: "Rajasthan",
			nationality: "Indian",
			passPortNumber: "P3234567",
		},
		professionalInfo: {
			experience: "10 Years",
			skills: ["Plumbing", "Pipe Fitting", "Safety"],
			specialization: ["Oil & Gas"],
			availability: "Available",
			company: "Reliance Industries",
			jobTitle: "Pipe Fitter",
			cv: "/mock/cv/vikram-singh.pdf",
			status: "Approved",
		},
		visaInfo: {
			passportNumber: "P3234567",
			visa: [
				{
					contry: "Qatar",
					duration: "2 Years",
					issueDate: "2023-06-20",
					expiryDate: "2025-06-19",
					image: "/mock/visa/qatar-vikram.png",
				},
				{
					contry: "Oman",
					duration: "1 Year",
					issueDate: "2025-01-10",
					expiryDate: "2026-01-09",
					image: "/mock/visa/oman-vikram.png",
				},
			],
		},
		documents: [
			{
				docName: "Passport",
				docBase64: "passport-base64-3",
				docExtention: "pdf",
			},
			{
				docName: "Experience Certificate",
				docBase64: "experience-base64-3",
				docExtention: "pdf",
			},
			{
				docName: "Medical Certificate",
				docBase64: "medical-base64-3",
				docExtention: "pdf",
			},
		],
	},

	{
		id: 4,
		personalInfo: {
			firstName: "Suresh",
			lastName: "Kumar",
			photo: "https://i.pravatar.cc/300?img=4",
			email: "suresh.kumar@example.com",
			phoneNumber: "9876543213",
			panNumber: "RSTUV3456W",
			aadharCardNumber: "456745674567",
			residentialAddress: "22 MG Road, Indore",
			state: "Madhya Pradesh",
			nationality: "Indian",
			passPortNumber: "P4234567",
		},
		professionalInfo: {
			experience: "4 Years",
			skills: ["Carpentry", "Wood Work", "Interior"],
			specialization: ["Residential"],
			availability: "Available",
			company: "Godrej Interiors",
			jobTitle: "Carpenter",
			cv: "/mock/cv/suresh-kumar.pdf",
			status: "Rejected",
		},
		visaInfo: {
			passportNumber: "P4234567",
			visa: [
				{
					contry: "Kuwait",
					duration: "3 Years",
					issueDate: "2022-11-15",
					expiryDate: "2025-11-14",
					image: "/mock/visa/kuwait-suresh.png",
				},
			],
		},
		documents: [
			{
				docName: "Passport",
				docBase64: "passport-base64-4",
				docExtention: "pdf",
			},
			{
				docName: "Aadhar Card",
				docBase64: "aadhar-base64-4",
				docExtention: "pdf",
			},
		],
	},

	{
		id: 5,
		personalInfo: {
			firstName: "Deepak",
			lastName: "Verma",
			photo: "https://i.pravatar.cc/300?img=5",
			email: "deepak.verma@example.com",
			phoneNumber: "9876543214",
			panNumber: "XYZAB7890C",
			aadharCardNumber: "567856785678",
			residentialAddress: "18 Sector 21, Noida",
			state: "Uttar Pradesh",
			nationality: "Indian",
			passPortNumber: "P5234567",
		},
		professionalInfo: {
			experience: "8 Years",
			skills: ["HVAC", "Mechanical", "Maintenance"],
			specialization: ["Commercial", "Industrial"],
			availability: "Busy",
			company: "Voltas Ltd.",
			jobTitle: "HVAC Technician",
			cv: "/mock/cv/deepak-verma.pdf",
			status: "Approved",
		},
		visaInfo: {
			passportNumber: "P5234567",
			visa: [
				{
					contry: "Bahrain",
					duration: "2 Years",
					issueDate: "2024-04-12",
					expiryDate: "2026-04-11",
					image: "/mock/visa/bahrain-deepak.png",
				},
			],
		},
		documents: [
			{
				docName: "Passport",
				docBase64: "passport-base64-5",
				docExtention: "pdf",
			},
			{
				docName: "Medical Certificate",
				docBase64: "medical-base64-5",
				docExtention: "pdf",
			},
			{
				docName: "Skill Certificate",
				docBase64: "skill-base64-5",
				docExtention: "pdf",
			},
		],
	},
	{
		id: 6,
		personalInfo: {
			firstName: "Rakesh",
			lastName: "Yadav",
			photo: "https://i.pravatar.cc/300?img=6",
			email: "rakesh.yadav@example.com",
			phoneNumber: "9876543215",
			panNumber: "PQRSX1234L",
			aadharCardNumber: "678967896789",
			residentialAddress: "14 Ashram Road, Ahmedabad",
			state: "Gujarat",
			nationality: "Indian",
			passPortNumber: "P6234567",
		},
		professionalInfo: {
			experience: "6 Years",
			skills: ["Scaffolding", "Safety", "Rigging"],
			specialization: ["Construction"],
			availability: "Available",
			company: "Shapoorji Pallonji",
			jobTitle: "Scaffolder",
			cv: "/mock/cv/rakesh-yadav.pdf",
			status: "Approved",
		},
		visaInfo: {
			passportNumber: "P6234567",
			visa: [
				{
					contry: "UAE",
					duration: "2 Years",
					issueDate: "2024-02-10",
					expiryDate: "2026-02-09",
					image: "/mock/visa/uae-rakesh.png",
				},
			],
		},
		documents: [
			{
				docName: "Passport",
				docBase64: "passport-base64-6",
				docExtention: "pdf",
			},
			{
				docName: "Scaffolding Certificate",
				docBase64: "certificate-base64-6",
				docExtention: "pdf",
			},
		],
	},

	{
		id: 7,
		personalInfo: {
			firstName: "Manoj",
			lastName: "Joshi",
			photo: "https://i.pravatar.cc/300?img=7",
			email: "manoj.joshi@example.com",
			phoneNumber: "9876543216",
			panNumber: "GHJKL5678M",
			aadharCardNumber: "789078907890",
			residentialAddress: "21 FC Road, Pune",
			state: "Maharashtra",
			nationality: "Indian",
			passPortNumber: "P7234567",
		},
		professionalInfo: {
			experience: "12 Years",
			skills: ["Civil Work", "Project Management", "AutoCAD"],
			specialization: ["Infrastructure"],
			availability: "Busy",
			company: "Afcons Infrastructure",
			jobTitle: "Site Engineer",
			cv: "/mock/cv/manoj-joshi.pdf",
			status: "Approved",
		},
		visaInfo: {
			passportNumber: "P7234567",
			visa: [
				{
					contry: "Qatar",
					duration: "3 Years",
					issueDate: "2023-05-15",
					expiryDate: "2026-05-14",
					image: "/mock/visa/qatar-manoj.png",
				},
			],
		},
		documents: [
			{
				docName: "Passport",
				docBase64: "passport-base64-7",
				docExtention: "pdf",
			},
			{
				docName: "Engineering Degree",
				docBase64: "degree-base64-7",
				docExtention: "pdf",
			},
			{
				docName: "Experience Certificate",
				docBase64: "experience-base64-7",
				docExtention: "pdf",
			},
		],
	},

	{
		id: 8,
		personalInfo: {
			firstName: "Kiran",
			lastName: "Naik",
			photo: "https://i.pravatar.cc/300?img=8",
			email: "kiran.naik@example.com",
			phoneNumber: "9876543217",
			panNumber: "ZXCVB9876N",
			aadharCardNumber: "890189018901",
			residentialAddress: "9 Panjim Market, Goa",
			state: "Goa",
			nationality: "Indian",
			passPortNumber: "P8234567",
		},
		professionalInfo: {
			experience: "3 Years",
			skills: ["Painting", "Finishing", "Spray Painting"],
			specialization: ["Residential"],
			availability: "Available",
			company: "Asian Paints",
			jobTitle: "Painter",
			cv: "/mock/cv/kiran-naik.pdf",
			status: "Pending",
		},
		visaInfo: {
			passportNumber: "P8234567",
			visa: [
				{
					contry: "Oman",
					duration: "1 Year",
					issueDate: "2025-01-01",
					expiryDate: "2026-01-01",
					image: "/mock/visa/oman-kiran.png",
				},
			],
		},
		documents: [
			{
				docName: "Passport",
				docBase64: "passport-base64-8",
				docExtention: "pdf",
			},
			{
				docName: "Painting Certificate",
				docBase64: "painting-base64-8",
				docExtention: "pdf",
			},
		],
	},

	{
		id: 9,
		personalInfo: {
			firstName: "Harish",
			lastName: "Mehta",
			photo: "https://i.pravatar.cc/300?img=9",
			email: "harish.mehta@example.com",
			phoneNumber: "9876543218",
			panNumber: "QWERT1122P",
			aadharCardNumber: "901290129012",
			residentialAddress: "17 Race Course Road, Vadodara",
			state: "Gujarat",
			nationality: "Indian",
			passPortNumber: "P9234567",
		},
		professionalInfo: {
			experience: "9 Years",
			skills: ["Machine Operation", "Forklift", "Safety"],
			specialization: ["Manufacturing"],
			availability: "Available",
			company: "Adani Ports",
			jobTitle: "Machine Operator",
			cv: "/mock/cv/harish-mehta.pdf",
			status: "Approved",
		},
		visaInfo: {
			passportNumber: "P9234567",
			visa: [
				{
					contry: "Saudi Arabia",
					duration: "2 Years",
					issueDate: "2024-07-01",
					expiryDate: "2026-06-30",
					image: "/mock/visa/saudi-harish.png",
				},
			],
		},
		documents: [
			{
				docName: "Passport",
				docBase64: "passport-base64-9",
				docExtention: "pdf",
			},
			{
				docName: "Forklift License",
				docBase64: "license-base64-9",
				docExtention: "pdf",
			},
			{
				docName: "Medical Certificate",
				docBase64: "medical-base64-9",
				docExtention: "pdf",
			},
		],
	},

	{
		id: 10,
		personalInfo: {
			firstName: "Nitin",
			lastName: "Chauhan",
			photo: "https://i.pravatar.cc/300?img=10",
			email: "nitin.chauhan@example.com",
			phoneNumber: "9876543219",
			panNumber: "LKJHG3344R",
			aadharCardNumber: "012301230123",
			residentialAddress: "65 Nehru Place, Delhi",
			state: "Delhi",
			nationality: "Indian",
			passPortNumber: "P10234567",
		},
		professionalInfo: {
			experience: "15 Years",
			skills: ["Supervision", "Planning", "Safety", "Quality Control"],
			specialization: ["Oil & Gas", "Industrial"],
			availability: "Busy",
			company: "ONGC",
			jobTitle: "Site Supervisor",
			cv: "/mock/cv/nitin-chauhan.pdf",
			status: "Approved",
		},
		visaInfo: {
			passportNumber: "P10234567",
			visa: [
				{
					contry: "Kuwait",
					duration: "2 Years",
					issueDate: "2023-08-12",
					expiryDate: "2025-08-11",
					image: "/mock/visa/kuwait-nitin.png",
				},
				{
					contry: "Bahrain",
					duration: "1 Year",
					issueDate: "2025-03-10",
					expiryDate: "2026-03-09",
					image: "/mock/visa/bahrain-nitin.png",
				},
			],
		},
		documents: [
			{
				docName: "Passport",
				docBase64: "passport-base64-10",
				docExtention: "pdf",
			},
			{
				docName: "Supervisor Certificate",
				docBase64: "supervisor-base64-10",
				docExtention: "pdf",
			},
			{
				docName: "Medical Certificate",
				docBase64: "medical-base64-10",
				docExtention: "pdf",
			},
		],
	},
];
