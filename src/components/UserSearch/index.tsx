import { TextField } from "@mui/material";
import { FC, useState } from "react";

const UserSearch: FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const handleSearch = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSearchTerm(event.target.value);
  };

  return (
    <>
      <TextField
        sx={{ border: '2px dotted red' }}
        type="text"
        name="searchTerm"
        value={searchTerm}
        placeholder="Type something!"
        onChange={handleSearch}
      />
      {searchTerm && <div>SearchTerm: {searchTerm}</div>}
      <hr />
    </>
  )
}

export default UserSearch