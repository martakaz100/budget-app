import SectionTitle from "../components/SectionTitle";
import { buttonStyle, cardStyle, inputStyle } from "../styles/ui";
import { formatCurrency } from "../utils/formatters";

export default function SavingsTab({
  savings,
  setSavings,
  savingsForm,
  setSavingsForm,
  addSavingsEntry,
  deleteSavingsEntry,
  availableToSave,
  totalMonthlySaved,
  currentSavingsBalance,
}) {
  return (
    <div>
      <SectionTitle
        title="Savings"
        subtitle="Track what you could save and what you actually transferred."
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 16,
          marginBottom: 20,
        }}
      >
        <div style={cardStyle()}>
          <div style={{ fontSize: 13, color: "#6b7280" }}>Starting balance</div>
          <input
            type="number"
            value={savings.startingBalance}
            onChange={(e) =>
              setSavings((prev) => ({
                ...prev,
                startingBalance: Number(e.target.value || 0),
              }))
            }
            style={{ ...inputStyle(), marginTop: 10 }}
          />
        </div>

        <div style={cardStyle()}>
          <div style={{ fontSize: 13, color: "#6b7280" }}>Yearly goal</div>
          <input
            type="number"
            value={savings.yearlyGoal}
            onChange={(e) =>
              setSavings((prev) => ({
                ...prev,
                yearlyGoal: Number(e.target.value || 0),
              }))
            }
            style={{ ...inputStyle(), marginTop: 10 }}
          />
        </div>

        <div style={cardStyle()}>
          <div style={{ fontSize: 13, color: "#6b7280" }}>Available to save</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 10 }}>
            {formatCurrency(availableToSave)}
          </div>
        </div>

        <div style={cardStyle()}>
          <div style={{ fontSize: 13, color: "#6b7280" }}>Transferred this month</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 10 }}>
            {formatCurrency(totalMonthlySaved)}
          </div>
        </div>
      </div>

      <div style={{ ...cardStyle(), marginBottom: 20 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 12,
          }}
        >
          <input
            type="date"
            value={savingsForm.date}
            onChange={(e) => setSavingsForm({ ...savingsForm, date: e.target.value })}
            style={inputStyle()}
          />
          <input
            type="number"
            value={savingsForm.added}
            onChange={(e) => setSavingsForm({ ...savingsForm, added: e.target.value })}
            placeholder="Amount transferred"
            style={inputStyle()}
          />
        </div>

        <div style={{ marginTop: 12 }}>
          <button onClick={addSavingsEntry} style={buttonStyle(true)}>
            Add savings entry
          </button>
        </div>
      </div>

      <div style={cardStyle()}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "1px solid #e5e7eb" }}>
              <th style={{ padding: "10px 0" }}>Date</th>
              <th style={{ padding: "10px 0" }}>Month</th>
              <th style={{ padding: "10px 0" }}>Added</th>
              <th style={{ padding: "10px 0" }}></th>
            </tr>
          </thead>
          <tbody>
            {savings.entries.map((entry) => (
              <tr key={entry.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                <td style={{ padding: "10px 0" }}>{entry.date}</td>
                <td style={{ padding: "10px 0" }}>{entry.month}</td>
                <td style={{ padding: "10px 0" }}>{formatCurrency(entry.added)}</td>
                <td style={{ padding: "10px 0" }}>
                  <button onClick={() => deleteSavingsEntry(entry.id)} style={buttonStyle()}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ marginTop: 16, fontWeight: 600 }}>
          Current savings balance: {formatCurrency(currentSavingsBalance)}
        </div>
      </div>
    </div>
  );
}