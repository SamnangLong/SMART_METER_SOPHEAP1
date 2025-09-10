import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable"; // attach plugin explicitly

export function exportFloorAsExcel({ floor, dateStr, customers }) {
  const data = customers.map((c) => ({
    Customer: c.name,
    Electric: c.electric,
    Water: c.water,
  }));
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, `Floor_${floor}`);
  const filename = `Floor_${floor}_${dateStr}.xlsx`;
  XLSX.writeFile(wb, filename);
}

export function exportFloorAsCSV({ floor, dateStr, customers }) {
  const data = customers.map((c) => ({
    Customer: c.name,
    Electric: c.electric,
    Water: c.water,
  }));
  const ws = XLSX.utils.json_to_sheet(data);
  const csv = XLSX.utils.sheet_to_csv(ws);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `Floor_${floor}_${dateStr}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}

export function exportFloorAsPDF({ floor, dateStr, customers }) {
  const doc = new jsPDF();
  doc.setFontSize(14);
  doc.text(`Smart Metering – Floor ${floor} – ${dateStr}`, 14, 16);

  const rows = customers.map((c) => [
    c.name,
    String(c.electric),
    String(c.water),
  ]);

  // Use autoTable explicitly
  autoTable(doc, {
    head: [["Customer", "Electric", "Water"]],
    body: rows,
    startY: 22,
    styles: { fontSize: 10 },
  });

  doc.save(`Floor_${floor}_${dateStr}.pdf`);
}
