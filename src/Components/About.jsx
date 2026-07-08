import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Chip
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SparklesIcon from "@mui/icons-material/AutoAwesome";

const images = [
  "/img3.jpeg",
  "/img2.jpeg",
  "/img1.jpeg"
];

function About({ openQuote }) {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <Box sx={{ overflowX: "hidden" }}>

      {/* SECTION 1: HERO WITH BRIGHT GRADIENT */}
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%)",
          display: "flex",
          alignItems: "center",
          py: 10,
          position: "relative"
        }}
      >
        {/* Floating blobs for background effect */}
        <motion.div
          animate={{ y: [0, -20, 0], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.1)",
            top: "10%",
            left: "5%",
            filter: "blur(60px)"
          }}
        />

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>

          {/* FLEX LAYOUT - NO GRID */}
          <Box sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 6,
            alignItems: "center"
          }}>

            {/* LEFT: IMAGE WITH 3D EFFECT */}
            <Box sx={{ flex: 1 }}>
              <motion.div
                initial={{ rotateY: -20, opacity: 0 }}
                whileInView={{ rotateY: 0, opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
              >
                <Box sx={{ position: "relative" }}>
                  <motion.img
                    key={currentImage}
                    src={images[currentImage]}
                    alt="Construction"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    style={{
                      width: "100%",
                      height: "550px",
                      objectFit: "cover",
                      borderRadius: "30px",
                      boxShadow: "0 30px 80px rgba(0,0,0,0.3)",
                      border: "5px solid rgba(255,255,255,0.3)"
                    }}
                  />

                  {/* Floating badge */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    style={{
                      position: "absolute",
                      top: -20,
                      right: -20,
                      background: "#FFD700",
                      padding: "12px 24px",
                      borderRadius: "50px",
                      fontWeight: 800,
                      color: "#000",
                      boxShadow: "0 10px 30px rgba(255,215,0,0.5)"
                    }}
                  >
                    Since 2014
                  </motion.div>
                </Box>

                {/* Image indicators */}
                <Stack direction="row" spacing={1.5} justifyContent="center" sx={{ mt: 3 }}>
                  {images.map((_, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.3 }}
                      onClick={() => setCurrentImage(idx)}
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        background: currentImage === idx? "#FFD700" : "rgba(255,255,255,0.5)",
                        cursor: "pointer",
                        boxShadow: currentImage === idx? "0 0 15px #FFD700" : "none"
                      }}
                    />
                  ))}
                </Stack>
              </motion.div>
            </Box>

            {/* RIGHT: CONTENT */}
            <Box sx={{ flex: 1 }}>
              <motion.div
                initial={{ x: 100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Chip
                  icon={<SparklesIcon />}
                  label="10+ Years of Excellence"
                  sx={{
                    bgcolor: "rgba(255,255,255,0.2)",
                    color: "#FFF",
                    fontWeight: 700,
                    backdropFilter: "blur(10px)",
                    mb: 3,
                    fontSize: 14
                  }}
                />

                <Typography
                  sx={{
                    fontSize: { xs: "2.5rem", md: "3.5rem" },
                    fontWeight: 900,
                    color: "#FFF",
                    lineHeight: 1.2,
                    mb: 3,
                    textShadow: "0 4px 20px rgba(0,0,0,0.2)"
                  }}
                >
                  Building The Future With <br/>
                  <span style={{ color: "#FFD700" }}>Passion & Quality</span>
                </Typography>

                <Typography sx={{ color: "#FFF", fontSize: "1.1rem", lineHeight: 1.9, mb: 4, opacity: 0.95 }}>
                  Started in 2014 from Tirupur, RD Construction has completed 150+ dream projects.
                  We don't just build structures, we build trust, relationships and futures.
                  Every brick tells a story of quality, every project defines our commitment.
                </Typography>

                {/* Timeline badges */}
                <Stack direction="row" spacing={2} flexWrap="wrap" sx={{ mb: 4 }}>
                  {["2014 Started", "2017 50+ Projects", "2024 150+ Projects"].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: i * 0.2 }}
                    >
                      <Box sx={{
                        bgcolor: "rgba(255,255,255,0.15)",
                        backdropFilter: "blur(10px)",
                        px: 3,
                        py: 1.5,
                        borderRadius: "15px",
                        color: "#FFF",
                        fontWeight: 700,
                        border: "1px solid rgba(255,255,255,0.3)"
                      }}>
                        {item}
                      </Box>
                    </motion.div>
                  ))}
                </Stack>

               
              </motion.div>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* SECTION 2: STATS WITH COLORFUL CARDS */}
      <Box sx={{ py: 5, background: "linear-gradient(135deg,  #022535)",overflow:"hidden"}}>
        <Container maxWidth="lg">
          <Typography align="center" sx={{ fontSize: "2.5rem", fontWeight: 900, color: "#FFF", mb: 6 }}>
            Our Journey in Numbers
          </Typography>

          <Box sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 4,
            justifyContent: "center"
          }}>
            {[
              { num: "150+", label: "Projects Done", color: "#FF6B9D" },
              { num: "10+", label: "Years Strong", color: "#4ECDC4" },
              { num: "50+", label: "Expert Team", color: "#FFE66D" },
              { num: "100%", label: "Happy Clients", color: "#95E1D3" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -15, rotateZ: 2 }}
                style={{ flex: "1 1 250px", maxWidth: 280 }}
              >
                <Box sx={{
                  background: `linear-gradient(135deg, ${stat.color}, #FFF)`,
                  p: 2,
                  borderRadius: "25px",
                  textAlign: "center",
                  boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
                  cursor: "pointer"
                }}>
                  <Typography sx={{ fontSize: "1.5rem", fontWeight: 900, color: "#000" }}>{stat.num}</Typography>
                  <Typography sx={{ fontSize: "1.1rem", fontWeight: 700, color: "#333", mt: 1 }}>{stat.label}</Typography>
                </Box>
              </motion.div>
            ))}
          </Box>
        </Container>
      </Box>

    </Box>
  );
}

export default About;
