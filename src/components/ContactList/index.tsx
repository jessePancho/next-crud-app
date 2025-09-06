import { AppDispatch } from "@/store";
import { Contact } from "@/store/contactSlice";
import React, { FC, useState } from "react"
import ContactItem from "../ContactItem";
import useContactList from "./useContactList";
import FeedbackSnackbar from "../FeedbackSnackbar";

import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';

interface ContactListProps {
  contacts: Contact[];
  handleEdit: (id: number) => void;
  dispatch: AppDispatch;
}

const headers = ['Name', 'Phone', 'Edit', 'Delete'];

const ContactLIst: FC<ContactListProps> = ({
  contacts,
  handleEdit,
  dispatch
}) => {
  const styles = useContactList();
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'info' as 'success' | 'error' | 'warning' | 'info',
  });

  return (
    <>
      <Box sx={styles.contactsList}>
        <Typography variant="h5" sx={styles.contactsListTitle} gutterBottom>
          List of Contacts
        </Typography>

        <TableContainer component={Paper} sx={styles.contactsTableContainer}>
          <Table sx={styles.contactListTable} >
            <TableHead sx={styles.contactsListHeader}>
              <TableRow >
                {headers.map((item) => (
                  <TableCell sx={styles.contactHeaderCell}>
                    <strong>{item}</strong>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {contacts.map((contact, index) => (
                <ContactItem
                  contact={contact}
                  rowIndex={index}
                  dispatch={dispatch}
                  handleEdit={handleEdit}
                  key={contact.id}
                  setSnackbar={setSnackbar}
                />
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
      <FeedbackSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        autoHideDuration={3000}
      />
    </>
  )
}

export default ContactLIst