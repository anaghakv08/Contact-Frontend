import { Box, Button, Card, CardContent, Modal, Switch, TextField, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { FaPhone, FaUser, FaUserEdit } from 'react-icons/fa'
import { FcLike } from 'react-icons/fc'
import { IoIosMail } from 'react-icons/io'
import { IoLocation } from 'react-icons/io5'
import { LuPencil } from 'react-icons/lu'
import { deleteContactAPI, getAllContactAPI, getContactAPI, updateContactAPI } from '../Service/allAPI'
import { Link } from 'react-router-dom'
import { MdDeleteSweep } from 'react-icons/md'
import Swal from 'sweetalert2'

function History() {

  const [contacts, setContacts] = useState([])

  // Modal state
  const [open, setOpen] = useState(false)
  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  // Selected contact for edit
  const [editContact, setEditContact] = useState({
    id: "",
    name: "",
    Sname: "",
    phone: "",
    mail: "",
    favour: false,
    addres: "",
    note: ""
  })

  // Fetch all contacts
  const getContact = async () => {
    try {
      const result = await getAllContactAPI()

      if(result.data){
        const sortedContacts=result.data.sort((a,b)=>
        a.name.toLowerCase().localeCompare(b.name.toLowerCase())
      )
      setContacts(sortedContacts)
      }
      
      setContacts(result.data || [])
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    getContact()
  }, [])

  // Update contact
  const updateContact = async () => {
    try {
      const result = await updateContactAPI(editContact.id, editContact);
      console.log(result);
      console.log(result.data.id);



      if (result.status === 200) {
        Swal.fire({
          title: 'Success!',
          text: 'Contact updated successfully',
          icon: 'success',
          confirmButtonText: 'Back'
        });
        handleClose();
        getContact(); // Refresh the contact list
      } else {
        Swal.fire({
          title: 'Error!',
          text: 'Error updating contact',
          icon: 'error',
          confirmButtonText: 'Back'
        });
      }
    } catch (err) {
      console.error(err)
      Swal.fire({
        title: 'Error',
        text: 'An error occurred while updating the contact',
        icon: 'error',
        confirmButtonText: 'Back'
      });
    }
  }


  //delete

  const deleteContact = async (id) => {
    try {
      const result = await deleteContactAPI(id);
      console.log(result);
      
      if (result.status === 200) {
        Swal.fire({
          title: 'Deleted!',
          text: 'Contact deleted successfully',
          icon: 'success',
          confirmButtonText: 'OK'
        });
        // setContacts(contacts.filter(contacts => contacts.id !== id));
        getContact();
      } else {
        Swal.fire({
          title: 'Error!',
          text: 'Failed to delete contact',
          icon: 'error',
          confirmButtonText: 'OK'
        });

      }
    }catch (err){
      console.error(err)
       Swal.fire({
      title: 'Error!',
      text: 'An error occurred while deleting',
      icon: 'error',
      confirmButtonText: 'OK'
    });
    }
    
  }

  

  return (
    <>
      <h1 className='mt-5 d-flex justify-content-center'>Contacts</h1>

      <div className='d-flex justify-content-end pe-5'>
        <Link to={"/liked"}>
          <Button variant='contained' color='success'>Favourite Contacts</Button>
        </Link>
      </div>

      <div className="container-fluid row pt-5">
        {contacts.length > 0 ? (
          contacts.map((contact, index) => (
            <div className="col-md-3 mb-4" key={index}>
              <Card
                sx={{
                  minWidth: 275,
                  p: 2,
                  boxShadow: 6,
                  borderRadius: 3,
                  bgcolor: "#4cdc70ff",
                  color: "#000000ff",
                  transition: "1s",
                  "&:hover": {
                    boxShadow: 10,
                    transform: "scale(1.03)",
                  },
                }}
              >
                <CardContent>
                  <div className='d-flex justify-content-end gap-2'>
                    <Button
                      variant="contained"
                      onClick={() => {
                        setEditContact(contact)
                        handleOpen();
                      }}
                      sx={{
                        minWidth: 0,
                        borderRadius: "50%",
                        p: 1.2,
                      }}
                    >
                      <FaUserEdit size={20} />
                    </Button>

                    <Button
                      variant="contained"
                      color='error'
                      onClick={() => deleteContact(contact.id)}
                      sx={{
                        minWidth: 0,
                        borderRadius: "50%",
                        p: 1.2,
                      }}
                    >
                      <MdDeleteSweep size={20} />
                    </Button>
                  </div>

                 <div className='d-flex gap-2'>
                    <Typography sx={{ display: "flex", alignItems: "center", gap: 1.5, fontSize: 18, mb: 1 }}>
                      <FaUser /> {contact.name}
                    </Typography>
  
                    {contact.Sname && (
                      <Typography sx={{ display: "flex", alignItems: "center", gap: 1.5, fontSize: 18, mb: 1 }}>
                        {contact.Sname}
                      </Typography>
                    )}
                 </div>

                  <Typography sx={{ display: "flex", alignItems: "center", gap: 1.5, fontSize: 18, mb: 1 }}>
                    <FaPhone /> {contact.phone}
                  </Typography>

                  <Typography sx={{ display: "flex", alignItems: "center", gap: 1.5, fontSize: 18, mb: 1 }}>
                    <IoIosMail /> {contact.mail}
                  </Typography>

                  {contact.favour && (
                    <Typography sx={{ display: "flex", alignItems: "center", gap: 1.5, fontSize: 19, mb: 1 }}>
                      <FcLike /> Favourite
                    </Typography>
                  )}

                  {contact.addres && (
                    <Typography sx={{ display: "flex", alignItems: "center", gap: 1.5, fontSize: 18, mb: 1 }}>
                      <IoLocation /> {contact.addres}
                    </Typography>
                  )}

                  {contact.note && (
                    <Typography sx={{ display: "flex", alignItems: "center", gap: 1.5, fontSize: 18 }}>
                      <LuPencil /> {contact.note}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </div>
          ))
        ) : (
          <Typography variant='h6' sx={{ mt: 3, textAlign: 'center', color: '#777' }}>
            No contacts added.
          </Typography>
        )}
      </div>

      {/* Modal for edit */}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            bgcolor: 'background.paper',
            borderRadius: 2,
            boxShadow: 24,
            p: 4,
            width: "50%"
          }}
        >
          <h2 id="modal-modal-title" style={{ textAlign: 'center' }}>Edit Contact</h2>

          <div className='p-2'>
            <TextField
              value={editContact.name}
              onChange={(e) => setEditContact({ ...editContact, name: e.target.value })}
              className='form-control'
              id="name"
              label="Name"
              variant="filled"
              fullWidth
            />
          </div>

          <div className='p-2'>
            <TextField
              value={editContact.Sname}
              onChange={(e) => setEditContact({ ...editContact, Sname: e.target.value })}
              className='form-control'
              id="sname"
              label="Second Name (Optional)"
              variant="filled"
              fullWidth
            />
          </div>

          <div className='p-2'>
            <TextField
              value={editContact.phone}
              onChange={(e) => setEditContact({ ...editContact, phone: e.target.value })}
              className='form-control'
              type='number'
              id="phone"
              label="Number"
              variant="filled"
              fullWidth
            />
          </div>

          <div className='p-2'>
            <TextField
              value={editContact.mail}
              onChange={(e) => setEditContact({ ...editContact, mail: e.target.value })}
              className='form-control'
              type='email'
              id="mail"
              label="Email"
              variant="filled"
              fullWidth
            />
          </div>

          <div className='p-2'>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Typography sx={{ fontSize: 18 }}>Favourite</Typography>
              <Switch
                checked={editContact.favour}
                onChange={(e) => setEditContact({ ...editContact, favour: e.target.checked })}
                color='success'
              />
            </Box>
          </div>

          <div className='p-2'>
            <TextField
              value={editContact.addres}
              onChange={(e) => setEditContact({ ...editContact, addres: e.target.value })}
              className='form-control'
              type='text'
              id="address"
              label="Address"
              placeholder='Optional'
              variant="filled"
              fullWidth
            />
          </div>

          <div className='p-2'>
            <TextField
              value={editContact.note}
              onChange={(e) => setEditContact({ ...editContact, note: e.target.value })}
              className='form-control'
              type='text'
              id="note"
              label="Notes"
              placeholder='Optional'
              variant="filled"
              fullWidth
            />
          </div>

          <div className='d-flex align-items-center justify-content-center gap-3 mt-4'>
            <Button onClick={handleClose} variant="outlined" color='success'>
              Close
            </Button>

            <Button onClick={updateContact} variant="contained" color='success'>
              Update
            </Button>
          </div>
        </Box>
      </Modal>
    </>
  )
}


export default History
