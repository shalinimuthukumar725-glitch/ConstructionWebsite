import React, { useState } from "react";
import { Dialog, DialogContent, Box, Typography, TextField, Button, MenuItem, IconButton, Snackbar, Alert } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import { motion, AnimatePresence } from "framer-motion";

const fontLink = "https://fonts.googleapis.com/css2?family=Outfit:wght@600;700&family=Poppins:wght@400;500&display=swap";

function GetQuote({ open, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    message: ""
  });
  const [success, setSuccess] = useState(false);

  // *** UNODA WHATSAPP NUMBER PODU INGA - 91 oda start aaganum ***
  const WHATSAPP_NUMBER = "91 9150755751"; // Example: 91 + 10 digit number

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // WhatsApp message format
    const message = `🏗️ *New Quote Request - RD Construction*
    
*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Email:* ${formData.email || "Not provided"}
*Project Type:* ${formData.projectType}
*Message:* ${formData.message || "No message"}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");

    // Success message kaatu
    setSuccess(true);
    
    // Form clear pannu
    setFormData({ name: "", phone: "", email: "", projectType: "", message: "" });
    
    // 2 sec kazhichi modal close pannu
    setTimeout(() => {
      onClose();
      setSuccess(false);
    }, 2000);
  };

  return (
    <>
      <style>{`@import url('${fontLink}');`}</style>
      
      <Dialog 
        open={open} 
        onClose={onClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "28px",
            background: "linear-gradient(135deg, #FFF9F7 0%, #F0FFFB 100%)",
            boxShadow: "0 30px 80px rgba(0,0,0,0.25)"
          }
        }}
      >
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <DialogContent sx={{ p: { xs: 4, md: 5 }, position: "relative" }}>
                
                {/* Close Button */}
                <IconButton 
                  onClick={onClose}
                  sx={{ position: "absolute", top: 15, right: 15, color: "#636E72" }}
                >
                  <CloseIcon />
                </IconButton>

                {/* Title */}
                <Typography sx={{ fontFamily: "Outfit, sans-serif", fontSize: 32, fontWeight: 800, color: "#1A1A1A", mb: 1, textAlign: "center" }}>
                  Get Your Free Quote
                </Typography>
                <Typography sx={{ fontFamily: "Poppins, sans-serif", fontSize: 14, color: "#666", mb: 4, textAlign: "center" }}>
                  24 hours la namma team ungalai contact panuvom
                </Typography>

                {/* Form */}
                <Box component="form" onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label="Full Name *"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    sx={{ mb: 2.5, "& .MuiOutlinedInput-root": { borderRadius: "14px", fontFamily: "Poppins" } }}
                  />
                  
                  <TextField
                    fullWidth
                    label="Phone Number *"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    type="tel"
                    inputProps={{ maxLength: 10, pattern: "[0-9]{10}" }}
                    placeholder="9876543210"
                    sx={{ mb: 2.5, "& .MuiOutlinedInput-root": { borderRadius: "14px", fontFamily: "Poppins" } }}
                  />
                  
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    type="email"
                    sx={{ mb: 2.5, "& .MuiOutlinedInput-root": { borderRadius: "14px", fontFamily: "Poppins" } }}
                  />
                  
                  <TextField
                    fullWidth
                    select
                    label="Project Type"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    sx={{ mb: 2.5, "& .MuiOutlinedInput-root": { borderRadius: "14px", fontFamily: "Poppins" } }}
                  >
                    <MenuItem value="Residential">Residential Construction</MenuItem>
                    <MenuItem value="Commercial">Commercial Construction</MenuItem>
                    <MenuItem value="Industrial">Industrial Construction</MenuItem>
                    <MenuItem value="Interiors">Interior & Renovation</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                  </TextField>
                  
                  <TextField
                    fullWidth
                    label="Message - Optional"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    multiline
                    rows={3}
                    sx={{ mb: 4, "& .MuiOutlinedInput-root": { borderRadius: "14px", fontFamily: "Poppins" } }}
                  />

                  {/* Submit Button */}
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      type="submit"
                      fullWidth
                      endIcon={<SendIcon />}
                      sx={{
                        py: 2,
                        borderRadius: "16px",
                        background: "linear-gradient(135deg, #00B894 0%, #FFB18C 100%)",
                        color: "#FFF",
                        fontFamily: "Outfit, sans-serif",
                        fontWeight: 700,
                        fontSize: 17,
                        textTransform: "none",
                        boxShadow: "0 12px 30px rgba(0,184,148,0.35)",
                        "&:hover": {
                          boxShadow: "0 15px 40px rgba(0,184,148,0.45)"
                        }
                      }}
                    >
                      Get Quote on WhatsApp
                    </Button>
                  </motion.div>
                </Box>
              </DialogContent>
            </motion.div>
          )}
        </AnimatePresence>
      </Dialog>

      {/* Success Snackbar */}
      <Snackbar open={success} autoHideDuration={2000} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
        <Alert severity="success" sx={{ borderRadius: "12px", fontFamily: "Poppins" }}>
          Thank you! Opening WhatsApp...
        </Alert>
      </Snackbar>
    </>
  );
}

export default GetQuote;