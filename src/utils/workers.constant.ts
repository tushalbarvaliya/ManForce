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
};

export const workerData: WorkDataType[] = [
	{
		id: 1,
		personalInfo: {
			firstName: "tushal",
			photo: "base64 string",
			lastName: "barvaliya",
			email: "tushal.barvaliya@seaflux.tech",
			phoneNumber: "1234567890",
			panNumber: "FEDD1234",
			aadharCardNumber: "1234 5678 1234",
			residentialAddress: "23 amulya park",
			state: "Gujarat",
			nationality: "India",
			passPortNumber: "EDWS1234",
		},
		professionalInfo: {
			experience: "2 years",
			skills: ["IT", "electonic"],
			specialization: ["none"],
			availability: "full-time",
			company: "none",
			jobTitle: "senior frontend developer",
			cv: "base64 String to download CV",
			status: "Active",
		},
		visaInfo: {
			passportNumber: "WDWDSDW123443",
			visa: [
				{
					contry: "india",
					duration: "2 yaer",
					issueDate: "22/07/2005",
					expiryDate: "23/2/2222",
					image: "base64 Image",
				},
				{
					contry: "india",
					duration: "2 yaer",
					issueDate: "22/07/2005",
					expiryDate: "23/2/2222",
					image: "base64 Image",
				},
			],
		},
	},
	{
		id: 2,
		personalInfo: {
			firstName: "tushal",
			photo: "base64 string",
			lastName: "barvaliya",
			email: "tushal.barvaliya@seaflux.tech",
			phoneNumber: "1234567890",
			panNumber: "FEDD1234",
			aadharCardNumber: "1234 5678 1234",
			residentialAddress: "23 amulya park",
			state: "Gujarat",
			nationality: "India",
			passPortNumber: "EDWS1234",
		},
		professionalInfo: {
			experience: "2 years",
			skills: ["IT", "electonic"],
			specialization: ["none"],
			availability: "full-time",
			company: "none",
			jobTitle: "none",
			cv: "base64 String to download CV",
			status: "Active",
		},
		visaInfo: {
			passportNumber: "WDWDSDW123443",
			visa: [
				{
					contry: "india",
					duration: "2 yaer",
					issueDate: "22/07/2005",
					expiryDate: "23/2/2222",
					image: "base64 Image",
				},
				{
					contry: "india",
					duration: "2 yaer",
					issueDate: "22/07/2005",
					expiryDate: "23/2/2222",
					image: "base64 Image",
				},
			],
		},
	},
	{
		id: 3,
		personalInfo: {
			firstName: "tushal",
			photo: "base64 string",
			lastName: "barvaliya",
			email: "tushal.barvaliya@seaflux.tech",
			phoneNumber: "1234567890",
			panNumber: "FEDD1234",
			aadharCardNumber: "1234 5678 1234",
			residentialAddress: "23 amulya park",
			state: "Gujarat",
			nationality: "India",
			passPortNumber: "EDWS1234",
		},
		professionalInfo: {
			experience: "2 years",
			skills: ["IT", "electonic"],
			specialization: ["none"],
			availability: "full-time",
			company: "none",
			jobTitle: "none",
			cv: "base64 String to download CV",
			status: "Active",
		},
		visaInfo: {
			passportNumber: "WDWDSDW123443",
			visa: [
				{
					contry: "india",
					duration: "2 yaer",
					issueDate: "22/07/2005",
					expiryDate: "23/2/2222",
					image: "base64 Image",
				},
				{
					contry: "india",
					duration: "2 yaer",
					issueDate: "22/07/2005",
					expiryDate: "23/2/2222",
					image: "base64 Image",
				},
			],
		},
	},
	{
		id: 4,
		personalInfo: {
			firstName: "tushal",
			photo: "base64 string",
			lastName: "barvaliya",
			email: "tushal.barvaliya@seaflux.tech",
			phoneNumber: "1234567890",
			panNumber: "FEDD1234",
			aadharCardNumber: "1234 5678 1234",
			residentialAddress: "23 amulya park",
			state: "Gujarat",
			nationality: "India",
			passPortNumber: "EDWS1234",
		},
		professionalInfo: {
			experience: "2 years",
			skills: ["IT", "electonic"],
			specialization: ["none"],
			availability: "full-time",
			company: "none",
			jobTitle: "none",
			cv: "base64 String to download CV",
			status: "Active",
		},
		visaInfo: {
			passportNumber: "WDWDSDW123443",
			visa: [
				{
					contry: "india",
					duration: "2 yaer",
					issueDate: "22/07/2005",
					expiryDate: "23/2/2222",
					image: "base64 Image",
				},
				{
					contry: "india",
					duration: "2 yaer",
					issueDate: "22/07/2005",
					expiryDate: "23/2/2222",
					image: "base64 Image",
				},
			],
		},
	},
];
