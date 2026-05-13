import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [users, setUsers] = useState([]);

  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(false);

  const [hasMore, setHasMore] = useState(true);

  const limit = 10;

  // FETCH USERS
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get(
        `http://localhost:5000/api/users?page=${page}&limit=${limit}`
      );

      // APPEND USERS
      setUsers((prev) => [...prev, ...data.users]);

      // CHECK IF MORE DATA EXISTS
      if (page >= data.totalPages) {
        setHasMore(false);
      }

      setLoading(false);
    } catch (error) {
      console.log(error);

      setLoading(false);
    }
  };

  // FETCH WHEN PAGE CHANGES
  useEffect(() => {
    fetchUsers();
  }, [page]);

  // INFINITE SCROLL
  useEffect(() => {
    const handleScroll = () => {

      // total page height
      const scrollHeight = document.documentElement.scrollHeight;

      // how much user scrolled
      const scrollTop = document.documentElement.scrollTop;

      // visible screen height
      const clientHeight = document.documentElement.clientHeight;

      // IF USER REACHES NEAR BOTTOM
      if (
        scrollTop + clientHeight >= scrollHeight - 100 &&
        !loading &&
        hasMore
      ) {
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [loading, hasMore]);

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial",
      }}
    >
      <h1>Infinite Scroll Pagination</h1>

      <div
        style={{
          display: "grid",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {users.map((user) => (
          <div
            key={user._id}
            style={{
              border: "1px solid #ccc",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h3>{user.name}</h3>

            <p>{user.email}</p>

            <p>Age: {user.age}</p>
          </div>
        ))}
      </div>

      {loading && (
        <h2
          style={{
            marginTop: "30px",
          }}
        >
          Loading More Users...
        </h2>
      )}

      {!hasMore && (
        <h2
          style={{
            marginTop: "30px",
          }}
        >
          No More Users
        </h2>
      )}
    </div>
  );
}