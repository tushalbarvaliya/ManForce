import PageTitle from "@/components/system/PageTitle";
import SearchFilter from "./SearchFilter";
import SummaryCards from "./SummaryCards";
import VisaApplicationTracker from "./VisaApplicationTracker";

const VisaDocumentVerification = () => {
	return (
		<main className="space-y-4">
			<PageTitle
				MainTitle="Immigration Document Control"
				subTitle="Visa Document Verification"
			/>
			<SummaryCards />
			<SearchFilter />
			<VisaApplicationTracker/>
		</main>
	);
};

export default VisaDocumentVerification;
