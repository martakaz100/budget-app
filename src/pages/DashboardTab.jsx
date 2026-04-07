import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import SectionTitle from "../components/SectionTitle";
import { cardStyle } from "../styles/ui";
import { formatCurrency, monthLabel } from "../utils/formatters";

export default function DashboardTab({
  selectedMonth,
  totalMonthlyIncome,
  totalMonthlySpent,
  availableToSave,
  totalMonthlySaved,
  currentSavingsBalance,
  savings,
  savingsProgress,
  categorySpendSummary,
  spendByCategoryData,
}) {
  return (
    <div>
      <SectionTitle
        title="Dashboard"
        subtitle={`Overview for ${monthLabel(selectedMonth)}`}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div style={cardStyle()}>
          <div style={{ color: "#6b7280", fontSize: 13 }}>Income</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 8 }}>
            {formatCurrency(totalMonthlyIncome)}
          </div>
        </div>

        <div style={cardStyle()}>
          <div style={{ color: "#6b7280", fontSize: 13 }}>Total spent</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 8 }}>
            {formatCurrency(totalMonthlySpent)}
          </div>
        </div>

        <div style={cardStyle()}>
          <div style={{ color: "#6b7280", fontSize: 13 }}>Available to save</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 8 }}>
            {formatCurrency(availableToSave)}
          </div>
        </div>

        <div style={cardStyle()}>
          <div style={{ color: "#6b7280", fontSize: 13 }}>Actually transferred</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 8 }}>
            {formatCurrency(totalMonthlySaved)}
          </div>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.3fr 1fr",
          gap: 16,
        }}
      >
        <div style={cardStyle()}>
          <h3 style={{ marginTop: 0 }}>Spend by category</h3>
          <div style={{ width: "100%", height: 320 }}>
            <ResponsiveContainer>
              <BarChart data={spendByCategoryData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Bar dataKey="value" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={cardStyle()}>
          <h3 style={{ marginTop: 0 }}>Monthly split</h3>

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 13, color: "#6b7280" }}>Essential</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>
              {formatCurrency(categorySpendSummary.Essential)}
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 13, color: "#6b7280" }}>Optional</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>
              {formatCurrency(categorySpendSummary.Optional)}
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 13, color: "#6b7280" }}>Savings balance</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>
              {formatCurrency(currentSavingsBalance)}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 8 }}>
              Savings goal progress
            </div>
            <div
              style={{
                height: 10,
                background: "#e5e7eb",
                borderRadius: 999,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${Math.min(savingsProgress, 100)}%`,
                  height: "100%",
                  background: "#111827",
                }}
              />
            </div>
            <div style={{ fontSize: 13, color: "#6b7280", marginTop: 8 }}>
              {savingsProgress.toFixed(1)}% of {formatCurrency(savings.yearlyGoal)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}