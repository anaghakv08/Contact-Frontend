
import React, { useEffect, useState } from 'react'
import { Box, Button, Card, CardContent, InputBase, Modal, styled, Switch, TextField, Typography } from '@mui/material'
import { FaPhone, FaSearch, FaUser, FaUserEdit } from 'react-icons/fa'
// import { IoIosMail } from 'react-icons/io'
// import { IoLocation } from 'react-icons/io5'
// import { LuPencil } from 'react-icons/lu'
// import { FcLike } from 'react-icons/fc'
// import { Link } from 'react-router-dom'
import { addContactAPI, getContactAPI } from '../Service/allAPI'
import Swal from 'sweetalert2'
import { Link } from 'react-router-dom'


const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}))

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  backgroundColor: '#f1f3f4',
  borderRadius: theme.shape.borderRadius,
  paddingLeft: `calc(1em + ${theme.spacing(4)})`,
  transition: theme.transitions.create('width'),
  [theme.breakpoints.up('sm')]: {
    width: '20ch',
    '&:focus': {
      width: '25ch',
    },
  },
}))
//select option(favourite)

const label = { inputProps: { 'aria-label': 'Switch demo' } };


function Form() {


  // modal
  const [open, setOpen] = React.useState(false)
  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)


  const [userInput, setUserInput] = useState({
    name: "",
    Sname: "",
    phone: "",
    mail: "",
    favour: false,
    addres: "",
    note: ""

  })

//for array method find




  //add

  const addContact = async () => {
    const { name, phone, mail } = userInput

    if (name && phone && mail) {
      try {
        const result = await addContactAPI(userInput)
        console.log(result.data.id);//get id for edit data
        console.log('Contact added:', result.data || result);



        // await getContact()
        Swal.fire({
          title: "Good job!",
          text: "Contact Added Successfully!",
          icon: "success"
        })
        setUserInput({
          name: "",
          Sname: "",
          phone: "",
          mail: "",
          favour: false,
          addres: "",
          note: ""
        })
        handleClose()

      } catch (err) {
        console.error(err)
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Failed to add contact!'
        })
        
      }
    } else {
      // alert("Error! Contact Added Failed")
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please fill Name,Phone and Email"
      });
      
    }
  }


  // get data



  return (
    <>

      <section
        style={{
          width: "100%",
          height: "600px",
          backgroundImage:
            "url('https://img.freepik.com/free-photo/cropped-image-businessman-sitting-by-table-cafe-analyzing-indicators-laptop-computer-while-talking-by-smartphone-focus-man_171337-5601.jpg?semt=ais_hybrid&w=1280&q=90')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Gradient Overlay */}


        <Box
          sx={{
            position: "relative",
            backgroundColor: "rgba(0,0,0,0.5)",
            p: 5,
            borderRadius: "20px",
            maxWidth: "600px",
            textAlign: "center",
            animation: "fadeIn 1.2s ease-in-out",
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: "bold",
              mb: 2,
            }}
          >
            Manage Your Contacts Smartly
          </Typography>

          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Store, view, and export all your contacts in one place.
          </Typography>

          <Button
            onClick={handleOpen}
            variant="contained"
            color="success"
            sx={{
              textTransform: "none",
              borderRadius: "30px",
              px: 4,
              py: 1.2,
              fontSize: "18px",
              fontWeight: "bold",
              bgcolor: "#25cd52ff",
              transition: "1s",

            }}
          >
            ➕ Add Contact
          </Button>
        </Box>
      </section>

     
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
          <h2 sx={{ display: "flex", justifyContent: "center", alignItems: "center" }} id="modal-modal-title">Add Contact</h2>
          <div className='p-2'>
            <TextField
              value={userInput.name}
              onChange={(e) => setUserInput({ ...userInput, name: e.target.value })} className='form-control' id="name" label="Name" variant="filled" />
          </div>
          <div className='p-2'>
            <TextField
              value={userInput.Sname}
              onChange={(e) => setUserInput({ ...userInput, Sname: e.target.value })}
              className='form-control' id="sname" label=" Second Name(Optional)" variant="filled" />
          </div>
          <div className='p-2'>
            <TextField
              value={userInput.phone}
              onChange={(e) => setUserInput({ ...userInput, phone: e.target.value })}
              className='form-control' type='number' id="phone" label="Number" variant="filled" />
          </div>
          <div className='p-2'>
            <TextField
              value={userInput.mail}
              onChange={(e) => setUserInput({ ...userInput, mail: e.target.value })}
              className='form-control' type='mail' id="mail" label="Email" variant="filled" />
          </div>
          <div className='p-2 '>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                p: 2
              }}>
              <Typography sx={{ fontSize: 18, }}>Favourite</Typography>
              <Switch
                value={userInput.favour}
                onChange={(e) => setUserInput({ ...userInput, favour: e.target.checked })}
                color='success' />
            </Box>
          </div>
          <div className='p-2'>
            <TextField
              ckecked={userInput.addres}
              onChange={(e) => setUserInput({ ...userInput, addres: e.target.value })}
              className='form-control' type='text' id="address" label="Address" placeholder='Optional' variant="filled" />
          </div>

          <div className='p-2'>
            <TextField
              value={userInput.note}
              onChange={(e) => setUserInput({ ...userInput, note: e.target.value })}
              className='form-control' type='text' id="note" label="Notes" placeholder='Optional' variant="filled" />
          </div>
          <div className='d-flex align-items-center justify-content-center gap-3 mt-5'>
            <Button onClick={handleClose} variant="outlined" color='success'>
              Close
            </Button>
            <Link to={"/history"}>
              <Button onClick={addContact} variant="contained" color='success'>
                Add
              </Button>
            </Link>
          </div>
        </Box>
      </Modal>

    </>
  )
}

export default Form



