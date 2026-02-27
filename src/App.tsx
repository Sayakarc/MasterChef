import {
  Box,
  Button,
  createTheme,
  CssBaseline,
  IconButton,
  ThemeProvider,
  Typography,
} from "@mui/material";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "./store";
import { getDesignTokens } from "./theme/theme";
import { useMemo } from "react";
import { toggleMode } from "./theme/themeSlice";
import { DarkMode, FilterAlt, LightMode } from "@mui/icons-material";
import SearchBar from "./components/SearchBar";
import SuggestedRecipe from "./components/SuggestedRecipe";
import { motion } from "framer-motion";
import { SearchedItem } from "./components/SearchedItem";
import FilterComponent from "./components/FilterComponent";
import MealList from "./components/MealList";

function App() {
  const mode = useSelector((state: RootState) => state.theme.mode);
  const dispatch = useDispatch();

  const theme = useMemo(() => createTheme(getDesignTokens(mode)), [mode]);
  const { showSearch } = useSelector((state) => (state as any).recipe);
  const { showFiltered } = useSelector((state) => (state as any).filter);

  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline>
          <Box sx={{ minHeight: "100vh", p: 4, bgcolor: "background.default" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                px: 3,
                py: 0,
                borderBottom: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
              }}
            >
              <Typography
                variant="h6"
                sx={{ fontWeight: 800, color: "primary.main" }}
              >
                RayCP
              </Typography>

              <SearchBar />

                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <IconButton
                    onClick={() => dispatch(toggleMode())}
                    sx={{
                      border: "1px solid",
                      borderColor: "divider",
                      borderRadius: "12px",
                      color:
                        mode === "light" ? "primary.main" : "secondary.main",
                    }}
                  >
                    {mode === "light" ? <DarkMode /> : <LightMode />}
                  </IconButton>
                </Box>
            </Box>

            <FilterComponent />
            {
              showFiltered ?
                <MealList meals={showFiltered} />
                :
                <></>
            }

            <Box sx={{ width: "100%" }}>
              {showSearch === null ? (
                <Typography
                  sx={{
                    color: "text.secondary",
                    fontStyle: "italic",
                    textAlign: "center",
                  }}
                >
                  Start typing to see the magic happen...
                </Typography>
              ) : (
                <SearchedItem meal={showSearch} />
              )}
            </Box>

            <SuggestedRecipe />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <Typography
                variant="h3"
                sx={{
                  my: 5,
                  fontWeight: 900,
                  textAlign: "center",
                  letterSpacing: -1,
                  // Gradient Text Effect
                  background: (theme) =>
                    theme.palette.mode === "light"
                      ? "linear-gradient(45deg, #3f51b5 30%, #ff7f50 90%)"
                      : "linear-gradient(45deg, #4db6ac 30%, #81c784 90%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  // Subtle "Floating" animation
                  animation: "float 3s ease-in-out infinite",
                  "@keyframes float": {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-10px)" },
                  },
                }}
              >
                Search your Recipe, <br />
                <Box
                  component="span"
                  sx={{
                    color: "secondary.main",
                    WebkitTextFillColor: "initial",
                  }}
                >
                  Just write down
                </Box>{" "}
                and see magic
              </Typography>
            </motion.div>
          </Box>
        </CssBaseline>
      </ThemeProvider>
    </>
  );
}

export default App;
