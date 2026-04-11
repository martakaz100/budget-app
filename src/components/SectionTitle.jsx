export default function SectionTitle({ title, subtitle }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h2
        style={{
          margin: 0,
          fontSize: 30,
          lineHeight: 1,
          letterSpacing: "-0.04em",
          fontFamily: '"Plus Jakarta Sans", sans-serif',
        }}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          style={{
            margin: "10px 0 0",
            color: "rgba(67, 47, 46, 0.6)",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
