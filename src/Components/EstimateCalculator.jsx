import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  TextField,
  MenuItem,
  Button,
  InputAdornment,
  Stack,
} from "@mui/material";

import CalculateIcon from "@mui/icons-material/Calculate";
import SquareFootIcon from "@mui/icons-material/SquareFoot";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

const MotionPaper = motion(Paper);

const projectTypes = [
  { value: "Residential", label: "Residential Construction", rate: 2200 },
  { value: "Commercial", label: "Commercial Construction", rate: 2800 },
  { value: "Interior", label: "Interior Design", rate: 1800 },
  { value: "Renovation", label: "Renovation", rate: 1500 },
  { value: "Architecture", label: "Architecture", rate: 2500 },
  { value: "Project Management", label: "Project Management", rate: 3000 },
];

function EstimateCalculator() {
  const [projectType, setProjectType] = useState("");
  const [area, setArea] = useState("");
  const [cost, setCost] = useState("");
  const [total, setTotal] = useState(null);

  const handleProject = (e) => {
    const value = e.target.value;
    setProjectType(value);

    const selected = projectTypes.find(
      (item) => item.value === value
    );

    if (selected) {
      setCost(selected.rate);
    }
  };

  const calculateEstimate = () => {
    if (!area || !cost) return;
    setTotal(Number(area) * Number(cost));
  };

  const resetCalculator = () => {
    setProjectType("");
    setArea("");
    setCost("");
    setTotal(null);
  };

  const fieldStyle = {
    mt: 2,
    "& .MuiOutlinedInput-root": {
      color: "#fff",
      borderRadius: "15px",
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
    "& .MuiInputLabel-root": {
      color: "rgba(255,255,255,.7)",
    },
    "& .MuiSvgIcon-root": {
      color: "#FFC107",
    },
  };

  return (
    <Box
      sx={{
        position: "relative",
        py: { xs: 3, md: 5 },
        overflow: "hidden",
        backgroundImage: "url('/landscape1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: { md: "fixed" },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          bgcolor: "rgba(4,18,35,.82)",
        }}
      />

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 2,
        }}
      >
        <Grid
          container
          spacing={6}
          alignItems="center"
        >
{/* Left Content */}
          <Grid item xs={12} md={6}>
            <Typography
              sx={{
                color: "#FFC107",
                fontWeight: 700,
                letterSpacing: 3,
                mb: 2,
              }}
            >
              COST ESTIMATOR
            </Typography>

            <Typography
              variant="h3"
              sx={{
                color: "#fff",
                fontWeight: 800,
                fontSize: { xs: "2.2rem", md: "3.5rem" },
                lineHeight: 1.2,
                mb: 3,
              }}
            >
              Estimate Your
              <br />
              Project Cost
            </Typography>

            <Typography
              sx={{
                color: "rgba(255,255,255,.8)",
                fontSize: { xs: 16, md: 18 },
                lineHeight: 2,
              }}
            >
              Get an approximate construction cost instantly.
              Enter your project details and receive a quick
              estimate before contacting our experts.
            </Typography>
          </Grid>

          {/* Calculator */}
          <Grid item xs={12} md={6}>
            <MotionPaper
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: .7 }}
              sx={{
                p: { xs: 3, md: 5 },
                borderRadius: "28px",
                backdropFilter: "blur(20px)",
                bgcolor: "rgba(255,255,255,.08)",
                border: "1px solid rgba(255,255,255,.15)",
              }}
            >
              <Typography
                variant="h5"
                fontWeight={700}
                color="#fff"
                mb={3}
              >
                Quick Cost Calculator
              </Typography>

              <TextField
                select
                fullWidth
                label="Project Type"
                value={projectType}
                onChange={handleProject}
                sx={fieldStyle}
              >
                {projectTypes.map((item) => (
                  <MenuItem
                    key={item.value}
                    value={item.value}
                  >
                    {item.label}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                fullWidth
                type="number"
                label="Area (sq.ft)"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                sx={fieldStyle}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SquareFootIcon />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                type="number"
                label="Cost Per Sq.ft"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
                sx={fieldStyle}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CurrencyRupeeIcon />
                    </InputAdornment>
                  ),
                }}
              />

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                mt={4}
              >
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<CalculateIcon />}
                  onClick={calculateEstimate}
                  sx={{
                    py: 1.5,
                    borderRadius: "40px",
                    bgcolor: "#FFC107",
                    color: "#111",
                    fontWeight: 700,
                    "&:hover": {
                      bgcolor: "#FFD54F",
                    },
                  }}
                >
                  Calculate
                </Button>

                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<RestartAltIcon />}
                  onClick={resetCalculator}
                  sx={{
                    py: 1.5,
                    borderRadius: "40px",
                    color: "#fff",
                    borderColor: "#FFC107",
                    "&:hover": {
                      borderColor: "#FFC107",
                      bgcolor: "rgba(255,193,7,.1)",
                    },
                  }}
                >
                  Reset
                </Button>
              </Stack>

              {total && (
                <MotionPaper
                  initial={{ opacity: 0, scale: .8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  sx={{
                    mt: 4,
                    p: 3,
                    borderRadius: "20px",
                    textAlign: "center",
                    bgcolor: "rgba(255,193,7,.12)",
                    border: "1px solid rgba(255,193,7,.4)",
                  }}
                >
                  <Typography
                    color="#fff"
                    fontWeight={600}
                  >
                    Estimated Cost
                  </Typography>

                  <Typography
                    sx={{
                      mt: 1,
                      color: "#FFC107",
                      fontWeight: 800,
                      fontSize: {
                        xs: "2rem",
                        md: "2.5rem",
                      },
                    }}
                  >
                    ₹ {Number(total).toLocaleString("en-IN")}
                  </Typography>
                </MotionPaper>
              )}
            </MotionPaper>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}

export default EstimateCalculator;