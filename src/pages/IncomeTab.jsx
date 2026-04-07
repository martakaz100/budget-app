import SectionTitle from "../components/SectionTitle";
import { buttonStyle, cardStyle, inputStyle } from "../styles/ui";
import { formatCurrency, monthLabel } from "../utils/formatters";

export default function IncomeTab({
  selectedMonth,
  accounts,
  incomeForm,
  setIncomeForm,
  addIncome,
  monthlyIncome,
  deleteIncome,
}) {
  return (
    <div>
      <SectionTitle
        title="Income"
        subtitle="Track salary and other income."
      />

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
            value={incomeForm.date}
            onChange={(e) => setIncomeForm({ ...incomeForm, date: e.target.value })}
            style={inputStyle()}
          />
          <input
            value={incomeForm.source}
            onChange={(e) => setIncomeForm({ ...incomeForm, source: e.target.value })}
            placeholder="Source"
            style={inputStyle()}
          />
          <input
            type="number"
            value={incomeForm.amount}
            onChange={(e) => setIncomeForm({ ...incomeForm, amount: e.target.value })}
            placeholder="Amount"
            style={inputStyle()}
          />
          <select
            value={incomeForm.account}
            onChange={(e) => setIncomeForm({ ...incomeForm, account: e.target.value })}
            style={inputStyle()}
          >
            {accounts.map((account) => (
              <option key={account} value={account}>
                {account}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginTop: 12 }}>
          <button onClick={addIncome} style={buttonStyle(true)}>
            Add income
          </button>
        </div>
      </div>

      <div style={cardStyle()}>
        <h3 style={{ marginTop: 0 }}>Income for {monthLabel(selectedMonth)}</h3>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "1px solid #e5e7eb" }}>
              <th style={{ padding: "10px 0" }}>Date</th>
              <th style={{ padding: "10px 0" }}>Source</th>
              <th style={{ padding: "10px 0" }}>Account</th>
              <th style={{ padding: "10px 0" }}>Amount</th>
              <th style={{ padding: "10px 0" }}></th>
            </tr>
          </thead>
          <tbody>
            {monthlyIncome.map((entry) => (
              <tr key={entry.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                <td style={{ padding: "10px 0" }}>{entry.date}</td>
                <td style={{ padding: "10px 0" }}>{entry.source}</td>
                <td style={{ padding: "10px 0" }}>{entry.account}</td>
                <td style={{ padding: "10px 0" }}>{formatCurrency(entry.amount)}</td>
                <td style={{ padding: "10px 0" }}>
                  <button onClick={() => deleteIncome(entry.id)} style={buttonStyle()}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}