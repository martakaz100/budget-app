export function getJointAdjustedAmount(transaction) {
  const raw = Number(transaction.amount || 0);
  return transaction.account === "Joint" ? raw / 2 : raw;
}