import PageTitle from "@/components/system/PageTitle";
import SummaryCardsSF from "@/modules/Support & Administration/admin-dashboard/SummeryCards";
import QuickActions from "./QuickActions";
import SearchFilterCard from "./SearchFilterCard";
import SummaryCards from "./SummaryCards";
import { TicketAndTravelTable } from "./TicketAndTravelTable";
import { VisaTrackingTable } from "./VisaTrackingTable";

const VisaProcessingTracker = () => {
	return (
		<main className="space-y-4">
			<PageTitle
				MainTitle="Immigration & Travel Management"
				subTitle="Visa Processing Tracker"
			/>
			<SummaryCards />
			<SearchFilterCard />
			<VisaTrackingTable />
			<TicketAndTravelTable />
			<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
				<SummaryCardsSF />
				<QuickActions />
			</div>
		</main>
	);
};

export default VisaProcessingTracker;
