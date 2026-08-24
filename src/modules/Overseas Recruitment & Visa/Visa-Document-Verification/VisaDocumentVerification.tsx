import PageTitle from "@/components/system/PageTitle";
import VIewModel from "./model/VIewModel";
import SearchFilter from "./SearchFilter";
import SummaryCards from "./SummaryCards";
import VisaApplicationTracker from "./VisaApplicationTracker";

const VisaDocumentVerification = () => {
	return (
		<main className="space-y-4">
			<VIewModel />
			<PageTitle
				MainTitle="Immigration Document Control"
				subTitle="Visa Document Verification"
			/>
			<SummaryCards />
			<SearchFilter />
			<VisaApplicationTracker />
		</main>
	);
};

export default VisaDocumentVerification;
