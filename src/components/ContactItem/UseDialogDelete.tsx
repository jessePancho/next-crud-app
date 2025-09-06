import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from "@mui/material";
import React, { FC } from "react";

interface UseDialogDeleteProps {
  openDialog: boolean;
  setOpenDialog: (open: boolean) => void;
  firstName: string;
  lastName: string;
  handleDelete: () => void;
}

export const UseDialogDelete: FC<UseDialogDeleteProps> = ({
  openDialog,
  setOpenDialog,
  firstName,
  lastName,
  handleDelete
}) => {
  return (
    <Dialog open={openDialog} onClose={() => setOpenDialog(false)} slotProps={{
      paper: {
        sx: {
          backgroundColor: "#2a2a40",
          color: "#fff",
          border: "1px solid #7f5af0",
          borderRadius: 2
        }
      }
    }}>
      <DialogTitle sx={{
        fontWeight: 'bold'
      }}>
        Confirm Deletion
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2">
          Are you sure you want to delete <b>{firstName} {lastName}</b>?
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setOpenDialog(false)} color="inherit">
          Cancel
        </Button>
        <Button onClick={handleDelete} color="error" variant="contained">
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  )
}
