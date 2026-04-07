export default function SectionTitle({ title, subtitle }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h2 style={{ margin: 0, fontSize: 24 }}>{title}</h2>
      {subtitle ? (
        <p style={{ margin: "6px 0 0", color: "#6b7280", fontSize: 14 }}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}