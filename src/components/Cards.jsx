import { useEffect, useState } from "react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { firestore, auth } from "../server/firebaseConfig";

function Cards({ customer }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(customer.name);
  const [consumption, setConsumption] = useState({ electric: 0, water: 0 });

  useEffect(() => {
    const fetchConsumption = async () => {
      const today = new Date().toISOString().slice(0, 10); // "2025-09-10"
      const ref = doc(
        firestore,
        "SMART-METER/consumption/data",
        today,
        "customers",
        customer.id
      );
      const snap = await getDoc(ref);
      if (snap.exists()) setConsumption(snap.data());
    };

    fetchConsumption();
  }, [customer.id]);

  const handleRename = async () => {
    try {
      const user = auth.currentUser;
      if (!user) {
        alert("You must be logged in to update.");
        return;
      }

      if (!customer.id || customer.id.startsWith("empty-")) {
        alert("Cannot rename placeholder slot.");
        return;
      }

      const customerRef = doc(
        firestore,
        "SMART-METER/customers/data",
        customer.id
      );

      await updateDoc(customerRef, { name });

      alert("✅ Customer name updated!");
      setEditing(false);
    } catch (err) {
      console.error("Error updating customer:", err);
      alert("❌ Failed to update customer name.");
    }
  };

  return (
    <div className="card">
      <div className="row">
        {!editing ? (
          <div>
            <h4>{customer.name || "—"}</h4>
            <label>{customer.apartment || `ROOM${customer.roomNumber}`}</label>
          </div>
        ) : (
          <input value={name} onChange={(e) => setName(e.target.value)} />
        )}

        <div className="toolbar">
          {!editing ? (
            customer.name && (
              <button className="btn" onClick={() => setEditing(true)}>
                Edit
              </button>
            )
          ) : (
            <>
              <button className="btn primary" onClick={handleRename}>
                Save
              </button>
              <button
                className="btn"
                onClick={() => {
                  setName(customer.name);
                  setEditing(false);
                }}
              >
                Cancel
              </button>
            </>
          )}
        </div>
      </div>
      <div className="row">
        <span>Electric</span>
        <strong>{consumption.electric.toFixed(2) ?? "—"} kWh</strong>
      </div>
      <div className="row">
        <span>Water</span>
        <strong>{consumption.water.toFixed(2) ?? "—"} m³</strong>
      </div>
    </div>
  );
}

export default Cards;
