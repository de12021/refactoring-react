import { useMemo, useState } from "react";
import { getUsers } from "./services/userService";
import useFetch from "./hooks/useFetch";
import SearchInput from "./components/SearchInput";
import UserList from "./components/UserList";

export default function App() {
  const [search, setSearch] = useState("");

  const { data, loading, error } = useFetch(getUsers);

  const users = useMemo(() => {
    return data.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [data, search]);

  return (
    <div className="box">
      <div className="card">
        <h1>Users Search</h1>

        <SearchInput value={search} onChange={setSearch} />

        {loading && <p className="text">Loading...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !error && <UserList users={users} />}
      </div>
    </div>
  );
}