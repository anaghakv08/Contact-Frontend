import { Button } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

function PageNotFound() {
  return (
    <>
      <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        gap: "20px",
        backgroundColor: "#f5f5f5",
        padding: "20px",
      }}
    >
      <img
        src="https://img.freepik.com/premium-vector/bold-teal-404-numbers-vector_656853-3519.jpg?semt=ais_hybrid&w=740&q=80"
        alt="404 Not Found"
        style={{ maxWidth: "500px", height: "auto" }}
      />
      <h2>Oops! Page Not Found</h2>
      <p>The page you are looking for might have been removed or does not exist.</p>
      <Link to={"/"}>
        <Button
          variant="contained"
          sx={{
            background: "linear-gradient(90deg, #b4c2e0ff, #5279d2ff)",
            color: "black",
            borderRadius: "30px",
            fontWeight: "bold",
           
          }}
        >
          Go to Home
        </Button>
      </Link>
    </div>
    </>
  )
}

export default PageNotFound
