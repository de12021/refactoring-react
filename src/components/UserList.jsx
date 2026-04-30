export default function UserList({ users }) {
  if (users.length === 0) {
    return <p className="text">No users found</p>;
  }

  return (
    <div className="list">
      {users.map((item) => (
        <div className="user" key={item.id}>
          {item.name}
        </div>
      ))}
    </div>
  );
}