import React from "react";

export default function ExcelForm({ onExportExcel, onExportCSV, onExportPDF }) {
  return (
    <div className="toolbar" style={{ marginTop: 8 }}>
      <button className="btn" onClick={onExportCSV}>
        Export CSV
      </button>
      <button className="btn" onClick={onExportExcel}>
        Export Excel
      </button>
      <button className="btn" onClick={onExportPDF}>
        Export PDF
      </button>
    </div>
  );
}
