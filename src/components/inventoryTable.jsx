import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle2 } from "lucide-react";

const InventoryTable = ({ products }) => {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-none hover:bg-transparent">
          {/* PRODUCT */}
          <TableHead className="text-gray-500 font-bold uppercase text-[11px] tracking-wider">
            Product
          </TableHead>

          {/* QUANTITY */}
          <TableHead className="text-gray-500 font-bold uppercase text-[11px] tracking-wider">
            Quantity
          </TableHead>

          {/* STATUS */}
          <TableHead className="text-gray-500 font-bold uppercase text-[11px] tracking-wider text-right">
            Status
          </TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {products && products.length > 0 ? (
          products.map((item) => {
            const isLow = item.quantity < 5;

            return (
              <TableRow
                key={item.id}
                className="group border-b border-gray-100 transition-all hover:bg-slate-50/80"
              >
                {/* PRODUCT */}
                <TableCell className="py-7 px-4 font-semibold text-slate-900">
                  {item.name}
                </TableCell>

                {/* QUANTITY */}
                <TableCell className="py-7 px-4 text-slate-700 font-medium">
                  {item.quantity}
                </TableCell>

                {/* STATUS */}
                <TableCell className="py-7 px-4 text-right">
                  <Badge
                    className={`rounded-full px-3 py-1.5 flex items-center gap-1.5 ml-auto w-fit shadow-none border-none font-bold ${
                      isLow
                        ? "bg-red-50 text-red-600"
                        : "bg-emerald-50 text-emerald-600"
                    }`}
                  >
                    {isLow ? (
                      <AlertTriangle size={12} />
                    ) : (
                      <CheckCircle2 size={12} />
                    )}

                    {isLow ? "Low" : "OK"}
                  </Badge>
                </TableCell>
              </TableRow>
            );
          })
        ) : (
          <TableRow>
            <TableCell
              colSpan={3}
              className="text-center py-6 text-gray-400"
            >
              No products found
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};

export default InventoryTable;