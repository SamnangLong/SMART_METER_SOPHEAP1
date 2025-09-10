import React, { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { firestore } from "../server/firebaseConfig";
import Cards from "./Cards";
import ExportData from "./ExportData";
import {
  exportFloorAsExcel,
  exportFloorAsCSV,
  exportFloorAsPDF,
} from "../utils/exporters";

const Body = () => {
  const [floor, setFloor] = useState("first");
  const [page, setPage] = useState(1);
  const [customers, setCustomers] = useState([]);
  const [date, setDate] = useState(new Date());

  const nextDay = () => setDate(new Date(date.setDate(date.getDate() + 1)));
  const prevDay = () => setDate(new Date(date.setDate(date.getDate() - 1)));

  // Fetch customers from Firebase
  useEffect(() => {
    const fetchCustomers = async () => {
      const snapshot = await getDocs(
        collection(firestore, "SMART-METER/customers/data")
      );
      const data = snapshot.docs.map((doc) => {
        const rawId = doc.id; // e.g., "customer101"
        const numId = parseInt(rawId.replace("customer", ""), 10); // 101 → 101
        const roomNumber = numId % 100; // e.g., 101 → 1, 116 → 16, 130 → 30

        return {
          id: doc.id,
          roomNumber,
          ...doc.data(),
        };
      });

      // Sort by roomNumber so ROOM1 comes before ROOM2, etc.
      data.sort((a, b) => a.roomNumber - b.roomNumber);

      setCustomers(data);
      console.log(data);
    };

    fetchCustomers();
  }, []);

  // Filter by selected floor
  const floorCustomers = customers.filter((c) => c.floor === floor);
  console.log(floorCustomers);

  const pageCustomers = floorCustomers.slice((page - 1) * 15, page * 15);

  // Always display 15 cards
  const displayCustomers = [...pageCustomers];
  while (displayCustomers.length < 15) {
    displayCustomers.push({
      id: `empty-${displayCustomers.length}`,
      name: "",
      electric: "",
      water: "",
    });
  }

  // Compute totals
  const floorTotals = floorCustomers.reduce(
    (acc, c) => {
      acc.electric += Number(c.electric || 0);
      acc.water += Number(c.water || 0);
      return acc;
    },
    { electric: 0, water: 0 }
  );

  const handleFloorChange = (e) => {
    setFloor(e.target.value);
    setPage(1);
  };

  return (
    <main className="body">
      <div className="body-top">
        <div className="top-left">
          <select value={floor} onChange={handleFloorChange}>
            <option value="first">Floor 1</option>
            <option value="second">Floor 2</option>
            <option value="third">Floor 3</option>
            <option value="fourth">Floor 4</option>
          </select>
        </div>
        <div className="top-center">
          <div className="electric">
            <h3>Total Electric: {floorTotals.electric} kWh</h3>
          </div>
          <div className="water">
            <h3>Total Water: {floorTotals.water} m³</h3>
          </div>
        </div>
        <div className="top-right">
          <div className="date-control">
            <button onClick={prevDay}>◀</button>
            <span>{date.toLocaleDateString("en-GB")}</span>
            <button onClick={nextDay}>▶</button>
          </div>
        </div>
      </div>

      <div className="card-grid">
        {displayCustomers.map((c) => (
          <Cards key={c.id} customer={c} />
        ))}
      </div>

      <div className="body-bottom">
        <div className="bottom-left">
          <ExportData
            onExportExcel={() =>
              exportFloorAsExcel({ floor, customers: pageCustomers })
            }
            onExportCSV={() =>
              exportFloorAsCSV({ floor, customers: pageCustomers })
            }
            onExportPDF={() =>
              exportFloorAsPDF({ floor, customers: pageCustomers })
            }
          />
        </div>
        <div className="bottom-right">
          <button onClick={() => setPage(page - 1)} disabled={page === 1}>
            Prev Page
          </button>
          <span>Page {page}</span>
          <button
            onClick={() => setPage(page + 1)}
            disabled={page * 15 >= floorCustomers.length} // use floorCustomers.length
          >
            Next Page
          </button>
        </div>
      </div>
    </main>
  );
};

export default Body;
