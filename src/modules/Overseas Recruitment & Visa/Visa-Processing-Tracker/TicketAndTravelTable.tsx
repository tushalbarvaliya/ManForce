import { SectionTitle } from "@/components/system/SectionTitle";
import { Card, CardContent } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

type TicketManagement = {
  hrCode: string;
  name: string;
  destination: string;
  flightDate: string;
  type: string;
  leaveSalary: string;
  ticketCost: string;
  accountHead: string;
  agency: string;
  returnDate: string;
  status: string;
};

const ticketManagementData: TicketManagement[] = [
  {
    hrCode: "2440",
    name: "Binod Mochi",
    destination: "Kathmandu",
    flightDate: "13-Feb-26 01:45",
    type: "Cancel",
    leaveSalary: "17",
    ticketCost: "41",
    accountHead: "MF-Payable",
    agency: "—",
    returnDate: "—",
    status: "Issued",
  },
  {
    hrCode: "3063",
    name: "Shiv Kumar Kumal",
    destination: "Kathmandu",
    flightDate: "13-Feb-26 01:45",
    type: "Vacation",
    leaveSalary: "18.5",
    ticketCost: "18.5",
    accountHead: "MF-Advance",
    agency: "—",
    returnDate: "—",
    status: "Issued",
  },
  {
    hrCode: "5000",
    name: "Mohammed Alyas",
    destination: "Jammu/Delhi",
    flightDate: "Requested 02-Mar-26",
    type: "Vacation",
    leaveSalary: "—",
    ticketCost: "—",
    accountHead: "—",
    agency: "—",
    returnDate: "—",
    status: "Planning",
  },
  {
    hrCode: "5002",
    name: "Yam Bahadur Sinjali",
    destination: "Kathmandu",
    flightDate: "Requested 15-Mar-26",
    type: "Vacation",
    leaveSalary: "—",
    ticketCost: "—",
    accountHead: "—",
    agency: "—",
    returnDate: "—",
    status: "Planning",
  },
];

export function TicketAndTravelTable() {
  return (
    <>
      <SectionTitle>Ticket & Travel Management</SectionTitle>

      <Card className="py-0">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table className="">
              <TableHeader className="bg-muted/60">
                <TableRow>
                  <TableHead>HR Code</TableHead>
                  <TableHead className="whitespace-normal">Name</TableHead>
                  <TableHead>Destination</TableHead>
                  <TableHead>Flight Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Leave Salary (QAR)</TableHead>
                  <TableHead>Ticket Cost (QAR)</TableHead>
                  <TableHead>Account Head</TableHead>
                  <TableHead>Agency</TableHead>
                  <TableHead>Return Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {ticketManagementData.map((ticket) => (
                  <TableRow key={ticket.hrCode}>
                    <TableCell className="font-medium">
                      {ticket.hrCode}
                    </TableCell>
                    <TableCell className="whitespace-normal">{ticket.name}</TableCell>
                    <TableCell>{ticket.destination}</TableCell>
                    <TableCell>{ticket.flightDate}</TableCell>
                    <TableCell>{ticket.type}</TableCell>
                    <TableCell>{ticket.leaveSalary}</TableCell>
                    <TableCell>{ticket.ticketCost}</TableCell>
                    <TableCell>{ticket.accountHead}</TableCell>
                    <TableCell>{ticket.agency}</TableCell>
                    <TableCell>{ticket.returnDate}</TableCell>
                    <TableCell>{ticket.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </>
  );
}