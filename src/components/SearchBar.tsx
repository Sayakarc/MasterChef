import { Autocomplete, Box, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { searchMealRequest, showSearchedRequest } from "../recipe/recipeSlice";
import { clearSearch } from "../filter/filterSlice";

const SearchBar = () => {
  const { searchLoading, searched } = useSelector(
    (state) => (state as any).recipe,
  );

  const [value, setValue] = useState<string>("");
  //   console.log(showSearch);
  const dispatch = useDispatch();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        maxWidth: "800px", // Prevents the search bar from being too wide
        mx: "auto", // Centers the entire block
        my: 1,
        gap: 4,
      }}
    >
      <Autocomplete
        fullWidth
        onInputChange={(event, newInputValue) => {
          setValue(newInputValue);
          if (newInputValue.trim().length >= 1) {
            dispatch(searchMealRequest(newInputValue));
          }
        }}
        onChange={(event, selectedValue: any) => {
          setValue(selectedValue);
          if (selectedValue) {
            dispatch(showSearchedRequest(selectedValue));
            dispatch(clearSearch());
          }
        }}
        // Proper loading state and mapping
        options={searched ? searched.map((option: any) => option.strMeal) : []}
        loading={searchLoading}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Search for a delicious meal..."
            variant="outlined"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "20px", // Stylish rounded corners
                bgcolor: "background.paper",
                boxShadow: (theme) =>
                  theme.palette.mode === "dark"
                    ? "0 4px 20px rgba(0,0,0,0.4)"
                    : "0 4px 20px rgba(0,0,0,0.05)",
              },
            }}
          />
        )}
      />
    </Box>
  );
};

export default SearchBar;
