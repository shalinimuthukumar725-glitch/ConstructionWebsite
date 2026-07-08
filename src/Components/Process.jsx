import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Box, Container, Typography } from "@mui/material";
import { Phone, Brush, Calculate, Handshake, Foundation, Construction, Handyman, Key } from "@mui/icons-material";

const processSteps = [
  {
    num: "01",
    icon: <Phone />,
    title: "Site Visit & Consultation",
    time: "1-2 Days",
    desc: "Our engineer visits your site for free. We measure land, test soil quality, understand Vastu needs and discuss your vision in detail.",
    deliverable: "Site Report + Rough Concept",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
  },
  {
    num: "02", 
    icon: <Brush />,
    title: "3D Design & Planning",
    time: "7-10 Days",
    desc: "Based on your requirement we create 2D floor plans and photorealistic 3D elevations. You get 2-3 design options to choose from.",
    deliverable: "3D Walkthrough + Floor Plans",
    img: "/design2.jpg"
  },
  {
    num: "03",
    icon: <Calculate />,
    title: "Transparent Quotation",
    time: "2-3 Days", 
    desc: "Detailed BOQ with brand names, labor cost, material rate. Zero hidden charges. Payment split into 6 stages for your convenience.",
    deliverable: "Item-wise Cost Breakdown",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80"
  },
  {
    num: "04",
    icon: <Handshake />,
    title: "Agreement & Approvals",
    time: "3-5 Days",
    desc: "Legal agreement signed. We handle all CMDA, DTCP, Panchayat approvals. You don't need to run behind government offices.",
    deliverable: "Signed Contract + Govt NOC",
    img: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800&q=80"
  },
  {
    num: "05",
    icon: <Foundation />,
    title: "Foundation Work",
    time: "3-4 Weeks",
    desc: "Site marking, excavation, PCC, footing, plinth beam. Only TMT steel and OPC cement used. Structural engineer supervises daily.",
    deliverable: "Foundation Completion Certificate",
    img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80"
  },
  {
    num: "06",
    icon: <Construction />,
    title: "Construction & Finishing",
    time: "3-6 Months",
    desc: "Brickwork, RCC slabs, plastering, electrical, plumbing, tiling, painting. Stage by stage client approval taken. Weekly updates sent.",
    deliverable: "Stage QC Reports",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
  },
  {
    num: "07",
    icon: <Handyman />,
    title: "Interior & Detailing",
    time: "2-3 Weeks",
    desc: "Modular kitchen, wardrobes, false ceiling, lighting, sanitary. You select brands. Final deep cleaning and pest control done.",
    deliverable: "Ready to Move-in House",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80"
  },
  {
    num: "08",
    icon: <Key />,
    title: "Handover & Warranty",
    time: "1 Day",
    desc: "Final walkthrough with snag list. We fix everything in 24hrs. Key handover with 5-year structural warranty + 1-year service warranty.",
    deliverable: "Keys + Warranty Card",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80"
  }
];

// Rest of the component code same as before...
export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Box ref={ref} sx={{ py: { xs: 10, md: 16 }, px: { xs: 3, md: 8 }, bgcolor: "#140d27", position: "relative", overflow: "hidden" }}>
      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <Typography sx={{ fontSize: { xs: 32, md: 48 }, fontWeight: 900, color: "#fff", textAlign: "center", mb: 2 }}>
            How We <Box component="span" sx={{ color: "#f97316" }}>Build</Box> Your Dream
          </Typography>
          <Typography sx={{ color: "#aaa", textAlign: "center", fontSize: 18, mb: 8, maxWidth: 700, mx: "auto" }}>
            8 transparent steps. Zero confusion. You approve every stage before we move forward.
          </Typography>
        </motion.div>

        <Box sx={{ 
          position: "absolute", 
          left: "50%", 
          top: 180, 
          bottom: 100, 
          width: 3, 
          bgcolor: "rgba(249,115,22,0.2)",
          display: { xs: "none", lg: "block" },
          transform: "translateX(-50%)"
        }}>
          <motion.div style={{ width: "100%", bgcolor: "#f97316", height: lineHeight }} />
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 8, lg: 12 } }}>
          {processSteps.map((step, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <Box sx={{
                  display: "flex",
                  flexDirection: { xs: "column", lg: isLeft ? "row" : "row-reverse" },
                  alignItems: "center",
                  gap: { xs: 4, lg: 6 },
                  position: "relative"
                }}>
                  <Box sx={{
                    position: { lg: "absolute" },
                    left: { lg: "50%" },
                    transform: { lg: "translateX(-50%)" },
                    zIndex: 3,
                    width: { xs: 70, lg: 90 },
                    height: { xs: 70, lg: 90 },
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "6px solid #0a0a0a",
                    boxShadow: "0 0 0 4px rgba(249,115,22,0.3)",
                    flexShrink: 0
                  }}>
                    <Typography sx={{ color: "#fff", fontSize: { xs: 22, lg: 28 }, fontWeight: 900 }}>{step.num}</Typography>
                  </Box>

                  <Box sx={{
                    flex: 1,
                    maxWidth: { lg: "45%" },
                    ml: { lg: isLeft ? 0 : "25%" },
                    mr: { lg: isLeft ? "25%" : 0 }
                  }}>
                    <Box sx={{
                      p: { xs: 4, md: 5 },
                      borderRadius: "25px",
                      bgcolor: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      backdropFilter: "blur(10px)",
                      transition: "all 0.4s",
                      "&:hover": {
                        borderColor: "rgba(249,115,22,0.5)",
                        transform: "translateY(-8px)",
                        boxShadow: "0 25px 50px rgba(249,115,22,0.15)"
                      }
                    }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                        <Box sx={{ color: "#f97316", fontSize: 32 }}>{step.icon}</Box>
                        <Typography sx={{ color: "#f97316", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>{step.time}</Typography>
                      </Box>
                      <Typography sx={{ color: "#fff", fontSize: { xs: 24, md: 28 }, fontWeight: 800, mb: 2 }}>{step.title}</Typography>
                      <Typography sx={{ color: "#bbb", fontSize: 16, lineHeight: 1.8, mb: 2.5 }}>{step.desc}</Typography>
                      <Box sx={{ display: "inline-block", px: 2.5, py: 1, borderRadius: "50px", bgcolor: "rgba(249,115,22,0.15)", border: "1px solid rgba(249,115,22,0.3)" }}>
                        <Typography sx={{ color: "#f97316", fontSize: 13, fontWeight: 700 }}>Deliverable: {step.deliverable}</Typography>
                      </Box>
                    </Box>
                  </Box>

                  <Box sx={{
                    flex: 1,
                    maxWidth: { lg: "45%" },
                    height: { xs: 250, md: 320 },
                    borderRadius: "25px",
                    overflow: "hidden",
                    boxShadow: "0 30px 60px rgba(0,0,0,0.4)"
                  }}>
                    <motion.img
                      src={step.img}
                      alt={step.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.5 }}
                    />
                  </Box>
                </Box>
              </motion.div>
            );
          })}
        </Box>

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} viewport={{ once: true }}>
          <Box sx={{ textAlign: "center", mt: { xs: 10, md: 14 } }}>
            <Typography sx={{ color: "#fff", fontSize: { xs: 28, md: 36 }, fontWeight: 800, mb: 3 }}>
              Ready to Start Your <Box component="span" sx={{ color: "#f97316" }}>Project?</Box>
            </Typography>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Box component="a" href="tel:+919150755751" sx={{
                display: "inline-block",
                px: 6, py: 2.5,
                background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
                color: "#fff",
                borderRadius: "50px",
                fontSize: 18,
                fontWeight: 700,
                textDecoration: "none",
                boxShadow: "0 15px 35px rgba(249,115,22,0.4)"
              }}>
                Book Free Site Visit
              </Box>
            </motion.div>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
}