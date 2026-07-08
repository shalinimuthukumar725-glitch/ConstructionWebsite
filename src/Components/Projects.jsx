import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Box, Container, Typography, Button, Chip } from "@mui/material";
import { LocationOn, CalendarMonth, SquareFoot, TrendingUp } from "@mui/icons-material";

const projects = [
  {
    id: 1,
    category: "Villa",
    title: "Sky Garden Villa",
    location: "ECR, Chennai",
    year: "2025",
    area: "4200 Sqft",
    budget: "₹2.1 Cr",
    highlight: "Infinity pool + Rooftop garden",
    desc: "Modern luxury villa with glass facade and biophilic design. 5BHK with private theater and smart home automation. Solar powered + rainwater harvesting.",
    img: "/img2.jpeg",
    color: "#FF6B6B"
  },
  {
    id: 2,
    category: "Commercial",
    title: "Tech Park Tower",
    location: "OMR, Chennai",
    year: "2024",
    area: "1.2 Lakh Sqft",
    budget: "₹45 Cr",
    highlight: "LEED Gold Certified",
    desc: "12-floor IT office with double-height lobby, solar panels and rainwater harvesting. Completed 2 months before deadline. 5000+ employees capacity.",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80",
    color: "#4ECDC4"
  },
  {
    id: 3,
    category: "Apartment",
    title: "Urban Nest Apartments",
    location: "Porur, Chennai",
    year: "2025",
    area: "1800 Sqft/Unit",
    budget: "₹1.4 Cr",
    highlight: "Zero-waste construction",
    desc: "G+15 luxury apartments with clubhouse, gym, and kids play area. 100% Vastu compliant with cross ventilation design. 3-tier security system.",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=80",
    color: "#FFD93D"
  },
  {
    id: 4,
    category: "Industrial",
    title: "Auto Parts Factory",
    location: "Sriperumbudur",
    year: "2023",
    area: "3 Acre",
    budget: "₹28 Cr",
    highlight: "Earthquake resistant",
    desc: "Heavy-duty industrial shed with 18m height, crane beams and fire safety system. Built for 50-year lifespan. ISO certified construction methods.",
    img: "/img3.jpeg",
    color: "#A8E6CF"
  },
  {
    id: 5,
    category: "Villa",
    title: "Farmhouse Retreat",
    location: "Kelambakkam",
    year: "2024",
    area: "5600 Sqft",
    budget: "₹3.5 Cr",
    highlight: "Private lake view",
    desc: "Weekend farmhouse with wooden deck, organic garden and outdoor kitchen. Blends modern luxury with nature. 200+ trees planted in campus.",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80",
    color: "#FF8B94"
  },
  {
    id: 6,
    category: "Renovation",
    title: "Heritage Bungalow Revival",
    location: "Mylapore, Chennai",
    year: "2025",
    area: "3100 Sqft",
    budget: "₹95 Lakh",
    highlight: "45-day fast track",
    desc: "100-year old bungalow restored with modern amenities while preserving original Madras architecture and wooden ceilings. Heritage award winner.",
    img: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900&q=80",
    color: "#C7CEEA"
  },
  {
    id: 7,
    category: "Commercial",
    title: "Luxury Hotel Lobby",
    location: "T.Nagar, Chennai",
    year: "2024",
    area: "8500 Sqft",
    budget: "₹6.2 Cr",
    highlight: "Italian marble flooring",
    desc: "5-star hotel lobby with 30ft height ceiling, crystal chandeliers and imported marble. Interior + MEP work done by our team in 4 months.",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&q=80",
    color: "#95E1D3"
  },
  {
    id: 8,
    category: "Apartment",
    title: "Green Valley Residency",
    location: "Tambaram, Chennai",
    year: "2023",
    area: "1450 Sqft/Unit",
    budget: "₹98 Lakh",
    highlight: "Vertical garden walls",
    desc: "Eco-friendly G+12 apartments with STP plant and organic waste converter. Each balcony has vertical garden. Sold out in 3 months.",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=80",
    color: "#F38181"
  },
  {
    id: 9,
    category: "Villa",
    title: "Beachfront Mansion",
    location: "Mahabalipuram",
    year: "2025",
    area: "7800 Sqft",
    budget: "₹5.8 Cr",
    highlight: "360° sea view",
    desc: "3-floor luxury mansion with private beach access, infinity pool and home theater. Salt-resistant materials used for longevity near sea.",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80",
    color: "#AA96DA"
  }
];

const categories = ["All", "Villa", "Apartment", "Commercial", "Industrial", "Renovation"];

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <Box sx={{ 
      py: { xs: 10, md: 1 }, 
      px: { xs: 2, md: 6 },
      background: "linear-gradient(180deg, #FFF5E1 0%, #FFE5B4 50%, #FFF5E1 100%)",
      position: "relative",
      overflow: "hidden"
    }}>
      
      {/* Decorative background blobs */}
      <Box sx={{
        position: "absolute",
        top: "-20%",
        right: "-10%",
        width: 600,
        height: 600,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,107,107,0.2) 0%, transparent 70%)",
        filter: "blur(80px)",
        zIndex: 0
      }} />
      <Box sx={{
        position: "absolute",
        bottom: "-30%",
        left: "-15%",
        width: 700,
        height: 700,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(78,205,196,0.15) 0%, transparent 70%)",
        filter: "blur(100px)",
        zIndex: 0
      }} />
      
      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
        
        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}>
          <Typography sx={{ 
            fontSize: { xs: 36, md: 56 }, 
            fontWeight: 900, 
            color: "#1A1A2E", 
            textAlign: "center", 
            mb: 2,
            letterSpacing: -1
          }}>
            Our <Box component="span" sx={{ color: "#FF6B35" }}>Masterpieces</Box>
          </Typography>
          <Typography sx={{ 
            color: "#4A4A4A", 
            textAlign: "center", 
            fontSize: { xs: 16, md: 20 }, 
            mb: 6, 
            maxWidth: 650, 
            mx: "auto",
            fontWeight: 500,
            lineHeight: 1.7
          }}>
            Each project tells a story of innovation, quality and trust. 250+ dreams built, zero compromises. Explore our portfolio below.
          </Typography>
        </motion.div>

        {/* Filter Buttons */}
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, justifyContent: "center", mb: 8 }}>
          {categories.map((cat) => (
            <motion.div key={cat} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => setFilter(cat)}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: "50px",
                  fontSize: 15,
                  fontWeight: 700,
                  textTransform: "none",
                  background: filter === cat 
                    ? "linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)" 
                    : "rgba(255,255,255,0.8)",
                  color: filter === cat ? "#fff" : "#1A1A2E",
                  border: "2px solid",
                  borderColor: filter === cat ? "transparent" : "rgba(255,107,53,0.3)",
                  backdropFilter: "blur(10px)",
                  boxShadow: filter === cat 
                    ? "0 10px 30px rgba(255,107,53,0.4)" 
                    : "0 5px 15px rgba(0,0,0,0.05)",
                  transition: "all 0.3s",
                  "&:hover": {
                    boxShadow: "0 15px 35px rgba(255,107,53,0.3)",
                    borderColor: "#FF6B35"
                  }
                }}
              >
                {cat}
              </Button>
            </motion.div>
          ))}
        </Box>

        {/* Masonry Layout - 3 Columns Flex, No Grid */}
        <Box sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "column" },
          gap: 4,
          alignItems: "flex-start"
        }}>
          
          {/* Column 1 */}
          <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
            <AnimatePresence mode="wait">
              {filteredProjects.filter((_, i) => i % 3 === 0).map((project, idx) => (
                <ProjectCard key={project.id} project={project} delay={idx * 0.05} />
              ))}
            </AnimatePresence>
          </Box>

          {/* Column 2 - Offset for masonry effect */}
          <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 4, mt: { md: 8 } }}>
            <AnimatePresence mode="wait">
              {filteredProjects.filter((_, i) => i % 3 === 1).map((project, idx) => (
                <ProjectCard key={project.id} project={project} delay={idx * 0.05 + 0.1} />
              ))}
            </AnimatePresence>
          </Box>

          {/* Column 3 */}
          <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
            <AnimatePresence mode="wait">
              {filteredProjects.filter((_, i) => i % 3 === 2).map((project, idx) => (
                <ProjectCard key={project.id} project={project} delay={idx * 0.05 + 0.2} />
              ))}
            </AnimatePresence>
          </Box>
        </Box>

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Typography sx={{ textAlign: "center", color: "#666", fontSize: 18, mt: 8 }}>
              No projects found in this category
            </Typography>
          </motion.div>
        )}

        {/* CTA */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }}>
          <Box sx={{ textAlign: "center", mt: { xs: 10, md: 14 } }}>
            <Typography sx={{ color: "#1A1A2E", fontSize: { xs: 28, md: 38 }, fontWeight: 800, mb: 3 }}>
              Want Your Project Here Next?
            </Typography>
            <Typography sx={{ color: "#666", fontSize: 18, mb: 4, maxWidth: 600, mx: "auto" }}>
              Let's build something extraordinary together. Free consultation + site visit available.
            </Typography>
            <motion.div whileHover={{ scale: 1.05, y: -5 }}>
              <Button sx={{
                px: 6, py: 2.5,
                background: "linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)",
                color: "#fff",
                borderRadius: "50px",
                fontSize: 18,
                fontWeight: 800,
                textTransform: "none",
                boxShadow: "0 15px 40px rgba(255,107,53,0.4)",
                "&:hover": {
                  boxShadow: "0 20px 50px rgba(255,107,53,0.5)",
                  background: "linear-gradient(135deg, #F7931E 0%, #FF6B35 100%)"
                }
              }}>
                Start Your Project Today
              </Button>
            </motion.div>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
}

// Reusable Project Card Component with 3D Effect
function ProjectCard({ project, delay }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: 30 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -15, rotateX: 5, transition: { duration: 0.3 } }}
      style={{ perspective: 1000 }}
    >
      <Box sx={{
        borderRadius: "30px",
        overflow: "hidden",
        background: "rgba(255,255,255,0.7)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.5)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
        transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        "&:hover": {
          boxShadow: `0 30px 80px ${project.color}40`,
          borderColor: project.color
        }
      }}>
        
        {/* Image with overlay */}
        <Box sx={{ position: "relative", height: { xs: 280, md: 320 }, overflow: "hidden" ,background:"#e6e0de"}}>
          <motion.img
            src={project.img}
            alt={project.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            whileHover={{ scale: 1.12 }}
            transition={{ duration: 0.6 }}
          />
          
          {/* Category Badge */}
          <Chip 
            label={project.category}
            sx={{
              position: "absolute",
              top: 20,
              left: 20,
              background: project.color,
              color: "#fff",
              fontWeight: 800,
              fontSize: 12,
              px: 2,
              height: 32,
              boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              letterSpacing: 0.5
            }}
          />

          {/* Gradient overlay on hover */}
          <Box sx={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(180deg, transparent 40%, ${project.color}20 100%)`,
            opacity: 0,
            transition: "opacity 0.4s",
            ".MuiBox-root:hover &": { opacity: 1 }
          }} />
        </Box>

        {/* Content */}
        <Box sx={{ p: { xs: 3.5, md: 4 } }}>
          <Typography sx={{ 
            color: "#1A1A2E", 
            fontSize: { xs: 22, md: 26 }, 
            fontWeight: 800, 
            mb: 1.5,
            lineHeight: 1.3
          }}>
            {project.title}
          </Typography>
          
          <Typography sx={{ 
            color: "#666", 
            fontSize: 15, 
            mb: 2.5, 
            lineHeight: 1.7,
            minHeight: 50
          }}>
            {project.desc}
          </Typography>

          {/* Highlight */}
          <Box sx={{ 
            display: "inline-flex", 
            alignItems: "center", 
            gap: 1,
            px: 2.5, 
            py: 1, 
            borderRadius: "50px", 
            background: `${project.color}20`,
            border: `1px solid ${project.color}40`,
            mb: 3
          }}>
            <TrendingUp sx={{ color: project.color, fontSize: 18 }} />
            <Typography sx={{ color: project.color, fontSize: 13, fontWeight: 700, letterSpacing: 0.3 }}>
              {project.highlight}
            </Typography>
          </Box>

          {/* Info Grid */}
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2.5, mb: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <LocationOn sx={{ color: project.color, fontSize: 20 }} />
              <Typography sx={{ color: "#4A4A4A", fontSize: 14, fontWeight: 600 }}>{project.location}</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <CalendarMonth sx={{ color: project.color, fontSize: 20 }} />
              <Typography sx={{ color: "#4A4A4A", fontSize: 14, fontWeight: 600 }}>{project.year}</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <SquareFoot sx={{ color: project.color, fontSize: 20 }} />
              <Typography sx={{ color: "#4A4A4A", fontSize: 14, fontWeight: 600 }}>{project.area}</Typography>
            </Box>
          </Box>

          {/* Budget */}
          <Box sx={{ 
            pt: 2.5, 
            borderTop: "2px dashed rgba(0,0,0,0.08)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <Typography sx={{ color: "#888", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>Project Value</Typography>
            <Typography sx={{ 
              color: project.color, 
              fontSize: 22, 
              fontWeight: 900,
              textShadow: `0 2px 10px ${project.color}30`
            }}>
              {project.budget}
            </Typography>
          </Box>
        </Box>
      </Box>
    </motion.div>
  );
}