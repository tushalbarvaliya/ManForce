import PageTitle from "@/components/system/PageTitle";
import SearchFilterCard from "./SearchFilterCard";
import { VisaApplicationTable } from "./VisaApplicationTable";
import VisaDashBoardCards from "./VisaCards";
import VisaPipelineCards from "./VisaPipelineCards";
import { QuotaManagementTable } from "./VisaQuota";

const VisaDashboard = () => {
	return (
		<main className="space-y-4">
			<PageTitle
				MainTitle="Overseas Recruitment Readiness & Immigration Pipeline"
				subTitle="Visa Dashboard"
			/>
			<VisaDashBoardCards />
			<VisaPipelineCards />
			<SearchFilterCard />
			<VisaApplicationTable />
			<QuotaManagementTable/>
		</main>
	);
};

export default VisaDashboard;
