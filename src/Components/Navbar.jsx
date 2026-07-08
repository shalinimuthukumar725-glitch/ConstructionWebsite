import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import GetQuote from "./GetQuote";
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  Typography,
  Container,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";


const navLinks = [
  {name:"Home",path:"/"},
  {name:"About",path:"/about"},
  {name:"Services", path:"/services"},
  {name:"Process",  path:"/process"},
  {name:"Projects", path:"/projects"},
//   "Gallery",
  {name:"Contact", path:"/contact"},
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const[openQuote,setOpenQuote] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleDrawer = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <>
      <AppBar
      position="sticky"
        elevation={0}
        sx={{
          background: scrolled
            ? "rgba(255,255,255,0.96)"
            : "rgba(255,255,255,0.82)",

          backdropFilter: "blur(18px)",

          transition: "0.4s",

          boxShadow: scrolled
            ? "0 8px 25px rgba(0,0,0,.08)"
            : "none",
        
          borderBottom: "3px solid #f59e0b", 
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              height: scrolled ? 75 : 90,
              transition: ".4s",
              justifyContent: "space-between",
            }}
          >
            {/* Logo */}

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <Box
                component="img"
                src="/logo1.jpeg"
                alt="RD Construction"
                sx={{
                  width: {
                    xs: 82,
                    md: 90,
                  },
                  transition: ".4s",
                }}
              />

              {/* <Box> */}
                {/* <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: 800,
                    fontSize: {
                      xs: "22px",
                      md: "30px",
                    },
                    color: "#0F172A",
                    lineHeight: 1,
                  }}
                >
                  RD
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: 600,
                    fontSize: {
                      xs: "10px",
                      md: "13px",
                    },
                    letterSpacing: 2,
                    color: "#f59e0b",
                  }}
                >
                  CONSTRUCTION
                </Typography>
              </Box> */}
            </Box>

            {/* Desktop Menu வரும் Part 1B */}

{/* ================= Desktop Menu ================= */}

<Box
  sx={{
    display: {
      xs: "none",
      md: "flex",
    },
    alignItems: "center",
    gap: 1,
  }}
>
  {navLinks.map((item) => (
    // <motion.div
    //   key={item}
    //   whileHover={{ y: -3 }}
    //   transition={{ duration: 0.25 }}
    // >
    <NavLink
    key={item.name}
    to={item.path}
    style={{textDecoration:"none"}}>
      <Button
        // onClick={() => setActive(item)}
        sx={{
          position: "relative",
          px: 2.5,
          py: 1,
          mx: 0.5,
          borderRadius: "30px",
          textTransform: "none",
          fontFamily: "Poppins",
          fontWeight: 600,
          fontSize: "16px",
          color: active === item ? "#fff" : "#0F172A",
          bgcolor: active === item ? "#F59E0B" : "transparent",
          transition: ".35s",

          "&:hover": {
            bgcolor:
              active === item
                ? "#F59E0B"
                : "rgba(245,158,11,.12)",
            color: "#F59E0B",
          },

          "&::after": {
            content: '""',
            position: "absolute",
            left: "18%",
            bottom: 6,
            width: active === item ? "64%" : "0%",
            height: "2px",
            background: "#F59E0B",
            transition: ".35s",
          },

          "&:hover::after": {
            width: "64%",
          },
        }}
      >
        {item.name}
      </Button>
      </NavLink>
    // </motion.div>
  ))}

  <motion.div
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    <Button
      variant="contained"
      onClick={()=> setOpenQuote(true)}
      sx={{
        ml: 2,
        px: 3.5,
        py: 1.2,
        borderRadius: "35px",
        textTransform: "none",
        fontFamily: "Poppins",
        fontWeight: 700,
        fontSize: "15px",
        background:
          "linear-gradient(90deg,#F59E0B,#FBBF24)",

        color: "#fff",

        boxShadow:
          "0 10px 20px rgba(245,158,11,.35)",

        "&:hover": {
          background:
            "linear-gradient(90deg,#EA580C,#F59E0B)",
        },
      }}
    >
      Get Quote
    </Button>
  </motion.div>
</Box>

{/* Mobile Menu Button */}

<IconButton
  onClick={toggleDrawer}
  sx={{
    display: {
      xs: "flex",
      md: "none",
    },
    color: "#0F172A",
  }}
>
  <MenuIcon fontSize="large" />
</IconButton>

</Toolbar>
</Container>
</AppBar>

{/* ================= Mobile Drawer ================= */}

<Drawer
  anchor="right"
  open={mobileOpen}
  onClose={toggleDrawer}
  PaperProps={{
    sx: {
      width: 300,
      background:
        "linear-gradient(180deg,#ffffff,#f8fafc)",
    },
  }}
>
  <Box
    sx={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      p: 2.5,
      borderBottom: "1px solid #e5e7eb",
    }}
  >
    <Typography
      sx={{
        fontFamily: "Poppins",
        fontWeight: 800,
        fontSize: "24px",
        color: "#0F172A",
      }}
    >
      RD Construction
    </Typography>

    <IconButton onClick={toggleDrawer}>
      <CloseIcon />
    </IconButton>
  </Box>

  <List sx={{ px: 2, pt: 2 }}>
    {navLinks.map((item, index) => (
      <motion.div
        key={item}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          delay: index * 0.08,
        }}
      >
        <ListItemButton
        component={NavLink}
        to={item.path}
          onClick={() => {
            setActive(item.name);
            toggleDrawer();
          }}
          sx={{
            borderRadius: "14px",
            mb: 1,
            py: 1.5,

            bgcolor:
              active === item.name
                ? "#F59E0B"
                : "transparent",

            color:
              active === item.name
                ? "#fff"
                : "#0F172A",

            "&:hover": {
              bgcolor: "#FDE68A",
            },
          }}
        >
          <ListItemText
            primary={item.name}
            primaryTypographyProps={{
              fontFamily: "Poppins",
              fontSize: 16,
              fontWeight: 600,
            }}
          />
        </ListItemButton>
      </motion.div>
    ))}
  </List>

  <Box sx={{ p: 3 }}>
    <Button
      fullWidth
      variant="contained"
      sx={{
        py: 1.5,
        borderRadius: "30px",
        textTransform: "none",
        fontFamily: "Poppins",
        fontWeight: 700,
        fontSize: "15px",
        background:
          "linear-gradient(90deg,#F59E0B,#FBBF24)",

        "&:hover": {
          background:
            "linear-gradient(90deg,#EA580C,#F59E0B)",
        },
      }}
    >
      Get Quote
    </Button>
  </Box>
</Drawer>
 
 <GetQuote
 open={openQuote}
 onClose={()=> setOpenQuote(false)}
 />
</>
  );
}

export default Navbar;