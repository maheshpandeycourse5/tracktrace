import SummaryCards from "./component/summarycards";
import TripDetails from "./component/tripdetail";

export default function SummaryPage() {
  return (
    <div className="p-2 w-full">
      <SummaryCards />
      <TripDetails />
    </div>
  );
}
