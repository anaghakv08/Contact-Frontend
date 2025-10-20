import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';

function Header() {
    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static" sx={{ backgroundColor: '#1ca020ff' }}>
                <Toolbar
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        px: { xs: 2, sm: 4 },
                        py: { xs: 1, sm: 1.5 }
                    }}
                >
                    {/* Left: Logo */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <IconButton
                            size="large"
                            edge="start"
                            aria-label="menu"
                            sx={{ color: "white", p: 0 }}
                        >
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmliH3A9Vu04hwP7f0EuiERE8GvSCfoJ7Mgg&s"
                                alt="logo"
                                style={{
                                    width: "55px",
                                    borderRadius: "12px",
                                }}
                            />
                        </IconButton>
                        <Typography
                            variant="h6"
                            component="div"
                            sx={{
                                fontSize: { xs: "22px", sm: "28px", md: "30px" },
                                fontWeight: 600,
                            }}
                        >
                            <Link
                                to="/"
                                style={{
                                    textDecoration: "none",
                                    color: "white",
                                }}
                            >
                                Contact Saver
                            </Link>
                        </Typography>
                    </Box>

                    {/* Right: Links */}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: { xs: 2, sm: 4 },
                            flexDirection: { xs: "column", sm: "row" },
                            mt: { xs: 1, sm: 0 },
                        }}
                    >
                        <Link
                            to="/Form"
                            style={{
                                textDecoration: "none",
                                color: "white",
                                fontSize: "18px",
                                fontWeight: 500,
                            }}
                        >
                            Add Contact
                        </Link>
                        <Link
                            to="/history"
                            style={{
                                textDecoration: "none",
                                color: "white",
                                fontSize: "18px",
                                fontWeight: 500,
                            }}
                        >
                            Contact List
                        </Link>
                    </Box>
                </Toolbar>
            </AppBar>
        </Box>
    )
}

export default Header
