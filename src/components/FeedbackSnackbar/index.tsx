import { Alert, Snackbar, AlertColor } from "@mui/material";
import React, { FC } from "react";

interface FeedbackSnackbarProps {
  open: boolean;
  message: string;
  severity: 'success' | 'error' | 'warning' | 'info';
  onClose: () => void;
  autoHideDuration?: number;
}

const FeedbackSnackbar: FC<FeedbackSnackbarProps> = ({
  open,
  message,
  severity,
  onClose,
  autoHideDuration = 4000,
}) => {
  return (
    <Snackbar
      open={open}
      onClose={onClose}
      autoHideDuration={autoHideDuration}
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
    >
      <Alert
        severity={severity}
        onClose={onClose}
        sx={{
          width: "100%",
          backgroundColor: "#2a2a40",
          color: "#fff",
          borderLeft: "4px solid #7f5af0",
        }}
      >
        {message}
      </Alert>
    </Snackbar>
  )
}

export default FeedbackSnackbar