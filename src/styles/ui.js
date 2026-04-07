export const colors = {
  background: "#432F2E",
  surface: "#FFFFFF",
  surfaceAlt: "#FAF7FA",
  border: "#E9DCE5",
  text: "#430023",
  textSoft: "#7A5A6B",
  primary: "#430023",
  primaryAlt: "#89004A",
  pink: "#F5A9D0",
  pinkStrong: "#E58BBE",
  aqua: "#7CCDDD",
  success: "#0F766E",
  warning: "#B45309",
  danger: "#B91C1C",
};

export const spacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export function cardStyle() {
  return {
    background: colors.surface,
    border: `1px solid ${colors.border}`,
    borderRadius: 24,
    padding: 20,
    boxShadow: "0 10px 24px rgba(67, 0, 35, 0.06)",
  };
}

export function sectionCardStyle() {
  return {
    ...cardStyle(),
    padding: 24,
  };
}

export function inputStyle() {
  return {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 14,
    border: `1px solid ${colors.border}`,
    background: "#FFFFFF",
    fontSize: 14,
    color: colors.text,
    boxSizing: "border-box",
    outline: "none",
  };
}

export function labelStyle() {
  return {
    display: "block",
    fontSize: 12,
    marginBottom: 6,
    color: colors.textSoft,
    fontWeight: 600,
  };
}

export function buttonStyle(primary = false, pink = false) {
  if (pink) {
    return {
      padding: "11px 18px",
      borderRadius: 999,
      border: "none",
      background: colors.pink,
      color: "#FFFFFF",
      cursor: "pointer",
      fontSize: 14,
      fontWeight: 700,
      boxShadow: "0 6px 14px rgba(229, 139, 190, 0.22)",
    };
  }

  return {
    padding: "11px 18px",
    borderRadius: 999,
    border: "none",
    background: primary ? colors.primary : "#FFFFFF",
    color: primary ? "#FFFFFF" : colors.text,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 700,
    boxShadow: primary
      ? "0 6px 14px rgba(67, 0, 35, 0.18)"
      : "0 4px 10px rgba(67, 0, 35, 0.06)",
  };
}

export function ghostButtonStyle() {
  return {
    padding: "10px 14px",
    borderRadius: 999,
    border: "none",
    background: "transparent",
    color: colors.textSoft,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 600,
  };
}

export function tableHeaderCellStyle() {
  return {
    padding: "12px 0",
    fontSize: 12,
    color: colors.textSoft,
    fontWeight: 700,
    letterSpacing: "0.02em",
    textTransform: "uppercase",
  };
}

export function tableCellStyle() {
  return {
    padding: "14px 0",
    fontSize: 14,
    color: colors.text,
    verticalAlign: "middle",
  };
}

export function metricLabelStyle() {
  return {
    color: colors.textSoft,
    fontSize: 13,
    fontWeight: 600,
  };
}

export function metricValueStyle() {
  return {
    fontSize: 30,
    fontWeight: 700,
    marginTop: 10,
    letterSpacing: "-0.02em",
    color: colors.text,
  };
}
