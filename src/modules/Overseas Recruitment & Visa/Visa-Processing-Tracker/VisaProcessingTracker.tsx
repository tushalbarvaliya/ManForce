import PageTitle from "@/components/system/PageTitle";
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
		</main>
	);
};

export default VisaProcessingTracker;
