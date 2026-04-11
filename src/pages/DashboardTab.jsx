import {
  AlertTriangle,
  ArrowRight,
  Clock3,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import { formatCurrency } from "../utils/formatters";

const CATEGORY_COLORS = ["#432f2e", "#c3dae8", "#feefb6"];
const RING_CIRCUMFERENCE = 2 * Math.PI * 80;

function SummaryCard({
  eyebrow,
  value,
  detail,
  accent = "blue",
  highlight = false,
  icon,
}) {
  const Icon = icon;

  return (
    <article className={`summary-card accent-${accent} ${highlight ? "is-highlight" : ""}`}>
      <p className="summary-eyebrow">{eyebrow}</p>
      <div className="summary-value">{value}</div>
      <div className="summary-detail">
        <Icon size={14} strokeWidth={2.2} />
        <span>{detail}</span>
      </div>
    </article>
  );
}

export default function DashboardTab({
  totalMonthlyIncome,
  totalMonthlySpent,
  availableToSave,
  totalMonthlySaved,
  currentSavingsBalance,
  savings,
  savingsProgress,
  categorySpendSummary,
  spendByCategoryData,
  monthlyExpenseCount,
  monthlyTransferCount,
}) {
  const totalCategorySpend = spendByCategoryData.reduce((sum, item) => sum + item.value, 0);
  const leadCategory = spendByCategoryData[0];
  const leadShare = totalCategorySpend > 0 ? (leadCategory?.value || 0) / totalCategorySpend : 0;
  const progressOffset = RING_CIRCUMFERENCE * (1 - leadShare);
  const categoryRows = spendByCategoryData.slice(0, 3);

  return (
    <div className="dashboard-stack">
      <section className="summary-grid">
        <SummaryCard
          eyebrow="Income"
          value={formatCurrency(totalMonthlyIncome)}
          detail={
            totalMonthlyIncome > 0
              ? `${formatCurrency(totalMonthlyIncome)} recorded this month`
              : "No income recorded yet"
          }
          accent="blue"
          icon={TrendingUp}
        />

        <SummaryCard
          eyebrow="Total spent"
          value={formatCurrency(totalMonthlySpent)}
          detail={`${monthlyExpenseCount} ${
            monthlyExpenseCount === 1 ? "transaction" : "transactions"
          }`}
          accent="yellow"
          icon={ShoppingBag}
        />

        <SummaryCard
          eyebrow="Available to save"
          value={formatCurrency(availableToSave)}
          detail={availableToSave >= 0 ? "Ready to move into savings" : "Over budget right now"}
          accent="yellow"
          highlight
          icon={AlertTriangle}
        />

        <SummaryCard
          eyebrow="Actually transferred"
          value={formatCurrency(totalMonthlySaved)}
          detail={
            monthlyTransferCount > 0
              ? `${monthlyTransferCount} ${
                  monthlyTransferCount === 1 ? "transfer" : "transfers"
                } logged`
              : "Pending transfers"
          }
          accent="blue"
          icon={Clock3}
        />
      </section>

      <section className="insights-grid">
        <article className="panel-card panel-card-large">
          <div className="panel-header">
            <div>
              <h3>Spend by category</h3>
              <p>Where your money goes</p>
            </div>

            <button type="button" className="text-action">
              <span>Details</span>
              <ArrowRight size={14} strokeWidth={2.4} />
            </button>
          </div>

          <div className="category-panel-body">
            <div className="category-ring-wrap">
              <svg className="category-ring" viewBox="0 0 192 192" aria-hidden="true">
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  fill="transparent"
                  stroke="#c3dae833"
                  strokeWidth="16"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  fill="transparent"
                  stroke="#432f2e"
                  strokeWidth="16"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={progressOffset}
                  strokeLinecap="round"
                />
              </svg>

              <div className="category-ring-copy">
                <span>{Math.round(leadShare * 100)}%</span>
                <small>{leadCategory?.name || "No spend yet"}</small>
              </div>
            </div>

            <div className="category-list">
              {categoryRows.length > 0 ? (
                categoryRows.map((item, index) => {
                  const width = totalCategorySpend > 0 ? (item.value / totalCategorySpend) * 100 : 0;

                  return (
                    <div key={item.name} className={`category-row ${index > 0 ? "is-muted" : ""}`}>
                      <div className="category-row-head">
                        <span className="category-name">
                          <span
                            className="category-dot"
                            style={{ backgroundColor: CATEGORY_COLORS[index] || CATEGORY_COLORS[0] }}
                          />
                          {item.name}
                        </span>
                        <strong>{formatCurrency(item.value)}</strong>
                      </div>

                      <div className="category-track">
                        <div
                          className="category-fill"
                          style={{
                            width: `${width}%`,
                            backgroundColor: CATEGORY_COLORS[index] || CATEGORY_COLORS[0],
                          }}
                        />
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="empty-copy">
                  No spending categories yet. Add a transaction to bring this chart to life.
                </div>
              )}
            </div>
          </div>
        </article>

        <div className="dashboard-side-stack">
          <article className="panel-card">
            <div className="panel-header simple">
              <div>
                <h3>Monthly split</h3>
              </div>
            </div>

            <div className="split-list">
              <div className="split-row essential">
                <div className="split-row-copy">
                  <div className="split-icon">E</div>
                  <span>Essential</span>
                </div>
                <strong>{formatCurrency(categorySpendSummary.Essential)}</strong>
              </div>

              <div className="split-row optional">
                <div className="split-row-copy">
                  <div className="split-icon">O</div>
                  <span>Optional</span>
                </div>
                <strong>{formatCurrency(categorySpendSummary.Optional)}</strong>
              </div>

              <div className="split-row balance">
                <div className="split-row-copy">
                  <div className="split-icon dark">S</div>
                  <span>Savings balance</span>
                </div>
                <strong>{formatCurrency(currentSavingsBalance)}</strong>
              </div>
            </div>
          </article>

          <article className="goal-card">
            <div className="goal-card-glow" />
            <div className="goal-card-head">
              <h3>Savings goal progress</h3>
              <span className="goal-badge">Yearly target</span>
            </div>

            <div className="goal-metrics">
              <div>
                <span className="goal-percent">{savingsProgress.toFixed(1)}%</span>
              </div>
              <span className="goal-caption">
                {formatCurrency(currentSavingsBalance)} of {formatCurrency(savings.yearlyGoal)}
              </span>
            </div>

            <div className="goal-track">
              <div
                className="goal-fill"
                style={{ width: `${Math.min(Math.max(savingsProgress, 2), 100)}%` }}
              />
            </div>

            <p className="goal-quote">
              "The best time to start was yesterday. The second best time is now."
            </p>
          </article>
        </div>
      </section>

      <article className="hero-card">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp4mK36znZbi6HnQ3fvTEm2JUT7WfhMR4Z_z0r1MKugvKuthDYesNPpDSuYWxSo-n5hiwFI2aWNQmsiTedfyv3blGHayGxhwMvidI22dFTkNB6Ih_D8umx9HuSHTdh3HVilyHZNuu80szjkak6aveynkludmz8v7Lvm4-4B-jc7PbNJUVClwnbC0SvlIVcxlbNWeGNqpReGSOC6kKfPDgyWWYiA7Yvj6wBjhJqm-2URB3pn0w7SLC8PGLZi_c7TeArfltX-syIbWY"
          alt="Minimal workspace with notebook, pen, and laptop"
        />
        <div className="hero-overlay">
          <h4>Financial peace of mind.</h4>
          <p>Your serenity starts with a single step towards mindfulness in spending.</p>
        </div>
      </article>
    </div>
  );
}
