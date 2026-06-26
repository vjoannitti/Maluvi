export default function SectionHeading({ eyebrow, title }) {
  return (
    <div>
      <p
        style={{
          fontSize: "12px",
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "#C9667A",
          fontWeight: 600,
          margin: "0 0 8px",
        }}
      >
        {eyebrow}
      </p>
      <h2
        style={{
          fontFamily: "'Fraunces', serif",
          fontSize: "26px",
          fontWeight: 600,
          margin: 0,
          color: "#3D2B2E",
        }}
      >
        {title}
      </h2>
    </div>
  );
}
