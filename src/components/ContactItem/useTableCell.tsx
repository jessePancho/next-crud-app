import { IconButton, TableCell, TableRow } from "@mui/material";
import React, { FC } from "react";
import { AiFillDelete, AiFillEdit } from "react-icons/ai";
import useItemStyles from "./useItemStyles";

interface UseTableCellProps {
  firstName: string;
  lastName: string;
  phone: string;
  id?: number;
  rowIndex: number;
  onEdit: (id: number) => void;
  onDeleteClick: () => void;
}

export const UseTableCell: FC<UseTableCellProps> = ({
  rowIndex,
  firstName,
  lastName,
  phone,
  id,
  onEdit,
  onDeleteClick,
}) => {
  const styles = useItemStyles();

  return (
    <TableRow
      sx={{
        backgroundColor: rowIndex % 2 === 1 ? "#2b2b3a" : "#22222f",
      }}
    >
      <TableCell sx={styles.cellItems}>{firstName} {lastName}</TableCell>
      <TableCell sx={styles.cellItems}>{phone}</TableCell>
      <TableCell align="center">
        <IconButton onClick={() => id !== undefined && onEdit(id)}>
          <AiFillEdit style={styles.cellItems} size={20} />
        </IconButton>
      </TableCell>
      <TableCell align="center">
        <IconButton color="error" onClick={onDeleteClick}>
          <AiFillDelete size={20} />
        </IconButton>
      </TableCell>
    </TableRow>
  );
};
