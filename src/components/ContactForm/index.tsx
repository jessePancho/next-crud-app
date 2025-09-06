import React, { FC } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useContactStyle } from "./useContactStyle";
import { Contact } from "@/store/contactSlice";
import { AppDispatch } from "@/store";
import { useContactForm } from "./useContactForm";
import FeedbackSnackbar from "../FeedbackSnackbar";

interface ContactFormProps {
  dispatch: AppDispatch;
  dataToEdit?: Contact;
  toggleModal?: () => void;
}

type EditableContactField = keyof Omit<Contact, 'id'>;

const editableFields: { label: string; name: EditableContactField; type?: string }[] = [
  { label: "First Name", name: "firstName" },
  { label: "Last Name", name: "lastName" },
  { label: "Phone", name: "phone", type: "tel" },
];

const initialState: Contact = {
  firstName: '',
  lastName: '',
  phone: ''
};

const ContactForm: FC<ContactFormProps> = (props) => {
  const styles = useContactStyle();

  const {
    contact,
    errorMsg,
    snackBar,
    setSnackbar,
    handleChange,
    handleSubmit,
  } = useContactForm(props);

  return (
    <>
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        autoComplete="off"
        sx={styles.contactForm}
        aria-labelledby="contact-form"
      >
        {errorMsg && <Typography role='alert' color="error" variant="body1">{errorMsg}</Typography>}

        {editableFields.map(({ label, name, type }) => (
          <TextField
            key={name}
            placeholder={label}
            id={name}
            aria-label={label}
            name={name}
            type={type ?? "text"}
            value={contact[name]}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            sx={styles.textFields}
          />
        ))}
        <Button
          type="submit"
          variant="contained"
          color="primary"
          aria-label="submit-contact"
          sx={styles.submitBtn}
        >
          {props.dataToEdit ? 'Update Contact' : 'Add Contact'}
        </Button>
      </Box>
      <FeedbackSnackbar
        aria-live="polite"
        open={snackBar.open}
        message={snackBar.message}
        severity={snackBar.severity}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
      />
    </>
  )
}

export default ContactForm;