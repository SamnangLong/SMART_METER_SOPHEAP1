import React, { useState } from "react";

const DateControl = () => {
  const [date, setDate] = useState(new Date());

  const nextDay = () => setDate(new Date(date.setDate(date.getDate() + 1)));
  const prevDay = () => setDate(new Date(date.setDate(date.getDate() - 1)));

  return (
    <div className="date-control">
      <button onClick={prevDay}>◀</button>
      <span>{date.toLocaleDateString("en-GB")}</span>
      <button onClick={nextDay}>▶</button>
    </div>
  );
};

export default DateControl;
