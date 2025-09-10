import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from "recharts";
import * as XLSX from "xlsx";

function Graphs({ title, series }) {
  function exportDailyToExcel() {
    const ws = XLSX.utils.json_to_sheet(series);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Day");
    XLSX.writeFile(wb, `${title.replace(/\s+/g, "_")}.xlsx`);
  }

  return (
    <div className="card" style={{ marginTop: 12 }}>
      <div className="row">
        <h4 style={{ margin: 0 }}>{title}</h4>
        <button className="btn" onClick={exportDailyToExcel}>
          Export to Excel
        </button>
      </div>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={series}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="electric" dot={false} />
            <Line type="monotone" dataKey="water" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Graphs;
