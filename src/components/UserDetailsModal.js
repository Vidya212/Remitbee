import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";

const UserDetailsModal = ({ open, onClose, user }) => {
  if (!user) return null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{user.name}</DialogTitle>
      <DialogContent dividers>
        <DialogContentText>
          <Typography variant="body2"><strong>Company:</strong> {user.company?.name}</Typography>
          <Typography variant="body2"><strong>Email:</strong> {user.email}</Typography>
          <Typography variant="body2"><strong>Phone:</strong> {user.phone}</Typography>
          <Typography variant="body2"><strong>Website:</strong> {user.website}</Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            <strong>Address:</strong> {user.address?.suite}, {user.address?.street},{" "}
            {user.address?.city} ({user.address?.zipcode})
          </Typography>
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserDetailsModal;
