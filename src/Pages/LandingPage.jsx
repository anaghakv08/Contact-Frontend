import React from "react";
import {
  createTheme,
  responsiveFontSizes,
  ThemeProvider,
} from "@mui/material/styles";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Paper,
  Typography,
} from "@mui/material";
import {
  MdContactPage,
} from "react-icons/md";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaPhoneAlt,
  FaShieldAlt,
  FaStar,
  FaUsers,
} from "react-icons/fa";

// Responsive theme
let theme = createTheme();
theme = responsiveFontSizes(theme);

function LandingPage() {
  return (
    <>
      {/* HERO SECTION */}
      <section
        style={{
          width: "100%",
          minHeight: "80vh",
          backgroundImage:
            "url('https://images.squarespace-cdn.com/content/v1/56ca8729f850827f40a70641/ed4126a1-2e48-4841-90f8-f79d4a77ab67/The+Maynard+Group+-+Why+You+Need+Dedicated+Project+Management+in+a+Cloud+Phone+Deployment.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          position: "relative",
          color: "white",
        }}
      >
        {/* Overlay */}
        <Box
          sx={{
            backgroundColor: "rgba(0,0,0,0.55)",
            p: { xs: 3, sm: 4, md: 6 },
            borderRadius: "12px",
            maxWidth: { xs: "90%", md: "800px" },
            mx: "auto",
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: "bold",
              mb: 2,
              fontSize: { xs: "2rem", md: "3rem" },
            }}
          >
            Manage Your Contacts Smarter
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontSize: { xs: "1rem", md: "1.2rem" },
              lineHeight: 1.6,
            }}
          >
            Simplify exporting and managing your contact data — easily, securely,
            and efficiently.
          </Typography>
        </Box>
      </section>

      {/* MAIN SECTION */}
      <section className="container py-5">
        <div className="row align-items-center">
          {/* LEFT SIDE */}
          <div className="col-12 col-md-6 mb-4 mb-md-0">
            <ThemeProvider theme={theme}>
              <Box
                sx={{
                  bgcolor: "#E9FDF1",
                  borderRadius: "16px",
                  p: { xs: 3, md: 5 },
                  boxShadow: 3,
                  textAlign: "center",
                }}
              >
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: "bold",
                    mb: 2,
                    color: "#1a1a1a",
                    lineHeight: 1.3,
                    fontSize: { xs: "2rem", md: "2.5rem" },
                  }}
                >
                  Export Your Contacts <br /> with Ease
                </Typography>

                <Typography
                  variant="h6"
                  sx={{
                    color: "text.secondary",
                    mb: 3,
                    lineHeight: 1.6,
                    fontSize: { xs: "1rem", md: "1.1rem" },
                  }}
                >
                  Save time and streamline your contact management. Our browser
                  extension helps you export your contacts to Excel with just a
                  few clicks.
                </Typography>

                <Typography sx={{ fontWeight: "bold", mb: 3 }}>
                  Get started for free today!
                </Typography>

                <Link to="./Form" style={{ textDecoration: "none" }}>
                  <Button
                    variant="contained"
                    startIcon={<MdContactPage size={22} />}
                    sx={{
                      bgcolor: "#34A853",
                      "&:hover": { bgcolor: "#2E8B47" },
                      borderRadius: "12px",
                      textTransform: "none",
                      fontWeight: "bold",
                      px: { xs: 3, md: 4 },
                      py: { xs: 1, md: 1.5 },
                      fontSize: { xs: "0.9rem", md: "1rem" },
                    }}
                  >
                    Add Contact
                  </Button>
                </Link>
              </Box>
            </ThemeProvider>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="col-12 col-md-6 d-flex justify-content-center">
            <Box
              sx={{
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: 4,
                maxWidth: 550,
                width: "100%",
              }}
            >
              <img
                src="https://png.pngtree.com/thumb_back/fh260/background/20240612/pngtree-contact-us-concept-contact-symbols-on-white-cube-shape-blocks-copy-image_15747976.jpg"
                alt="Contacts"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  objectFit: "cover",
                }}
              />
            </Box>
          </div>
        </div>
      </section>

      {/* STATISTICS SECTION */}
      <section>
        <Box
          sx={{
            bgcolor: "#F7FFF9",
            pt: 6,
            pb: 6,
            textAlign: "center",
            borderRadius: "10px",
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: "bold",
              mb: 1,
              color: "#1a1a1a",
              fontSize: { xs: "1.8rem", md: "2.2rem" },
            }}
          >
            Trusted By Thousands
          </Typography>
          <Typography
            variant="h6"
            sx={{ color: "text.secondary", mb: 5, fontSize: { xs: "1rem", md: "1.2rem" } }}
          >
            Our impact in numbers
          </Typography>

          <div className="row justify-content-center">
            {[ 
              { icon: <FaUsers />, count: "5,000+", label: "Happy Customers", desc: "Trusted by users worldwide" },
              { icon: <FaPhoneAlt />, count: "21M+", label: "Numbers Exported", desc: "Contacts saved" },
              { icon: <FaShieldAlt />, count: "100%", label: "Local Processing", desc: "Privacy & security guaranteed" },
              { icon: <FaStar />, count: "4.8/5", label: "User Rating", desc: "Based on 500+ reviews" },
            ].map((item, i) => (
              <div key={i} className="col-12 col-sm-6 col-md-3 mb-4 d-flex justify-content-center">
                <Paper
                  elevation={0}
                  sx={{
                    border: "1px solid #e0f2e9",
                    borderRadius: "10px",
                    p: 4,
                    textAlign: "center",
                    transition: "0.3s",
                    "&:hover": {
                      boxShadow: "0 6px 15px rgba(0,0,0,0.08)",
                      transform: "translateY(-5px)",
                    },
                    width: "100%",
                    maxWidth: 250,
                  }}
                >
                  <Box sx={{ fontSize: 35, color: "#34A853" }}>{item.icon}</Box>
                  <Typography variant="h5" sx={{ fontWeight: "bold", color: "#34A853", mt: 1 }}>
                    {item.count}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    {item.label}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {item.desc}
                  </Typography>
                </Paper>
              </div>
            ))}
          </div>
        </Box>
      </section>

      {/* GET STARTED SECTION */}
      <section className="pt-5">
        <Box
          sx={{
            textAlign: "center",
            bgcolor: "#d6f2d6ff",
            py: { xs: 4, md: 6 },
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: "bold",
              mb: 4,
              color: "#0c1321",
              fontSize: { xs: "1.8rem", md: "2.2rem" },
            }}
          >
            Get Started
          </Typography>

          <div className="row justify-content-center mb-4">
            {[ 
              { step: 1, title: "Install App", text: "Add our app to Chrome or Edge browser with one click" },
              { step: 2, title: "Add Your Contact", text: "Export your contact and details" },
            ].map((item, i) => (
              <div key={i} className="col-12 col-md-3 text-center mb-4">
                <Box>
                  <Box
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: "50%",
                      bgcolor: "#e8f9ef",
                      color: "#1db954",
                      fontWeight: "bold",
                      fontSize: 22,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 2,
                    }}
                  >
                    {item.step}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body1" sx={{ color: "text.secondary", maxWidth: 250, mx: "auto" }}>
                    {item.text}
                  </Typography>
                </Box>
              </div>
            ))}
          </div>

          <Link to="./Form">
            <Button
              variant="contained"
              sx={{
                bgcolor: "#34A853",
                "&:hover": { bgcolor: "#2E8B47" },
                borderRadius: "12px",
                textTransform: "none",
                fontWeight: "bold",
                px: { xs: 3, md: 4 },
                py: { xs: 1, md: 1.5 },
                fontSize: { xs: "0.9rem", md: "1rem" },
                gap: 1,
              }}
            >
              Get Started Now
              <FaArrowRight size={20} />
            </Button>
          </Link>
        </Box>
      </section>

      {/* FAQ SECTION */}
      <section style={{ backgroundColor: "#fff", padding: "60px 0" }}>
        <div className="container">
          <Box sx={{ textAlign: "center", mb: 6 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",
                mb: 1,
                color: "#1a1a1a",
                fontSize: { xs: "1.8rem", md: "2.2rem" },
              }}
            >
              Frequently Asked Questions
            </Typography>
            <Typography variant="h6" sx={{ color: "text.secondary" }}>
              Find answers to common questions about our contact saver.
            </Typography>
          </Box>

          {/* FAQ Items */}
          <Box sx={{ maxWidth: 800, mx: "auto" }}>
            {[
              {
                q: "How do I add contacts?",
                a: "Click the “Add Contact” button and fill out the required information. Your contact will be saved automatically.",
              },
              {
                q: "Do I need an internet connection?",
                a: "No, the app works offline. All data is stored locally on your device.",
              },
              {
                q: "Is my data secure?",
                a: "Absolutely. We don’t store or share your contacts — everything stays private.",
              },
            ].map((faq, i) => (
              <Accordion
                key={i}
                sx={{
                  mb: 2,
                  borderRadius: "12px !important",
                  bgcolor: "#E9FDF1",
                  boxShadow: "none",
                }}
              >
                <AccordionSummary>{faq.q}</AccordionSummary>
                <AccordionDetails>{faq.a}</AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </div>
      </section>
    </>
  );
}

export default LandingPage;
