import { Contact, addContact, updateContact } from '@/store/contactSlice';
import { useState } from 'react';
import { AppDispatch } from '@/store';

interface UseContactFromProps {
  dispatch: AppDispatch;
  dataToEdit?: Contact;
  toggleModal?: () => void;
}

export const useContactForm = ({
  dispatch,
  dataToEdit,
  toggleModal,
}: UseContactFromProps) => {
  const [contact, setContact] = useState({
    firstName: dataToEdit?.firstName || '',
    lastName: dataToEdit?.lastName || '',
    phone: dataToEdit?.phone || '',
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [snackBar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'info' as 'success' | 'error' | 'warning' | 'info',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setContact((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { firstName, lastName, phone } = contact;
    const nameRegex = /^[A-Za-z\s'-]+$/;

    if (!firstName || !lastName || !phone) {
      return setSnackbar({
        open: true,
        message: 'Please fill in all fields.',
        severity: 'warning',
      });
    }

    if (!nameRegex.test(firstName) || !nameRegex.test(lastName)) {
      return setSnackbar({
        open: true,
        message: 'Names cannot have special characters.',
        severity: 'warning',
      });
    }

    if (!/^\d{11}$/.test(phone)) {
      return setErrorMsg('Please enter a valid 11-digit phone number.');
    }

    if (!dataToEdit) {
      dispatch(addContact({ id: Date.now(), ...contact }));
    } else if (dataToEdit.id !== undefined) {
      dispatch(
        updateContact({
          id: dataToEdit.id,
          updates: { id: Date.now(), ...contact },
        })
      );
      toggleModal?.();
    }

    setSnackbar({
      open: true,
      message: dataToEdit ? 'Updated!' : 'Added!',
      severity: 'success',
    });
    setErrorMsg('');
    setContact({ firstName: '', lastName: '', phone: '' });
  };

  return {
    contact,
    errorMsg,
    snackBar,
    setSnackbar,
    handleChange,
    handleSubmit,
  };
};
