import { text } from 'stream/consumers';

const useContactList = () => {
  return {
    // tableContainer: {
    //   maxWidth: '500px',
    // },
    contactsListHeader: {
      '& tr': {
        backgroundColor: '#1d1c28',
        color: '#d5d5a7', // olive-tinted light yellow for headers
        '& th': {
          borderBottom: '1px solid #3c3c4e',
        },
      },
    },
    contactHeaderCell: {
      color: '	#e0e0e0',
    },
    contactListTable: {
      borderCollapse: 'collapse',
      '& th, & td': {
        border: '1px solid #3c3c4e',
        textAlign: 'center',
        padding: '8px',
      },
    },
    contactsList: {
      // borderRadius: '12px', // soft round corners
      // boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)', // subtle depth
      // backgroundColor: '#fff', // ensures shadow is visible on dark modal backdrop
      display: 'flex',
      maxWidth: '500px', // <-- Match this to the form
      width: '100%',
      flexDirection: 'column',
      justifyContent: 'flex-start',
      alignItems: 'center',
    },
    contactsListCell: {
      color: '#ffff',
    },
    contactsListTitle: {
      textAlign: 'center',
      color: '#ccc',
      fontWeight: 500,
      mt: 5,
      mb: 2,
      borderBottom: '1px solid #7f5af0',
      display: 'inline-block',
      px: 2,
    },
    contactsTableContainer: {
      // background: '#1D1C28',
      maxWidth: '100%',
      height: 'auto',
      overflow: 'auto',
    },
    contactsListTable: {
      '&, & tr, & th, & td': {
        padding: '5px 20px',
        // border: '#3c3c4e',
      },
    },
    // contactsList
  };
};

export default useContactList;
