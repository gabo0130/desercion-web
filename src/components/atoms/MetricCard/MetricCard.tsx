type MetricCardProps = {
  label: string;
  value: string;
};

export function MetricCard({ label, value }: MetricCardProps) {
  return (
    <article
      style={{
        background: "#FFFFFF",
        borderRadius: 12,
        padding: "20px 24px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
      }}
    >
      <p
        style={{
          fontSize: 12,
          color: "#9CA3AF",
          fontWeight: 700,
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          marginBottom: 8,
          marginTop: 0,
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontSize: 32,
          fontWeight: 700,
          color: "#1A1F2E",
          margin: 0,
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {value}
      </p>
    </article>
  );
}
