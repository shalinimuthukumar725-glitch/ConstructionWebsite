

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Box, Container, Typography, TextField, Button, Checkbox, FormControlLabel 
} from "@mui/material";
import { 
  Phone, Email, LocationOn, Language, AccessTime, Send as SendIcon,
  SupportAgent, CheckCircle, Schedule, Construction, HeadsetMic,
  ArrowForward as ArrowForwardIcon  // <-- Itha add pannen
} from "@mui/icons-material";

const offices = [
  { city: "Head Office – Chennai", addr: "No. 45, Construction Avenue, Anna Salai, Chennai - 600 001, Tamil Nadu, India", phone: "+91 98765 43210" },
  { city: "Branch Office – Coimbatore", addr: "No. 18, Avinashi Road, Civil Lines, Coimbatore - 641 018, Tamil Nadu, India", phone: "+91 87654 32109" },
  { city: "Branch Office – Bangalore", addr: "No. 27, MG Road, Indiranagar, Bangalore - 560 038, Karnataka, India", phone: "+91 76543 21098" },
  { city: "Branch Office – Madurai", addr: "No. 12, Bypass Road, Madurai, Tamil Nadu - 625 010, India", phone: "+91 65432 10987" }
];

const features = [
  { icon: <CheckCircle />, title: "100% Satisfaction", desc: "We ensure quality" },
  { icon: <Schedule />, title: "On Time Delivery", desc: "We value your time" },
  { icon: <Construction />, title: "Latest Technology", desc: "We build the future" },
  { icon: <HeadsetMic />, title: "24/7 Support", desc: "We're always here" }
];

const faqs = [
  { q: "How can I get a quote for my project?", a: "Fill the contact form or call us. We provide free site visit + detailed quotation within 24 hours." },
  { q: "What types of projects do you handle?", a: "Residential, commercial, industrial & infrastructure. From 600 sqft homes to 50-acre factories." },
  { q: "How long does a typical project take?", a: "2BHK: 4-5 months. Villa: 8-12 months. Commercial: 6-18 months with Gantt chart tracking." },
  { q: "Do you provide design and planning services?", a: "Yes, complete 2D + 3D design, structural drawings & municipality approvals included." },
  { q: "What areas do you serve?", a: "Chennai, Coimbatore, Bangalore, Madurai & all major cities in South India." }
];

export default function ContactUs() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", subject: "", message: "", agree: false });
  const [openFaq, setOpenFaq] = useState(null);

  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!formData.agree) return alert("Please agree to Privacy Policy");
    alert("Message sent successfully!");
    setFormData({ name: "", phone: "", email: "", subject: "", message: "", agree: false });
  };

  return (
    <Box sx={{ bgcolor: "#fff", overflow: "hidden" }}>
      
      {/* HERO BANNER */}
      <Box sx={{
        position: "relative",
        height: { xs: "70vh", md: "85vh" },
        backgroundImage: "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.75)), url('/img1.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center"
      }}>
        <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2, px: { xs: 3, md: 8 } }}>
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <Typography sx={{ color: "#f97316", fontSize: 14, fontWeight: 700, letterSpacing: 2, mb:{md: 2,xs:4} }}>
              HOME / CONTACT US
            </Typography>
            <Typography sx={{
              fontSize: { xs: "3rem", md: "5rem" },
              fontWeight: 900,
              color: "#fff",
              lineHeight: 1.1,
              mb: 2
            }}>
              Get In <br /><Box component="span" sx={{ color: "#f97316" }}>Touch</Box>
            </Typography>
            <Typography sx={{ color: "#ccc", fontSize: { xs: 16, md: 18 }, maxWidth: 600, mb: {md:5 }}}>
              We're here to help and answer any question you might have. We look forward to hearing from you.
            </Typography>

            {/* Quick Info Cards */}
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 ,display:{xs:"none"}}}>
              {[
                { icon: <Phone />, label: "Call Us", value: "+91 98765 43210" },
                { icon: <Email />, label: "Email Us", value: "info@rdconstruction.com" },
                { icon: <AccessTime />, label: "Working Hours", value: "Mon - Sat: 9:00 AM - 7:00 PM" },
                { icon: <LocationOn />, label: "Visit Us", value: "Chennai, Tamil Nadu, India" }
              ].map((item, i) => (
                <motion.div key={i} whileHover={{ y: -5 }}>
                  <Box sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    bgcolor: "rgba(255,255,255,0.08)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "15px",
                    px: 3,
                    py: 2.5,
                    maxWidth: {md:550}
                  }}>
                    <Box sx={{ color: "#f97316", fontSize: 30 }}>{item.icon}</Box>
                    <Box>
                      <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{item.label}</Typography>
                      <Typography sx={{ color: "#ddd", fontSize: 15 }}>{item.value}</Typography>
                    </Box>
                  </Box>
                </motion.div>
              ))}
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* FORM + CONTACT INFO */}
      <Box sx={{ py: { xs: 8, md: 14 }, px: { xs: 3, md: 8 } }}>
        <Container maxWidth="xl">
          <Box sx={{
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            gap: { xs: 6, lg: 8 }
          }}>
            
            {/* LEFT - FORM */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ flex: "1 1 60%" }}>
              <Box sx={{
                p: { xs: 4, md: 6 },
                borderRadius: "30px",
                boxShadow: "0 40px 80px rgba(0,0,0,0.08)",
                border: "1px solid #f0f0f0"
              }}>
                <Typography sx={{ fontSize: { xs: 28, md: 36 }, fontWeight: 800, mb: 1 }}>
                  Send Us A <Box component="span" sx={{ color: "#f97316" }}>Message</Box>
                </Typography>
                <Box sx={{ width: 60, height: 4, bgcolor: "#f97316", borderRadius: 2, mb: 4 }} />

                <Box component="form" onSubmit={handleSubmit}>
                  <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2.5, mb: 2.5 }}>
                    <TextField fullWidth label="Full Name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    <TextField fullWidth label="Phone Number" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                  </Box>
                  
                  <TextField fullWidth label="Email Address" required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} sx={{ mb: 2.5 }} />
                  <TextField fullWidth label="Subject" required value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} sx={{ mb: 2.5 }} />
                  <TextField fullWidth label="Your Message" required multiline rows={5} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} sx={{ mb: 3 }} />

                  <FormControlLabel
                    control={<Checkbox checked={formData.agree} onChange={e => setFormData({...formData, agree: e.target.checked})} sx={{ color: "#f97316" }} />}
                    label={<Typography>I agree to the <Box component="span" sx={{ color: "#f97316", fontWeight: 700 }}>Privacy Policy</Box></Typography>}
                    sx={{ mb: 3 }}
                  />

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button type="submit" fullWidth endIcon={<ArrowForwardIcon />} sx={{
                      background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
                      color: "#fff",
                      py: 2,
                      borderRadius: "15px",
                      fontSize: 17,
                      fontWeight: 700,
                      textTransform: "none",
                      boxShadow: "0 15px 35px rgba(249,115,22,0.4)",
                      "&:hover": { boxShadow: "0 20px 45px rgba(249,115,22,0.6)" }
                    }}>
                      Send Message
                    </Button>
                  </motion.div>
                </Box>
              </Box>
            </motion.div>

            {/* RIGHT - CONTACT INFO */}
            <Box sx={{ flex: "1 1 40%" }}>
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <Typography sx={{ fontSize: { xs: 28, md: 36 }, fontWeight: 800, mb: 1 }}>
                  Get In <Box component="span" sx={{ color: "#f97316" }}>Touch</Box>
                </Typography>
                <Box sx={{ width: 60, height: 4, bgcolor: "#f97316", borderRadius: 2, mb: 4 }} />

                <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                  {[
                    { icon: <Phone />, bg: "#1e3a8a", title: "Call Us", value: "+91 98765 43210", sub: "Mon - Sat: 9:00 AM - 7:00 PM" },
                    { icon: <Email />, bg: "#f97316", title: "Email Us", value: "info@rdconstruction.com", sub: "We reply within 24 hours" },
                    { icon: <LocationOn />, bg: "#1e3a8a", title: "Our Location", value: "No. 45, Construction Avenue,", sub: "Chennai - 600 001, Tamil Nadu, India" },
                    { icon: <Language />, bg: "#f97316", title: "Website", value: "www.rdconstruction.com", sub: "Visit our website" }
                  ].map((item, i) => (
                    <motion.div key={i} whileHover={{ x: 10 }}>
                      <Box sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 3,
                        p: 3.5,
                        borderRadius: "20px",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
                        border: "1px solid #f5f5f5"
                      }}>
                        <Box sx={{
                          width: 60, height: 60, borderRadius: "15px", bgcolor: item.bg,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          color: "#fff", fontSize: 28, flexShrink: 0
                        }}>
                          {item.icon}
                        </Box>
                        <Box>
                          <Typography sx={{ fontWeight: 700, fontSize: 18, mb: 0.5 }}>{item.title}</Typography>
                          <Typography sx={{ color: "#333", fontSize: 15, fontWeight: 600 }}>{item.value}</Typography>
                          <Typography sx={{ color: "#777", fontSize: 14 }}>{item.sub}</Typography>
                        </Box>
                      </Box>
                    </motion.div>
                  ))}
                </Box>
              </motion.div>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* MAP + OFFICES */}
      <Box sx={{ py: { xs: 8, md: 12 }, px: { xs: 3, md: 8 }, bgcolor: "#FFFDF7" }}>
        <Container maxWidth="xl">
          <Box sx={{ display: "flex", flexDirection: { xs: "column", lg: "row" }, gap: { xs: 6, lg: 8 } }}>
            
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} style={{ flex: "1 1 50%" }}>
              <Box sx={{ width: "100%", height: { xs: 350, md: 500 }, borderRadius: "30px", overflow: "hidden", boxShadow: "0 40px 80px rgba(0,0,0,0.12)" }}>
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.857!2d80.2707!3d13.0827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDA0JzU4LjAiTiA4MMKwMTYnMTQuNSJF!5e0!3m2!1sen!2sin!4v123456789"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                ></iframe>
              </Box>
            </motion.div>

            <Box sx={{ flex: "1 1 50%" }}>
              <Typography sx={{ fontSize: { xs: 28, md: 36 }, fontWeight: 800, mb: 1 }}>
                Our <Box component="span" sx={{ color: "#f97316" }}>Office</Box>
              </Typography>
              <Box sx={{ width: 60, height: 4, bgcolor: "#f97316", borderRadius: 2, mb: 4 }} />

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                {offices.map((office, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                    <Box sx={{ p: 3.5, borderRadius: "20px", bgcolor: "#fff", boxShadow: "0 8px 25px rgba(0,0,0,0.05)", border: "1px solid #f0f0f0", display: "flex", gap: 3 }}>
                      <LocationOn sx={{ color: "#f97316", fontSize: 28, mt: 0.5, flexShrink: 0 }} />
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ fontWeight: 700, fontSize: 17, mb: 1 }}>{office.city}</Typography>
                        <Typography sx={{ color: "#666", fontSize: 14, lineHeight: 1.7, mb: 1.5 }}>{office.addr}</Typography>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <Phone sx={{ color: "#f97316", fontSize: 18 }} />
                          <Typography sx={{ color: "#f97316", fontWeight: 700, fontSize: 15 }}>{office.phone}</Typography>
                        </Box>
                      </Box>
                    </Box>
                  </motion.div>
                ))}
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* FAQ + CTA */}
      <Box sx={{ py: { xs: 8, md: 12 }, px: { xs: 3, md: 8 } }}>
        <Container maxWidth="xl">
          <Box sx={{ display: "flex", flexDirection: { xs: "column", lg: "row" }, gap: { xs: 6, lg: 8 } }}>
            
            {/* FAQ */}
            <Box sx={{ flex: "1 1 55%" }}>
              <Typography sx={{ fontSize: { xs: 28, md: 36 }, fontWeight: 800, mb: 1 }}>
                Frequently Asked <Box component="span" sx={{ color: "#f97316" }}>Questions</Box>
              </Typography>
              <Box sx={{ width: 60, height: 4, bgcolor: "#f97316", borderRadius: 2, mb: 4 }} />

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {faqs.map((faq, i) => (
                  <motion.div key={i} whileHover={{ x: 5 }}>
                    <Box sx={{ border: "1px solid #e5e5e5", borderRadius: "15px", overflow: "hidden" }}>
                      <Box onClick={() => setOpenFaq(openFaq === i ? null : i)} sx={{ p: 3, display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", bgcolor: openFaq === i ? "#FFF5EB" : "#fff" }}>
                        <Typography sx={{ fontWeight: 700, fontSize: 16 }}>{faq.q}</Typography>
                        <Typography sx={{ fontSize: 24, color: "#f97316", fontWeight: 300 }}>
                          {openFaq === i ? "−" : "+"}
                        </Typography>
                      </Box>
                      <AnimatePresence>
                        {openFaq === i && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                            <Typography sx={{ p: 3, pt: 0, color: "#666", lineHeight: 1.8 }}>{faq.a}</Typography>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Box>
                  </motion.div>
                ))}
              </Box>
            </Box>

            {/* CTA CARD */}
            <Box sx={{ flex: "1 1 45%" }}>
              <motion.div whileHover={{ y: -10 }}>
                <Box sx={{
                  height: "100%", minHeight: 400, borderRadius: "30px",
                  backgroundImage: "linear-gradient(135deg, rgba(30,58,138,0.95) 0%, rgba(15,23,42,0.95) 100%), url('/construction-bg.jpg')",
                  backgroundSize: "cover", backgroundPosition: "center",
                  p: { xs: 4, md: 6 }, display: "flex", flexDirection: "column", justifyContent: "center"
                }}>
                  <SupportAgent sx={{ fontSize: 60, color: "#f97316", mb: 3 }} />
                  <Typography sx={{ fontSize: { xs: 32, md: 40 }, fontWeight: 900, color: "#fff", mb: 2, lineHeight: 1.2 }}>
                    Have A Project <br />In <Box component="span" sx={{ color: "#f97316" }}>Mind?</Box>
                  </Typography>
                  <Typography sx={{ color: "#ccc", fontSize: 17, mb: 4, lineHeight: 1.8 }}>
                    Let's build something amazing together. Our team is ready to bring your vision to life.
                  </Typography>
                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Button endIcon={<ArrowForwardIcon />} sx={{
                      bgcolor: "#f97316", color: "#fff", px: 5, py: 2, borderRadius: "50px",
                      fontWeight: 700, textTransform: "none", fontSize: 16,
                      "&:hover": { bgcolor: "#ea580c" }
                    }}>
                      Get Free Consultation
                    </Button>
                  </motion.div>
                </Box>
              </motion.div>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* FEATURES BAR */}
      <Box sx={{ py: 6, px: { xs: 3, md: 8 }, bgcolor: "#0a0a0a" }}>
        <Container maxWidth="xl">
          <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-around", gap: 4 }}>
            {features.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box sx={{ color: "#f97316", fontSize: 40 }}>{item.icon}</Box>
                  <Box>
                    <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 17 }}>{item.title}</Typography>
                    <Typography sx={{ color: "#999", fontSize: 14 }}>{item.desc}</Typography>
                  </Box>
                </Box>
              </motion.div>
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  );
}