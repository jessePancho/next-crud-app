import { useEffect, useState } from "react";
import ContactForm from "@/components/ContactForm";
import Header from "@/components/Header";
import { Contact } from "@/store/contactSlice";
import { useFormStyle } from "@/styles/useFormStyles";
import { Box } from "@mui/material";
import ContactLIst from "@/components/ContactList";
import EditModal from "@/components/EditModal";
import { useDispatch, useSelector } from "react-redux";
import { Rootstate, AppDispatch } from "@/store";

export default function Home() {
  const contacts = useSelector((state: Rootstate) => state.contacts.contacts);
  const dispatch = useDispatch<AppDispatch>();
  const [showModal, setShowModal] = useState(false)
  const [dataToEdit, setDataToEdit] = useState<Contact | undefined>(undefined)

  useEffect(() => {
    if (!showModal) {
      setDataToEdit(undefined);
    }
  }, [showModal])

  const toggleModal = () => {
    setShowModal((show) => !show);
  }

  const handleEdit = (id: number) => {
    setDataToEdit(contacts.find((contact) => contact.id === id))
    toggleModal();
  }
  const styles = useFormStyle();
  return (
    <Box
      sx={styles.pageContainer}
    >
      <Box sx={styles.mainContainer}>
        <Header />
        <ContactForm
          dispatch={dispatch}
        />
        <hr />
        {contacts.length > 0 &&
          <ContactLIst
            contacts={contacts}
            handleEdit={handleEdit}
            dispatch={dispatch}
          />}
      </Box>
      <EditModal
        showModal={showModal}
        dataToEdit={dataToEdit}
        toggleModal={toggleModal}
        dispatch={dispatch}
      />
    </Box>
  );
}


// Getting to know Typescript https://mobisoftinfotech.com/resources/blog/learn-typescript-with-react-by-building-a-crud-application