const facts = [
  ["30+", "Client projects delivered"],
  ["10+", "Industries worked with"],
  ["6+", "International clients"],
];

export default function Proof() {
  return (
    <ul className="proof-strip" aria-label="Selected results">
      {facts.map(([value, label]) => (
        <li key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}
