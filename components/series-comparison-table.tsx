import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const rows = [
  {
    label: "Grade / Type",
    values: ["General-purpose grade", "Premium raw grade", "Large-kernel named cultivar"],
  },
  {
    label: "Best For",
    values: [
      "Everyday snacking, baking, garnishing, private-label repackaging",
      "Branded snack lines and health-focused retail products",
      "Specialty or differentiated large-kernel snack lines",
    ],
  },
  {
    label: "Seed Form",
    values: [
      "Striped in-shell confectionery (non-oil-type)",
      "Striped in-shell confectionery (non-oil-type)",
      "Striped in-shell confectionery (non-oil-type)",
    ],
  },
  {
    label: "Grading & QC",
    values: [
      "16-stage line (screening, stone removal, color sorting, gravity separation, X-ray)",
      "Same 16-stage grading & X-ray inspection line",
      "Same 16-stage grading & X-ray inspection line",
    ],
  },
  {
    label: "Packaging",
    values: [
      "25 kg woven bag, 50 lb bag, FIBC jumbo bag, or custom private label",
      "25 kg woven bag, 50 lb bag, FIBC jumbo bag, or custom private label",
      "25 kg woven bag, 50 lb bag, FIBC jumbo bag, or custom private label",
    ],
  },
  {
    label: "MOQ & Quote",
    values: [
      "One 40HQ container (~22 MT), quoted FOB in metric tonnes",
      "One 40HQ container (~22 MT), quoted FOB in metric tonnes",
      "One 40HQ container (~22 MT), quoted FOB in metric tonnes",
    ],
  },
  {
    label: "Food Safety",
    values: [
      "ISO 22000 certified (not organic; samples available, buyer pays shipping)",
      "ISO 22000 certified (not organic; samples available, buyer pays shipping)",
      "ISO 22000 certified (not organic; samples available, buyer pays shipping)",
    ],
  },
]

export function SeriesComparisonTable() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-100 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800">
            <TableHead className="font-bold text-base text-gray-900 dark:text-white min-w-[140px]">Specification</TableHead>
            <TableHead className="font-bold text-base text-gray-900 dark:text-white">361 Series</TableHead>
            <TableHead className="font-bold text-base text-gray-900 dark:text-white">363 Series</TableHead>
            <TableHead className="font-bold text-base text-gray-900 dark:text-white">Tongqing No.6 (TQ6)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.label} className="align-top">
              <TableCell className="font-semibold text-base text-gray-900 dark:text-white">{row.label}</TableCell>
              {row.values.map((v, i) => (
                <TableCell key={i} className="text-gray-700 dark:text-gray-300 text-base leading-relaxed">
                  {v}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
