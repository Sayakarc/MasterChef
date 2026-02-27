import {
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import { motion } from "framer-motion";

import RestaurantIcon from "@mui/icons-material/Restaurant";
import PublicIcon from "@mui/icons-material/Public";
import YouTubeIcon from "@mui/icons-material/YouTube";
import MenuBookIcon from "@mui/icons-material/MenuBook";
export const SearchedItem = ({ meal }: { meal: any }) => {
  // console.log(meal);

  if (!meal) return null;

  // 1. Extract and clean ingredients array
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (name && name.trim() !== "") {
      ingredients.push({ name, measure });
    }
  }

  // 2. Parse tags into an array
  const tags = meal.strTags
    ? meal.strTags.split(",").filter((t: string) => t !== "")
    : [];
  console.log("meal", meal);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.8,
            ease: "easeOut",
          },
        },
      }}
    >
      <Box sx={{ width: "100%", minHeight: "100vh", py: 2 }}>
        <Paper
          elevation={0}
          sx={{
            borderRadius: "32px",
            overflow: "hidden",
            border: "1px solid",
            // Use theme divider color instead of hardcoded hex
            borderColor: "divider",
            bgcolor: "background.paper",
            transition: "background-color 0.3s ease",
          }}
        >
          {/* HEADER SECTION */}
          <Box
            sx={{ display: "flex", flexDirection: { xs: "column", md: "row" } }}
          >
            <Box
              sx={{
                width: { xs: "100%", md: "450px" },
                height: "450px",
                flexShrink: 0,
              }}
            >
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Box>

            <Box
              sx={{
                p: { xs: 3, md: 6 },
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="overline"
                color="primary.main"
                sx={{ fontWeight: 800, letterSpacing: 2 }}
              >
                {meal.strCategory} • {meal.strArea}
              </Typography>

              <Typography
                variant="h2"
                sx={{
                  fontWeight: 900,
                  mb: 2,
                  fontSize: { xs: "2.5rem", md: "3.5rem" },
                  color: "text.primary",
                }}
              >
                {meal.strMeal}
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                sx={{ mb: 3, flexWrap: "wrap", gap: 1 }}
              >
                <Chip
                  icon={<RestaurantIcon />}
                  label={meal.strCategory}
                  color="primary"
                />
                <Chip
                  icon={<PublicIcon />}
                  label={meal.strArea}
                  variant="outlined"
                  sx={{ fontWeight: 600 }}
                />
                {tags.map((tag: string) => (
                  <Chip
                    key={tag}
                    label={tag}
                    size="small"
                    sx={{ fontWeight: 500 }}
                  />
                ))}
              </Stack>

              <Divider sx={{ my: 3 }} />

              <Stack direction="row" spacing={2}>
                {meal.strYoutube && (
                  <Button
                    variant="contained"
                    // Your theme defines primary as Indigo; secondary as Coral
                    color="secondary"
                    startIcon={<YouTubeIcon />}
                    href={meal.strYoutube}
                    target="_blank"
                    sx={{ borderRadius: "12px", px: 3, fontWeight: "bold" }}
                  >
                    Watch Video
                  </Button>
                )}
                {meal.strSource && (
                  <Button
                    variant="outlined"
                    startIcon={<MenuBookIcon />}
                    href={meal.strSource}
                    target="_blank"
                    sx={{
                      borderRadius: "12px",
                      px: 3,
                      borderColor: "primary.main",
                    }}
                  >
                    View Source
                  </Button>
                )}
              </Stack>
            </Box>
          </Box>

          {/* DETAILS SECTION */}
          <Box
            sx={{
              p: { xs: 3, md: 6 },
              // Use background.default for the contrast area
              bgcolor: "background.default",
              borderTop: "1px solid",
              borderColor: "divider",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", lg: "row" },
                gap: 6,
              }}
            >
              {/* Ingredients Column */}
              <Box sx={{ flex: 1 }}>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 800, mb: 3, color: "text.primary" }}
                >
                  Ingredients
                </Typography>
                <Paper
                  variant="outlined"
                  sx={{
                    borderRadius: "20px",
                    p: 3,
                    bgcolor: "background.paper", // Inner box stays Paper color
                    borderColor: "divider",
                  }}
                >
                  <Stack spacing={2}>
                    {ingredients.map((item, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          borderBottom: "1px solid",
                          borderColor: "divider",
                          pb: 1,
                        }}
                      >
                        <Typography
                          sx={{ color: "text.secondary", fontWeight: 500 }}
                        >
                          {item.name}
                        </Typography>
                        <Typography
                          sx={{ fontWeight: 700, color: "primary.main" }}
                        >
                          {item.measure}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Paper>
              </Box>

              {/* Instructions Column */}
              <Box sx={{ flex: 2 }}>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 800, mb: 3, color: "text.primary" }}
                >
                  Preparation Steps
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    lineHeight: 1.8,
                    color: "text.secondary",
                    whiteSpace: "pre-line",
                    fontSize: "1.1rem",
                  }}
                >
                  {meal.strInstructions}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Paper>
      </Box>
    </motion.div>
  );
};
