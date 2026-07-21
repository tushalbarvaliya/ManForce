import { SectionTitle } from "@/components/system/SectionTitle"
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const CompanywiseCampDistribution = () => {
  return (
    <div>
        <SectionTitle>Company-wise Camp Distribution</SectionTitle>
        <Card className="py-0">
        <Table>
            <TableHeader className="bg-muted/60">
                <TableRow>
                    <TableHead>Company</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Mobilized</TableHead>
                    <TableHead className="whitespace-normal">FA Charge (QR)</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {companyData.map((item)=>(
                    <TableRow key={item.faCharge}>
                        <TableCell>{item.company}</TableCell>
                        <TableCell>{item.total}</TableCell>
                        <TableCell>{item.mobilized}</TableCell>
                        <TableCell>{item.faCharge}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
            <TableFooter>
                <TableRow>
                    <TableCell>TOTAL</TableCell>
                    <TableCell>2,234</TableCell>
                    <TableCell>2,249</TableCell>
                    <TableCell>~1.21M</TableCell>
                </TableRow>
            </TableFooter>
        </Table>
        </Card>
    </div>
  )
}

export default CompanywiseCampDistribution

const companyData = [
  {
    company: "MF",
    total: 436,
    mobilized: 425,
    faCharge: 0,
    remarks: "Internal",
  },
  {
    company: "Open Sponsor",
    total: 1435,
    mobilized: 1464,
    faCharge: 1038440,
  },
  {
    company: "AC",
    total: 106,
    mobilized: 103,
    faCharge: 62920,
  },
  {
    company: "Aaiwa",
    total: 69,
    mobilized: 69,
    faCharge: 37440,
  },
  {
    company: "CC",
    total: 73,
    mobilized: 73,
    faCharge: 41080,
  },
  {
    company: "Star Asia",
    total: 16,
    mobilized: 16,
    faCharge: 9360,
  },
  {
    company: "Al Minhaj",
    total: 13,
    mobilized: 13,
    faCharge: 7280,
  },
  {
    company: "Easy Way",
    total: 13,
    mobilized: 13,
    faCharge: 6760,
  },
  {
    company: "MS (Mind Stream)",
    total: 4,
    mobilized: 4,
    faCharge: 2600,
  },
  {
    company: "Margo",
    total: 5,
    mobilized: 5,
    faCharge: 4680,
  },
  {
    company: "Non-Income MCA",
    total: 58,
    mobilized: 58,
    faCharge: 0,
  },
  {
    company: "Multivision",
    total: 2,
    mobilized: 2,
    faCharge: 1040,
  },
];
