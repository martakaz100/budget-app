export function formatCurrency(value) {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
  }).format(Number(value || 0));
}

export function monthLabel(monthValue) {
  const [year, month] = monthValue.split("-");
  const date = new Date(Number(year), Number(month) - 1, 1);
  return date.toLocaleString("en-GB", { month: "long", year: "numeric" });
}

export function getMonthFromDate(dateString) {
  if (!dateString) return "";
  return dateString.slice(0, 7);
}