import SectionTitle from "../components/SectionTitle";
import { buttonStyle, cardStyle, inputStyle } from "../styles/ui";

export default function BudgetTab({
  budgetRows,
  copyBudgetsToMonth,
  updateBudget,
}) {
  return (
    <div>
      <SectionTitle
        title="Budget"
        subtitle="Monthly category budgets with spent, remaining, and percent used."
      />

      <div style={{ ...cardStyle(), marginBottom: 20 }}>
        <button onClick={copyBudgetsToMonth} style={buttonStyle()}>
          Create this month’s budgets
        </button>
      </div>

      <div style={cardStyle()}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "1px solid #e5e7eb" }}>
              <th style={{ padding: "10px 0" }}>Category</th>
              <th style={{ padding: "10px 0" }}>Budget</th>
              <th style={{ padding: "10px 0" }}>Spent</th>
              <th style={{ padding: "10px 0" }}>Remaining</th>
              <th style={{ padding: "10px 0" }}>% used</th>
            </tr>
          </thead>
          <tbody>
            {budgetRows.map((row) => (
              <tr key={row.category} style={{ borderBottom: "1px solid #f3f4f6" }}>
                <td style={{ padding: "10px 0" }}>{row.category}</td>
                <td style={{ padding: "10px 0", maxWidth: 120 }}>
                  <input
                    type="number"
                    value={row.budget}
                    onChange={(e) => updateBudget(row.category, e.target.value)}
                    style={inputStyle()}
                  />
                </td>
                <td style={{ padding: "10px 0" }}>{row.spent.toFixed(2)}</td>
                <td style={{ padding: "10px 0" }}>{row.remaining.toFixed(2)}</td>
                <td style={{ padding: "10px 0" }}>{row.percentUsed.toFixed(0)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}