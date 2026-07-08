import React from "react";
import { motion } from "framer-motion";
import { Box, Container, Typography, Button } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import EstimateCalculator from "./EstimateCalculator";

// Google Fonts
const fontLink = "https://fonts.googleapis.com/css2?family=Outfit:wght@700;800&family=Poppins:wght@400;500&display=swap";

function Services() {
  const services = [
    { img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", title: "Residential", size: "large" },
    { img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80", title: "Commercial", size: "small" },
    { img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80", title: "Industrial", size: "small" },
    { img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80", title: "Architecture", size: "large" },
    { img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80", title: "Interiors", size: "small" },
    { img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80", title: "Management", size: "small" },
    { img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80", title: "Infrastructure", size: "large" },
    { img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600&q=80", title: "Renovation", size: "small" }
  ];

  return (
    <>
      <style>{`@import url('${fontLink}');`}</style>
      
      {/* 1. BANNER - New Teal + Peach theme */}
      <Box sx={{ position: "relative", height: "100vh",overflow:"hidden", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", backgroundImage: "url('https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600&q=80')", backgroundSize: "cover", backgroundPosition: "center" }}>
        <Box sx={{ position: "absolute", inset: 0, 
          background: "linear-gradient(135deg, rgba(13, 4, 53, 0.8) 0%, rgba(15, 2, 27, 0.7) 100%)" 
          }} />
        
        {/* Subtle floating circles */}
        <Box sx={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)", top: "15%", left: "10%", filter: "blur(80px)" }} />
        <Box sx={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)", bottom: "10%", right: "8%", filter: "blur(70px)" }} />

        <Box sx={{ position: "relative", textAlign: "center", color: "#FFF", zIndex: 2, px: 3 }}>
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <Typography sx={{ fontFamily: "Poppins, sans-serif", color: "#FFF", fontWeight: 500, letterSpacing: 5, fontSize: 13, mb: 4, textTransform: "uppercase", opacity: 0.9 }}>
              What We Build
            </Typography>

            <Typography sx={{ fontFamily: "Outfit, sans-serif", fontSize: { xs: "3rem", sm: "4.5rem", md: "4.5rem" }, fontWeight: "bold", lineHeight: 1.05, mb: 4, letterSpacing: -2 }}>
              Spaces That<br/>
              <Box component="span" sx={{ background: "linear-gradient(90deg, #FFF 0%, #FFEAA7 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Define Tomorrow
              </Box>
            </Typography>

            <Typography sx={{ fontFamily: "Poppins, sans-serif", mt: 3, color: "rgba(255,255,255,0.95)", fontSize: { xs: 16, md: 20 }, fontWeight: 400, maxWidth: 600, mx: "auto" }}>
              Premium construction crafted with precision and passion
            </Typography>

            {/* <motion.div whileHover={{ y: -5 }} transition={{ type: "spring" }}>
              <Button endIcon={<ArrowForwardIcon />} sx={{ mt: 6, background: "#FFF", color: "#00B894", px: 6, py: 2, borderRadius: "60px", textTransform: "none", fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: 17, boxShadow: "0 20px 50px rgba(0,0,0,0.25)", "&:hover": { boxShadow: "0 25px 60px rgba(0,0,0,0.35)" } }}>
                Contact Details
              </Button>
            </motion.div> */}
          </motion.div>
        </Box>
      </Box>

      {/* 2. SERVICES - BENTO/MASONRY LAYOUT, NO GRID */}
      <Box sx={{ py: { xs: 0, md: 0 }, background: "#FAFAFA" }}>
        <Container maxWidth="xl" sx={{ px: { xs: 2, md: 4 } }}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }}>
            <Typography sx={{ fontFamily: "Outfit, sans-serif", textAlign: "center", fontSize: { xs: 40, md: 60 }, fontWeight: 800, color: "#2D3436", mb: 12, letterSpacing: -1 }}>
              Our Services
            </Typography>
          </motion.div>

          {/* Masonry layout using CSS columns */}
          <Box sx={{ 
            columns: { xs: 1, sm: 2, lg: 3 },
            columnGap: 3,mb:{md:10,xs:5},
            "& > *": { breakInside: "avoid", }
          }}>
            {services.map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 60 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                transition={{ delay: i * 0.08, duration: 0.6, ease: "easeOut" }}
                whileHover={{ y: -8 }}
                style={{ marginBottom: 24 }}
              >
                <Box sx={{ 
                  position: "relative", 
                  borderRadius: "32px", 
                  overflow: "hidden", 
                  height: service.size === "large" ? { xs: 420, md: 520 } : { xs: 320, md: 380 },
                  cursor: "pointer",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
                  transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)"
                }}>
                  
                  {/* Image */}
                  <Box 
                    component="img" 
                    src={service.img} 
                    sx={{ 
                      width: "100%", 
                      height: "100%", 
                      objectFit: "cover",
                      transition: "transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
                      "&:hover": { transform: "scale(1.08)" }
                    }} 
                    alt={service.title} 
                  />
                  
                  {/* Bottom gradient */}
                  <Box sx={{ 
                    position: "absolute", 
                    bottom: 0, 
                    left: 0, 
                    right: 0, 
                    height: "60%",
                    background: "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.85) 100%)"
                  }} />
                  
                  {/* Title */}
                  <Box sx={{ 
                    position: "absolute", 
                    bottom: 0, 
                    left: 0, 
                    p: { xs: 4, md: 5 }
                  }}>
                    <Typography sx={{ 
                      fontFamily: "Outfit, sans-serif", 
                      fontSize: { xs: 28, md: 36 }, 
                      fontWeight: 800, 
                      color: "#FFF",
                      letterSpacing: -0.5,
                      textShadow: "0 4px 20px rgba(0,0,0,0.5)"
                    }}>
                      {service.title}
                    </Typography>
                  </Box>
                </Box>
              </motion.div>
            ))}
          </Box>
        </Container>
        <EstimateCalculator/>
      </Box>
    </>
  );
}

export default Services;