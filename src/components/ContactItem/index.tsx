import { UseDialogDelete } from './UseDialogDelete';
import { UseTableCell } from './useTableCell';
import React, { FC, useState } from "react";
import { Contact, deleteContact } from "@/store/contactSlice";
import { AppDispatch } from "@/store";

interface ContactItemProps {
  contact: Contact;
  handleEdit: (id: number) => void;
  dispatch: AppDispatch;
  rowIndex: number;
  setSnackbar: React.Dispatch<React.SetStateAction<{
    open: boolean;
    message: string;
    severity: 'success' | 'error' | 'warning' | 'info';
  }>>
}

const ContactItem: FC<ContactItemProps> = ({
  contact,
  setSnackbar,
  handleEdit,
  dispatch,
  rowIndex
}) => {
  const { id, firstName, lastName, phone } = contact

  const [openDialog, setOpenDialog] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleDelete = () => {
    if (id === undefined) {

      setSnackbar({
        open: true,
        message: 'Unable to delete: missing ID.',
        severity: 'error'
      });
      return
    };

    dispatch(deleteContact({ id }));
    setOpenDialog(false);
    setSnackbar({
      open: true,
      message: 'Contact deleted successfully.',
      severity: 'success',
    });
    setTimeout(() => {
      setSnackbar(prevSnackbar => ({
        ...prevSnackbar,
        open: false,
      }));
    }, 3000);
  }

  return (
    <>
      <UseTableCell
        rowIndex={rowIndex}
        firstName={firstName}
        lastName={lastName}
        phone={phone}
        id={id}
        onEdit={handleEdit}
        onDeleteClick={() => setOpenDialog(true)}
      />
      <UseDialogDelete
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        firstName={firstName}
        lastName={lastName}
        handleDelete={handleDelete}
      />
    </>
  )
}

export default ContactItem