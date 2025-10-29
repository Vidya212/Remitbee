import React, { useEffect, useState, useMemo } from "react";
import {
  CircularProgress,
  Box,
  Alert,
  Typography,
  Pagination,
  Stack,
} from "@mui/material";
import { fetchUsers } from "../services/api";
import SearchBar from "../components/SearchBar";
import UserCard from "../components/UserCard";
import SortSelect from "../components/SortSelect";
import UserDetailsModal from "../components/UserDetailsModal";

const USERS_PER_PAGE = 6;

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [q, setQ] = useState("");
  const [sortBy, setSortBy] = useState("none");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch {
        setError("Failed to fetch users.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // Filter + sort
  const processed = useMemo(() => {
    let list = [...users];
    const term = q.trim().toLowerCase();
    if (term) list = list.filter((u) => u.name.toLowerCase().includes(term));
    if (sortBy === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "company")
      list.sort((a, b) => a.company?.name.localeCompare(b.company?.name));
    return list;
  }, [users, q, sortBy]);

  // Pagination
  const totalPages = Math.ceil(processed.length / USERS_PER_PAGE);
  const start = (page - 1) * USERS_PER_PAGE;
  const paginated = processed.slice(start, start + USERS_PER_PAGE);

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
        <SearchBar value={q} onChange={(e) => setQ(e.target.value)} />
        <SortSelect sortBy={sortBy} setSortBy={setSortBy} />
      </Box>

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
          <CircularProgress />
        </Box>
      )}
      {error && (
        <Box sx={{ mt: 3 }}>
          <Alert severity="error">{error}</Alert>
        </Box>
      )}

      {!loading && !error && processed.length === 0 && (
        <Alert severity="info">No users found for "{q}"</Alert>
      )}

      {!loading && !error && processed.length > 0 && (
        <>
          <Box sx={{ mb: 1 }}>
            <Typography variant="subtitle2" color="text.secondary">
              Showing {paginated.length} of {processed.length} users
            </Typography>
          </Box>
          <div className="user-grid" role="list">
            {paginated.map((user) => (
              <div key={user.id} role="listitem">
                <UserCard user={user} onClick={setSelectedUser} />
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <Stack sx={{ alignItems: "center", mt: 3 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={(e, v) => setPage(v)}
                color="primary"
              />
            </Stack>
          )}
        </>
      )}

      <UserDetailsModal
        open={Boolean(selectedUser)}
        onClose={() => setSelectedUser(null)}
        user={selectedUser}
      />
    </Box>
  );
};

export default UserList;
