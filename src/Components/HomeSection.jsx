import { motion, useInView } from "framer-motion";
import { Box, Container, Typography, Button, Stack, Grid, Card, Tabs, Tab, TextField } from "@mui/material";
import { ArrowForward, PlayCircle, Groups, Business, Timer, MilitaryTech, CheckCircle, Home, Apartment, Chair, Architecture, Build } from "@mui/icons-material";
import { useRef, useState ,useEffect} from "react";
import { Link } from "react-router-dom";

function HomeSection() {
  const [tabValue, setTabValue] = useState(0);
  
  const Counter = ({ target, suffix = "" }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    
    useEffect(() => {
      if (inView) {
        let start = 0;
        const end = parseInt(target);
        const timer = setInterval(() => {
          start += Math.ceil(end / 50);
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(start);
        }, 40);
      }
    }, [inView, target]);
    return <span ref={ref}>{count}{suffix}</span>;
  };

  const services = [
    { icon: <Home />, title: "Residential Construction", desc: "Building beautiful and functional homes tailored to your lifestyle." },
    { icon: <Apartment />, title: "Commercial Construction", desc: "Delivering smart and sustainable commercial spaces that empower businesses." },
    { icon: <Chair />, title: "Interior Design", desc: "Creating elegant and comfortable interiors that reflect you." },
    { icon: <Architecture />, title: "Architectural Design", desc: "Innovative designs that combine aesthetics, functionality & value." },
    { icon: <Build />, title: "Renovation & Remodeling", desc: "Transforming spaces with modern solutions and quality upgrades." }
  ];

  const allProjects = [
    { img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80", title: "Modern Villa", loc: "Coimbatore, Tamil Nadu", cat: 1 },
    { img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80", title: "Corporate Office", loc: "Chennai, Tamil Nadu", cat: 2 },
    { img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80", title: "Luxury Apartment", loc: "Bangalore, Karnataka", cat: 3 },
    { img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&q=80", title: "Industrial Building", loc: "Hosur, Tamil Nadu", cat: 4 }
  ];

  const filteredProjects = tabValue === 0 ? allProjects : allProjects.filter(p => p.cat === tabValue);

  const process = [
    { num: "01", title: "Consultation", desc: "We listen to your ideas and understand your requirements." },
    { num: "02", title: "Planning & Design", desc: "Our experts create detailed plans and 3D designs for your vision." },
    { num: "03", title: "Construction", desc: "We build with precision using quality materials and skilled team." },
    { num: "04", title: "Quality Check", desc: "Strict quality inspections at every stage to ensure safety and durability." },
    { num: "05", title: "Handover", desc: "On-time delivery with complete satisfaction and support." }
  ];

  const testimonials = [
    { name: "Karthik R", role: "Home Owner", text: "RD Construction exceeded our expectations! They delivered our dream home on time with excellent quality." },
    { name: "Priya S", role: "Business Owner", text: "Professional team, transparent process, and outstanding results. Highly recommended for any construction work." },
    { name: "Arun V", role: "Developer", text: "Their attention to detail and commitment to quality is truly impressive. Great experience overall." }
  ];

  return (
    <>
    <Box sx={{ bgcolor: "#fff", overflow: "hidden" ,position: "relative",}}>
      
      {/* 1. HERO SECTION */}
      <Box sx={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center"}}>
        <Box
        sx={{position:"absolute",top:0,left:0,width:"100%",height:"100%",backgroundSize:"cover",backgroundRepeat:"no-repeat",
          backgroundPosition:{xs:"10% center",sm:"center",md:"center",lg:"center"},
        zIndex:0,backgroundImage:"url(/img2.jpeg)"}}/>
        <Box 
        sx={{position:"absolute",inset:0,bgcolor:"rgba(0,0,0,0.45)",zIndex:1}}/>

        <Grid container sx={{ minHeight: "100vh",position:"relative",zIndex:2,alignItems:"center" }}>
          <Grid item xs={12} md={6} sx={{ display: "flex", alignItems: "center", p: { xs: 4, md: 8 } }}>
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              {/* <Typography sx={{ fontSize: 14, color: "#FFB800", fontWeight: 700, letterSpacing: 2, mb: 2 }}>RD CONSTRUCTION</Typography> */}
              <Typography sx={{ fontSize: { xs: 30, md: 40 }, fontWeight: {md:600}, color: "#cbc6f1d0", lineHeight: 1.2, mb:3 }}>
                WE BUILD <br/> DREAMS INTO <br/>
                <Box component="span" sx={{ color: "#FFB800" }}>REALITY</Box>
              </Typography>
              <Typography sx={{ fontSize: {xs:16,md:20}, color: "#fff", mb: 4, maxWidth: 500, lineHeight: 1.7 }}>
                Delivering exceptional construction solutions with quality, integrity and innovation.
              </Typography>
             
            </motion.div>
          </Grid>
           {/* <Grid item xs={12} md={6} sx={{ position: "relative" }}> 
             <motion.img 
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ duration: 0.8 }}
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80" 
              style={{ width: "100%", height: "50vh", objectFit: "cover" }} 
              alt="Modern Villa"
            /> 
             <Box sx={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 80, height: 80, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <PlayCircle sx={{ fontSize: 50, color: "#FFB800" }} />
            </Box> 
            <Box sx={{ position: "absolute", top: 40, right: 40, background: "rgba(255,255,255,0.95)", px: 3, py: 1.5, borderRadius: "12px" }}>
              <Typography sx={{ fontSize: 14, fontWeight: 700, color: "#000" }}>15+ Years Experience</Typography>
            </Box>
          </Grid> */}
        </Grid>

        {/* Stats Bar */}
        <Box sx={{ position: "absolute", bottom:0 , left: 0, right: 0, background: "rgba(10,10,10,0.9)", backdropFilter: "blur(10px)", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <Container maxWidth="lg">
            <Grid container py={4} spacing={4}>
              {[
                { icon: <Groups />, num: "250", suffix: "+", label: "Happy Clients" },
                { icon: <Business />, num: "500", suffix: "+", label: "Projects Completed" },
                { icon: <Timer />, num: "15", suffix: "+", label: "Years Experience" },
                { icon: <MilitaryTech />, num: "25", suffix: "+", label: "Awards Won" }
              ].map((stat, i) => (
                <Grid item xs={6} md={3} key={i}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2, color: "#fff" }}>
                    <Box sx={{ color: "#FFB800", fontSize: 35 }}>{stat.icon}</Box>
                    <Box>
                      <Typography sx={{ fontSize: 32, fontWeight: 900 }}><Counter target={stat.num} suffix={stat.suffix} /></Typography>
                      <Typography sx={{ fontSize: 13, color: "#AAA" }}>{stat.label}</Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box> 
      </Box>

      {/* 2. ABOUT SECTION */}
      <Box sx={{ py: { xs: 10, md: 15 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={8} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}>
                <Typography sx={{ fontSize: 14, color: "#FFB800", fontWeight: 700, letterSpacing: 2, mb: 2 }}>ABOUT US</Typography>
                <Typography sx={{ fontSize: { xs: 36, md: 48 }, fontWeight: 900, color: "#000", mb: 3, lineHeight: 1.3 }}>
                  Building with <Box component="span" sx={{ color: "#FFB800" }}>Passion</Box><br/>
                  Delivering with <Box component="span" sx={{ color: "#FFB800" }}>Purpose</Box>
                </Typography>
                <Typography sx={{ fontSize: 16, color: "#666", mb: 4, lineHeight: 1.8 }}>
                  RD Construction is a trusted name in the construction industry, known for delivering high-quality residential, commercial, and industrial projects. We combine modern technology, skilled professionals, and premium materials to build spaces that stand the test of time.
                </Typography>
                <Grid container spacing={3}>
                  {[
                    { icon: <CheckCircle />, title: "Quality Assurance" },
                    { icon: <Timer />, title: "Timely Delivery" },
                    { icon: <Groups />, title: "Client Satisfaction" },
                    { icon: <MilitaryTech />, title: "Innovative Solutions" }
                  ].map((item, i) => (
                    <Grid item xs={6} key={i}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <Box sx={{ color: "#FFB800", fontSize: 24 }}>{item.icon}</Box>
                        <Typography sx={{ fontSize: 15, fontWeight: 600, color: "#000" }}>{item.title}</Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ position: "relative" }}>
                <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80" style={{ width: "100%", borderRadius: "20px" }} alt="Modern House" />
                <Box sx={{ position: "absolute", bottom: -30, right: {md:-30,xs:10},left:{xs:"60%"}, background: "#FFB800", p: {md:4,xs:1}, borderRadius: "20px", boxShadow: "0 20px 50px rgba(0,0,0,0.2)" }}>
                  <Typography sx={{ fontSize: {md:48,xs:20}, fontWeight: {md:900}, color: "#000" }}>500+</Typography>
                  <Typography sx={{ color: "#000", fontWeight: {md:600,xs:600} }}>Successful Projects</Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 3. SERVICES - 5 CARDS */}
      <Box sx={{ py: { xs: 1, md: 5}, bgcolor: "#e0c0a2" }}>
        <Container maxWidth="lg">
          <Typography sx={{ textAlign: "center", fontSize: 14, color: "#23491c", fontWeight: 700, letterSpacing: 2, mb: 0 }}>OUR SERVICES</Typography>
          <Typography sx={{ textAlign: "center", fontSize: { xs: 36, md: 48 }, fontWeight: 900, color: "#000", mb: 2 }}>
            Comprehensive Construction <Box component="span" sx={{ color: "#095f4a" }}>Solutions</Box>
          </Typography>
          <Grid container spacing={4}>
            {services.map((s, i) => (
              <Grid item xs={12} sm={6} md={2.4} key={i}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} whileHover={{ y: -10 }}>
                  <Card sx={{ p: 2, textAlign: "center",maxWidth:{md:170}, height: {md:230}, borderRadius: "20px", boxShadow: "0 5px 20px rgba(0,0,0,0.05)", "&:hover": { boxShadow: "0 15px 40px rgba(255,184,0,0.3)" } }}>
                    <Box sx={{ width: 70, height: 70, borderRadius: "50%", background: "#FFF4D6", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 3, color: "#FFB800", fontSize: 35 }}>{s.icon}</Box>
                    <Typography sx={{ fontSize: 18, fontWeight: 800, color: "#000", mb: 2 }}>{s.title}</Typography>
                    <Typography sx={{ fontSize: 13, color: "#666", lineHeight: 1.6, mb: 3 }}>{s.desc}</Typography>
                    {/* <Box sx={{ width: 35, height: 35, borderRadius: "50%", background: "#FFB800", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", cursor: "pointer" }}> */}
                      {/* <ArrowForward sx={{ color: "#000", fontSize: 18 }} /> */}
                    {/* </Box> */}
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 4. PROJECTS WITH TABS */}
      <Box sx={{ py: { xs: 5, md: 10 } }}>
        <Container maxWidth="xl">
          <Typography sx={{ textAlign: "center", fontSize: 14, color: "#FFB800", fontWeight: 700, letterSpacing: 2, mb: 2 }}>OUR PROJECTS</Typography>
          <Typography sx={{ textAlign: "center", fontSize: { xs: 36, md: 48 }, fontWeight: 900, color: "#000", mb: 4 }}>
            Our Landmark <Box component="span" sx={{ color: "#FFB800" }}>Projects</Box>
          </Typography>
          
          <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} centered sx={{ mb: 6, "& .MuiTab-root": { fontWeight: 700, textTransform: "none", fontSize: 16 }, "& .Mui-selected": { color: "#FFB800 !important" } }}>
            {["All", "Residential", "Commercial", "Interior", "Industrial"].map((tab, i) => <Tab key={i} label={tab} />)}
          </Tabs>

          <Grid container spacing={4}>
            {filteredProjects.map((p, i) => (
              <Grid item xs={12} sm={6} md={3} key={i}>
                <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}>
                  <Box sx={{ borderRadius: "15px", overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}>
                    <img src={p.img} style={{ width: "100%", height: 250, objectFit: "cover" }} alt={p.title} />
                    <Box sx={{ p: 3 }}>
                      <Typography sx={{ fontSize: 18, fontWeight: 800, color: "#000", mb: 0.5 }}>{p.title}</Typography>
                      <Typography sx={{ fontSize: 13, color: "#666" }}>{p.loc}</Typography>
                    </Box>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ textAlign: "center", mt: 6 }}>
            <Button component={Link} to="/projects" sx={{ px: 5, py: 1.8, background: "#FFB800", color: "#000", borderRadius: "50px", fontWeight: 700, textTransform: "none" }}>
              View All Projects <ArrowForward sx={{ ml: 1 }} />
            </Button>
          </Box>
        </Container>
      </Box>

      {/* 5. PROCESS */}
      <Box sx={{ py: { xs: 1, md: 1 }, bgcolor: "#F8F9FA" }}>
        <Container maxWidth="lg">
          <Typography sx={{ textAlign: "center", fontSize: 14, color: "#FFB800", fontWeight: 700, letterSpacing: 2, mb: 2 }}>OUR PROCESS</Typography>
          <Typography sx={{ textAlign: "center", fontSize: { xs: 36, md: 48 }, fontWeight: 900, color: "#000", mb: 8 }}>
            From Concept to <Box component="span" sx={{ color: "#FFB800" }}>Creation</Box>
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            {process.map((p, i) => (
              <Grid item xs={12} sm={6} md={2.4} key={i}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                  <Box sx={{ textAlign: "center" }}>
                    <Box sx={{ width: 80, height: 80, borderRadius: "50%", background: i % 2 === 0 ? "#FFB800" : "#1A1A1A", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 3 }}>
                      <Typography sx={{ fontSize: 24, fontWeight: 900, color: i % 2 === 0 ? "#000" : "#FFB800" }}>{p.num}</Typography>
                    </Box>
                    <Typography sx={{ fontSize: 18, fontWeight: 800, color: "#000", mb: 1 }}>{p.title}</Typography>
                    <Typography sx={{ fontSize: 13, color: "#666", lineHeight: 1.6 }}>{p.desc}</Typography>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 6. WHY CHOOSE US */}
      <Box sx={{ py: { xs: 10, md: 15 }, bgcolor: "#1A1A1A", color: "#fff" }}>
        <Container maxWidth="lg">
          <Grid container spacing={8} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography sx={{ fontSize: 14, color: "#FFB800", fontWeight: 700, letterSpacing: 2, mb: 2 }}>WHY CHOOSE US</Typography>
              <Typography sx={{ fontSize: { xs: 36, md: 48 }, fontWeight: 900, mb: 3 }}>We Build Trust & Lasting Relationships</Typography>
              <Grid container spacing={3}>
                {["Experienced Professionals", "Premium Quality Materials", "On-Time Delivery", "Transparent Pricing", "After Sales Support"].map((item, i) => (
                  <Grid item xs={12} sm={6} key={i}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                      <CheckCircle sx={{ color: "#FFB800" }} />
                      <Typography sx={{ fontSize: 15, fontWeight: 600 }}>{item}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
            <Grid item xs={12} md={6}>
              <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80" style={{ width: "100%", borderRadius: "20px" }} alt="Engineers" />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 7. TESTIMONIALS */}
      <Box sx={{ py: { xs: 1, md: 1} }}>
        <Container maxWidth="lg">
          <Typography sx={{ textAlign: "center", fontSize: 14, color: "#FFB800", fontWeight: 700, letterSpacing: 2, mb: 2 }}>CLIENTS SAY</Typography>
          <Typography sx={{ textAlign: "center", fontSize: { xs: 36, md: 48 }, fontWeight: 900, color: "#000", mb: 8 }}>
            What Our <Box component="span" sx={{ color: "#FFB800" }}>Clients Say</Box>
          </Typography>
          <Grid container spacing={4}>
            {testimonials.map((t, i) => (
              <Grid item xs={12} md={4} key={i}>
                <Card sx={{ p: 4, borderRadius: "20px", boxShadow: "0 10px 30px rgba(0,0,0,0.08)", height: {md:150},width:{md:600} }}>
                  <Typography sx={{ fontSize: 50, color: "#FFB800", lineHeight: 1 }}>"</Typography>
                  <Typography sx={{ fontSize: 15, color: "#666", lineHeight: 1.7, mb: 3, fontStyle: "italic" }}>{t.text}</Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Box sx={{ width: 50, height: 50, borderRadius: "50%", background: "#FFB800" }} />
                    <Box>
                      <Typography sx={{ fontWeight: 800, color: "#000" }}>{t.name}</Typography>
                      <Typography sx={{ fontSize: 13, color: "#666" }}>{t.role}</Typography>
                    </Box>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

    </Box>
    </>
  );
}
export default HomeSection;