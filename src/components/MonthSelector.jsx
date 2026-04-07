import { inputStyle } from "../styles/ui";
import { monthLabel } from "../utils/formatters";

export default function MonthSelector({ selectedMonth, setSelectedMonth, monthOptions }) {
  return (
    <div style={{ minWidth: 220 }}>
      <label style={{ display: "block", fontSize: 12, marginBottom: 6, color: "#6b7280" }}>
        Selected month
      </label>
      <select
        value={selectedMonth}
        onChange={(e) => setSelectedMonth(e.target.value)}
        style={inputStyle()}
      >
        {monthOptions.map((month) => (
          <option key={month} value={month}>
            {monthLabel(month)}
          </option>
        ))}
      </select>
    </div>
  );
}