import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Avatar,
  Box,
  Divider,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";

const UserCard = ({ user, onClick }) => {
  const { name, company } = user;

  return (
    <Card
      className="user-card"
      variant="outlined"
      onClick={() => onClick(user)}
      sx={{ cursor: "pointer" }}
    >
      <CardContent>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar sx={{ bgcolor: "#1976d2" }}>
            <PersonIcon />
          </Avatar>
          <Box>
            <Typography variant="h6">{name}</Typography>
            <Typography variant="caption" color="text.secondary">
              {company?.name}
            </Typography>
          </Box>
        </Box>
        <Divider sx={{ my: 1.5 }} />
        <Typography variant="body2" color="text.secondary">
          Click to view details
        </Typography>
      </CardContent>
    </Card>
  );
};

export default UserCard;
