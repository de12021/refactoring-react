export default function SearchInput({ value, onChange }) {
  return (
    <input
      className="inp"
      type="text"
      placeholder="Search users..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}