
import { Contact } from "@/store/contactSlice";
import { Dialog, DialogContent, DialogTitle, IconButton } from "@mui/material";
import { FC } from "react";
import ContactForm from "../ContactForm";
import { AppDispatch } from "@/store";
import useDialogStyle from "./useDialogStyle";

interface EditModalProps {
  showModal: boolean;
  dataToEdit: Contact | undefined;
  toggleModal: () => void;
  dispatch: AppDispatch;
}

const EditModal: FC<EditModalProps> = ({
  toggleModal,
  dataToEdit,
  showModal,
  dispatch
}) => {
  const styles = useDialogStyle();
  return (
    <Dialog open={showModal} onClose={toggleModal} fullWidth maxWidth="sm">
      <DialogTitle sx={styles.dialogTitle}>
        Update Contact
        <IconButton
          aria-label="close"
          onClick={toggleModal}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500]
          }}
        >
        </IconButton>
      </DialogTitle>

      <DialogContent sx={styles.dialogContent} dividers>
        <ContactForm
          dispatch={dispatch}
          dataToEdit={dataToEdit}
          toggleModal={toggleModal}
        />
      </DialogContent>
    </Dialog>
  )
}

export default EditModal