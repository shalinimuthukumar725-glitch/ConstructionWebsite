import React from "react";
import { motion } from "framer-motion";
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  TextField,
  Button,
  Stack,
  Divider,
} from "@mui/material";

import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import HomeIcon from "@mui/icons-material/Home";
import InfoIcon from "@mui/icons-material/Info";
import BuildIcon from "@mui/icons-material/Build";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import BusinessIcon from "@mui/icons-material/Business";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { Link } from "react-router-dom";

// import logo from "logo.jpeg"; // <-- change path if needed

const MotionBox = motion(Box);

const quickLinks = [
  { title: "Home", icon: <HomeIcon fontSize="small" />, path:"/" },
  { title: "About", icon: <InfoIcon fontSize="small" />, path:"/about" },
  { title: "Services", icon: <BuildIcon fontSize="small" />, path: "/services" },
  { title: "Projects", icon: <BusinessIcon fontSize="small" />, path: "/projects" },
  { title: "Contact", icon: <ContactMailIcon fontSize="small" />, path: "/contact" },
];

const services = [
  "Residential Construction",
  "Commercial Construction",
  "Interior Design",
  "Renovation",
  "Architecture",
  "Project Management",
];

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        position: "relative",
        overflow: "hidden",
        // mt: 10,
        color: "#fff",
        background:
          "linear-gradient(135deg,#07111f 0%,#10243f 50%,#0b1527 100%)",
      }}
    >
      {/* Background Glow */}
      <Box
        sx={{
          position: "absolute",
          width: 450,
          height: 450,
          borderRadius: "50%",
          background: "rgba(255,193,7,.12)",
          filter: "blur(120px)",
          top: -150,
          left: -120,
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "rgba(33,150,243,.12)",
          filter: "blur(120px)",
          right: -120,
          bottom: -150,
        }}
      />

      {/* Animated Top Line */}
      <MotionBox
        animate={{
          backgroundPosition: ["0%", "100%", "0%"],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
        sx={{
          height: 4,
          background:
            "linear-gradient(90deg,#FFC107,#fff,#FFC107,#2196F3,#FFC107)",
          backgroundSize: "300% 100%",
        }}
      />

      <Container maxWidth="xl" sx={{ py: 8, position: "relative", zIndex: 2 }}>
        <Grid container spacing={5}>

          {/* Company */}
          <Grid item xs={12} md={4}>

            <MotionBox
              animate={{
                y: [0, -12, 0],
                rotate: [0, 3, -3, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
              }}
              sx={{
                width: 110,
                height: 110,
                // borderRadius: "50%",
                // bgcolor: "#fff",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                boxShadow: "0 0 35px rgba(255,193,7,.45)",
                mb: 3,ml:15
              }}
            >
              <Box
                component="img"
                src="/logo1.jpeg"
                alt="RD Construction"
                sx={{
                  width: "150%",
                  height: "100%",
                  objectFit: "contain", 
                }}
              />
            </MotionBox>

            {/* <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: "#FFC107",
                letterSpacing: 1,
              }}
            >
              RD Construction
            </Typography> */}

            <Typography
              sx={{
                mt: 2,
                color: "rgba(255,255,255,.75)",
                lineHeight: 2,fontSize:{md:20},mb:3
              }}
            >
              Building strong foundations for a better tomorrow.
              We deliver premium residential, commercial and industrial
              construction solutions with quality, safety and innovation.
            </Typography>

            <Stack direction="row" spacing={2} mt={4}>
              {[FacebookIcon, InstagramIcon, LinkedInIcon].map(
                (Icon, index) => (
                  <MotionBox
                    key={index}
                    animate={{
                      y: [0, -6, 0],
                    }}
                    transition={{
                      duration: 2 + index,
                      repeat: Infinity,
                    }}
                  >
                    <IconButton
                      sx={{
                        bgcolor: "rgba(255,255,255,.08)",
                        color: "#FFC107",
                        width: 52,
                        height: 52,
                        border: "1px solid rgba(255,255,255,.15)",
                      }}
                    >
                      <Icon />
                    </IconButton>
                  </MotionBox>
                )
              )}
            </Stack>

          </Grid>
{/* Quick Links */}
          <Grid item xs={12} sm={6} md={2.5}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: "#FFC107",
                mb: 3,
              }}
            >
              Quick Links
            </Typography>

            <Stack spacing={2}>
              {quickLinks.map((item, index) => (
                <MotionBox
                  key={index}
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.3 }}
                >
                  <Box
                    component={Link}
                    to={item.path}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.2,
                      color: "rgba(255,255,255,.8)",
                      textDecoration: "none",
                      transition: ".3s",
                      "&:hover": {
                        color: "#FFC107",
                      },
                    }}
                  >
                    {item.icon}
                    <Typography>{item.title}</Typography>
                  </Box>
                </MotionBox>
              ))}
            </Stack>
          </Grid>

          {/* Services */}
          <Grid item xs={12} sm={6} md={2.7}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: "#FFC107",
                mb: 3,
              }}
            >
              Our Services
            </Typography>

            <Stack spacing={2}>
              {services.map((item, index) => (
                <MotionBox
                  key={index}
                  whileHover={{ x: 8 }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "rgba(255,255,255,.8)",
                    }}
                  >
                    <ArrowForwardIosIcon
                      sx={{
                        fontSize: 13,
                        color: "#FFC107",
                      }}
                    />
                    <Typography>{item}</Typography>
                  </Box>
                </MotionBox>
              ))}
            </Stack>
          </Grid>

          {/* Contact */}
          <Grid item xs={12} md={3.5}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: "#FFC107",
                mb: 3,
              }}
            >
              Contact Us
            </Typography>

            <Stack spacing={3}>

              <Box sx={{ display: "flex", gap: 2 }}>
                <LocationOnIcon sx={{ color: "#FFC107" }} />
                <Typography color="rgba(255,255,255,.75)">
                  Chennai, Tamil Nadu, India
                </Typography>
              </Box>

              <Box sx={{ display: "flex", gap: 2 }}>
                <PhoneIcon sx={{ color: "#FFC107" }} />
                <Typography color="rgba(255,255,255,.75)">
                  +91 98765 43210
                </Typography>
              </Box>

              <Box sx={{ display: "flex", gap: 2 }}>
                <EmailIcon sx={{ color: "#FFC107" }} />
                <Typography color="rgba(255,255,255,.75)">
                  info@rdconstruction.com
                </Typography>
              </Box>

              <TextField
                placeholder="Your Email"
                fullWidth
                variant="outlined"
                size="small"
                sx={{
                  mt: 2,
                  "& .MuiOutlinedInput-root": {
                    color: "#fff",
                    borderRadius: "12px",
                    "& fieldset": {
                      borderColor: "rgba(255,255,255,.2)",
                    },
                    "&:hover fieldset": {
                      borderColor: "#FFC107",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#FFC107",
                    },
                  },
                  "& input::placeholder": {
                    color: "#ddd",
                    opacity: 1,
                  },
                }}
              />

              <Button
                variant="contained"
                sx={{
                  bgcolor: "#FFC107",
                  color: "#000",
                  fontWeight: 700,
                  borderRadius: "30px",
                  py: 1.2,
                  "&:hover": {
                    bgcolor: "#ffca28",
                  },
                }}
              >
                Subscribe
              </Button>

            </Stack>
          </Grid>

{/* ================= Bottom Section ================= */}

        </Grid>

        <Divider
          sx={{
            my: 5,
            borderColor: "rgba(255,255,255,0.15)",
          }}
        />

        <Grid
          container
          spacing={2}
          alignItems="center"
          justifyContent="space-between"
        >
          <Grid item xs={12} md={6}>
            <Typography
              sx={{
                color: "rgba(255,255,255,.7)",
                textAlign: {
                  xs: "center",
                  md: "left",
                },
              }}
            >
              © {new Date().getFullYear()} RD Construction.
              All Rights Reserved.
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Stack
              direction={{
                xs: "column",
                sm: "row",
              }}
              spacing={3}
              justifyContent="center"
              alignItems="center"
            >
              <Typography
                sx={{
                  cursor: "pointer",
                  color: "rgba(255,255,255,.7)",
                  "&:hover": {
                    color: "#FFC107",
                  },
                }}
              >
                Privacy Policy
              </Typography>

              <Typography
                sx={{
                  cursor: "pointer",
                  color: "rgba(255,255,255,.7)",
                  "&:hover": {
                    color: "#FFC107",
                  },
                }}
              >
                Terms & Conditions
              </Typography>

              <Typography
                sx={{
                  cursor: "pointer",
                  color: "rgba(255,255,255,.7)",
                  "&:hover": {
                    color: "#FFC107",
                  },
                }}
              >
                Sitemap
              </Typography>
            </Stack>
          </Grid>
        </Grid>
      </Container>

      {/* Back To Top */}

      <MotionBox
        animate={{
          y: [0, -10, 0],
          boxShadow: [
            "0 0 10px rgba(255,193,7,.3)",
            "0 0 30px rgba(255,193,7,.8)",
            "0 0 10px rgba(255,193,7,.3)",
          ],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
        }}
        sx={{
          position: "fixed",
          right: 25,
          bottom: {xs:69,sm:100,},
          zIndex: 1000,
        }}
      >
        <IconButton
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          sx={{
            bgcolor: "#FFC107",
            color: "#000",
            width: {md:58,xs:46},
            height: {md:58,xs:46},
          "&:hover": {
              bgcolor: "#FFD54F",
            },
          }}
        >
          <KeyboardArrowUpIcon fontSize="large" />
        </IconButton>
      </MotionBox>

      {/* WhatsApp Floating Button */}

<MotionBox
  animate={{
    y: [0, -8, 0],
    scale: [1, 1.08, 1],
    boxShadow: [
      "0 0 10px rgba(37,211,102,.3)",
      "0 0 30px rgba(37,211,102,.8)",
      "0 0 10px rgba(37,211,102,.3)",
    ],
  }}
  transition={{
    duration: 2,
    repeat: Infinity,
  }}
  sx={{
    position: "fixed",
    right: 25,
    bottom: {
      xs: 5,
      sm: 20,
    },
    zIndex: 1000,
  }}
>
  <IconButton
    component="a"
    href="https://wa.me/919150755751?text=Hello%20RD%20Construction,%20I%20would%20like%20to%20know%20more%20about%20your%20services."
    target="_blank"
    rel="noopener noreferrer"
    sx={{
      width: {md:58,xs:46},
      height: {md:58,xs:46},
      bgcolor: "#25D366",
      color: "#fff",
      border: "3px solid #fff",
      transition: ".3s",
      "&:hover": {
        bgcolor: "#1EBE5D",
        transform: "scale(1.1)",
      },
    }}
  >
    <WhatsAppIcon sx={{ fontSize: 32 }} />
  </IconButton>
</MotionBox>
    </Box>
  );
}

export default Footer;