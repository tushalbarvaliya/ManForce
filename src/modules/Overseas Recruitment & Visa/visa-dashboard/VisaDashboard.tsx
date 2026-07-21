import PageTitle from "@/components/system/PageTitle";
import SearchFilterCard from "./SearchFilterCard";
import { VisaApplicationTable } from "./VisaApplicationTable";
import VisaDashBoardCards from "./VisaCards";
import VisaPipelineCards from "./VisaPipelineCards";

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
		</main>
	);
};

export default VisaDashboard;
