import React from "react";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

const SortSelect = ({ sortBy, setSortBy }) => (
  <FormControl size="small" sx={{ minWidth: 180, ml: 2 }}>
    <InputLabel>Sort By</InputLabel>
    <Select
      value={sortBy}
      label="Sort By"
      onChange={(e) => setSortBy(e.target.value)}
    >
      <MenuItem value="none">None</MenuItem>
      <MenuItem value="name">Name (A–Z)</MenuItem>
      <MenuItem value="company">Company (A–Z)</MenuItem>
    </Select>
  </FormControl>
);

export default SortSelect;
