export const colors = {
  background: "#f8fafb",
  surface: "#ffffff",
  surfaceAlt: "#f1f5f9",
  border: "rgba(67, 47, 46, 0.12)",
  text: "#432f2e",
  textSoft: "rgba(67, 47, 46, 0.65)",
  primary: "#432f2e",
  primaryAlt: "#5a403f",
  blue: "#c3dae8",
  blueSoft: "rgba(195, 218, 232, 0.28)",
  yellow: "#feefb6",
  yellowSoft: "rgba(254, 239, 182, 0.32)",
  success: "#2f7d68",
  warning: "#a16207",
  danger: "#b45309",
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
    borderRadius: 28,
    padding: 24,
    boxShadow: "0 20px 40px rgba(67, 47, 46, 0.05)",
  };
}

export function sectionCardStyle() {
  return {
    ...cardStyle(),
    padding: 28,
  };
}

export function inputStyle() {
  return {
    width: "100%",
    padding: "13px 16px",
    borderRadius: 18,
    border: `1px solid ${colors.border}`,
    background: colors.surface,
    fontSize: 14,
    fontFamily: "Manrope, sans-serif",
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
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  };
}

export function buttonStyle(primary = false, accent = false) {
  if (accent) {
    return {
      padding: "12px 18px",
      borderRadius: 999,
      border: "none",
      background: colors.yellow,
      color: colors.text,
      cursor: "pointer",
      fontSize: 14,
      fontWeight: 800,
      fontFamily: "Manrope, sans-serif",
      boxShadow: "0 12px 24px rgba(67, 47, 46, 0.08)",
    };
  }

  return {
    padding: "12px 18px",
    borderRadius: 999,
    border: "none",
    background: primary ? colors.primary : colors.blueSoft,
    color: primary ? colors.yellow : colors.text,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 800,
    fontFamily: "Manrope, sans-serif",
    boxShadow: primary
      ? "0 14px 28px rgba(67, 47, 46, 0.18)"
      : "0 10px 20px rgba(67, 47, 46, 0.06)",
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
    fontWeight: 700,
    fontFamily: "Manrope, sans-serif",
  };
}

export function tableHeaderCellStyle() {
  return {
    padding: "14px 0",
    fontSize: 11,
    color: colors.textSoft,
    fontWeight: 800,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  };
}

export function tableCellStyle() {
  return {
    padding: "16px 0",
    fontSize: 14,
    color: colors.text,
    verticalAlign: "middle",
  };
}

export function metricLabelStyle() {
  return {
    color: colors.textSoft,
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  };
}

export function metricValueStyle() {
  return {
    fontSize: 32,
    fontWeight: 800,
    marginTop: 10,
    letterSpacing: "-0.04em",
    color: colors.text,
    fontFamily: "Plus Jakarta Sans, sans-serif",
  };
}
