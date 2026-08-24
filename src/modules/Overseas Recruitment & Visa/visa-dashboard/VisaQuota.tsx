import { SectionTitle } from "@/components/system/SectionTitle";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type QuotaManagement = {
  nationality: string;
  quotaApproved: number;
  quotaUsed: number;
  available: number;
  attestationStatus: string;
  sourcingAgency: string;
  proContact: string;
  action: string;
};

const quotaData: QuotaManagement[] = [
  {
    nationality: "Bangladesh",
    quotaApproved: 50,
    quotaUsed: 38,
    available: 12,
    attestationStatus: "✓ Confirmed",
    sourcingAgency: "Diana Overseas",
    proContact: "PRO - Doha",
    action: "Manage",
  },
  {
    nationality: "Nepal",
    quotaApproved: 30,
    quotaUsed: 27,
    available: 3,
    attestationStatus: "✓ Confirmed",
    sourcingAgency: "In-house",
    proContact: "PRO - Doha",
    action: "Manage",
  },
  {
    nationality: "India",
    quotaApproved: 20,
    quotaUsed: 20,
    available: 0,
    attestationStatus: "Quota Full",
    sourcingAgency: "—",
    proContact: "—",
    action: "Request Quota",
  },
  {
    nationality: "Philippines",
    quotaApproved: 15,
    quotaUsed: 10,
    available: 5,
    attestationStatus: "Demand-Activated",
    sourcingAgency: "Agency PH",
    proContact: "PRO",
    action: "Manage",
  },
];

export function QuotaManagementTable() {
  return (
    <>
    <SectionTitle>Visa Quota Management — By Nationality</SectionTitle>
    <Card className="rounded py-0">
      <Table className="min-w-250">
        <TableHeader>
          <TableRow>
            <TableHead>Nationality</TableHead>
            <TableHead className="text-center">Quota Approved</TableHead>
            <TableHead className="text-center">Quota Used</TableHead>
            <TableHead className="text-center">Available</TableHead>
            <TableHead>Attestation Status</TableHead>
            <TableHead>Sourcing Agency</TableHead>
            <TableHead>PRO Contact</TableHead>
            <TableHead className="text-center">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {quotaData.map((row) => (
            <TableRow key={row.nationality}>
              <TableCell className="font-medium">
                {row.nationality}
              </TableCell>

              <TableCell className="text-center">
                {row.quotaApproved}
              </TableCell>

              <TableCell className="text-center">
                {row.quotaUsed}
              </TableCell>

              <TableCell className="text-center">
                {row.available}
              </TableCell>

              <TableCell>{row.attestationStatus}</TableCell>

              <TableCell>{row.sourcingAgency}</TableCell>

              <TableCell>{row.proContact}</TableCell>

              <TableCell className="text-center">
                {row.action}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
    </>
  );
}