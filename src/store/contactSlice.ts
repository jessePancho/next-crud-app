import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Contact {
  id?: number;
  firstName: string;
  lastName: string;
  phone: string;
}

interface ContactState {
  contacts: Contact[];
}

const initialState: ContactState = {
  contacts: [],
};

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addContact: (state, action: PayloadAction<Contact>) => {
      state.contacts.push(action.payload);
    },
    updateContact: (
      state,
      action: PayloadAction<{ id: number; updates: Partial<Contact> }>
    ) => {
      const { id, updates } = action.payload;
      const existingContact = state.contacts.find(
        (contact) => contact.id === action.payload.id
      );
      if (existingContact) {
        Object.assign(existingContact, updates);
      }
    },
    deleteContact: (state, action: PayloadAction<{ id: number }>) => {
      state.contacts = state.contacts.filter(
        (contact) => contact.id !== action.payload.id
      );
    },
    clearContacts: (state) => {
      state.contacts = [];
    },
  },
});

export const { addContact, updateContact, deleteContact, clearContacts } =
  contactsSlice.actions;

export default contactsSlice.reducer;
