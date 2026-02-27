import  { useEffect, useState } from "react";
import {
  Box,
  Stack,
  Button,
  Menu,
  MenuItem,
  Divider as MuiDivider,
  Checkbox,
  Typography, 
} from "@mui/material";
import { motion } from "framer-motion";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useDispatch, useSelector } from "react-redux";
import { fetchFilterRequest, filterRequest } from "../filter/filterSlice";
import { Autocomplete, TextField } from "@mui/material";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import FilterListIcon from "@mui/icons-material/FilterList";
import CheckBoxIcon from "@mui/icons-material/CheckBox";

// const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
// const checkedIcon = <CheckBoxIcon fontSize="small" />;
const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

const FilterComponent = () => {
  const dispatch = useDispatch();

  
  const [activeType, setActiveType] = useState<
    "a" | "c" | "i" | null
  >(null);
  const [selectedValue, setSelectedValue] = useState<any>(null);

  const [anchorEl, setAnchorEl] = useState<{
    [key: string]: HTMLElement | null;
  }>({
    area: null,
    category: null,
  });

  useEffect(() => {
    dispatch(filterRequest());
  }, [dispatch]);
  const {
    filterOptionArea,
    filterOptionIngredients,
    filterOptionCategory,
    showFiltered,
  } = useSelector((state: any) => state.filter);
  console.log(showFiltered);
  
  

  // 2. Logic to clear others when one is picked
  const handleTypeChange = (
    type: "a" | "c" | "i",
    value: any,
  ) => {
    setActiveType(type);
    setSelectedValue(value);
    setAnchorEl({ area: null, category: null });
  };
  
  const formatString = (selectedValue: any) => {
    if (selectedValue && Array.isArray(selectedValue)) {
      // 1. Create a NEW array with the transformed strings
      const transformedArray = selectedValue.map((v) => {
        if (!v) return "";
      
        return String(v.strIngredient).toLowerCase().replace(/ /g, "_");
      });
    
      const finalString = transformedArray.join(",");
    
      console.log(finalString);
      return finalString;
    } else {
      return selectedValue.toLowerCase();
    }
  }
  const handleApply = () => {
    if (
      !selectedValue ||
      (Array.isArray(selectedValue) && selectedValue.length === 0)
    ) {
      console.log("Select Something");
      
      return;
    }

    console.log("Applying Filter Type:", activeType);
    console.log("Values:", selectedValue);
    

    const payloadString = formatString(selectedValue)
    const payload = {
      activeType,
      selectedValue: payloadString,
    }
    dispatch(fetchFilterRequest(payload as any));
    console.log(payload);
    
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 4,
          py: 2,
          borderBottom: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
          borderRadius: "8px",
        }}
      >
        <Stack
          direction="row"
          spacing={3}
          alignItems="center"
          sx={{ flexGrow: 1 }}
        >
          <Stack direction="row" spacing={1} color="primary.main">
            <FilterListIcon />
            <Typography variant="subtitle2" fontWeight={700}>
              FILTERS
            </Typography>
          </Stack>

          {/* AREA SELECT */}
          <Button
            variant={activeType === "a" ? "contained" : "outlined"}
            onClick={(e) => setAnchorEl({ ...anchorEl, area: e.currentTarget })}
            endIcon={<KeyboardArrowDownIcon />}
          >
            {activeType === "a" ? `Area: ${selectedValue}` : "Area"}
          </Button>

          {/* CATEGORY SELECT */}
          <Button
            variant={activeType === "c" ? "contained" : "outlined"}
            onClick={(e) =>
              setAnchorEl({ ...anchorEl, category: e.currentTarget })
            }
            endIcon={<KeyboardArrowDownIcon />}
          >
            {activeType === "c"
              ? `Cuisine: ${selectedValue}`
              : "Cuisine"}
          </Button>

          {/* MULTI-INGREDIENT AUTOCOMPLETE */}
          <Autocomplete
            multiple
            size="small"
            limitTags={2}
            disableCloseOnSelect
            sx={{ minWidth: 300 }}
            options={filterOptionIngredients || []}
            // If activeType isn't ingredient, show empty array to "uncheck" everything
            value={activeType === "i" ? selectedValue || [] : []}
            getOptionLabel={(option: any) => option.strIngredient || ""}
            onChange={(_, newValue) => handleTypeChange("i", newValue)}
            renderOption={(props, option, { selected }) => (
              <li {...props}>
                <Checkbox
                  icon={icon}
                  checkedIcon={checkedIcon}
                  checked={selected}
                />
                {option.strIngredient}
              </li>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Search Ingredients"
                placeholder="Add more..."
              />
            )}
          />

          <MuiDivider orientation="vertical" flexItem />

          <Button
            variant="contained"
            color="secondary"
            onClick={handleApply}
            disabled={!activeType}
            sx={{ fontWeight: "bold" }}
          >
            Apply Filters
          </Button>
        </Stack>

        {/* MENUS */}
        <Menu
          anchorEl={anchorEl.area}
          open={Boolean(anchorEl.area)}
          onClose={() => setAnchorEl({ ...anchorEl, area: null })}
        >
          {filterOptionArea?.map((item: any) => (
            <MenuItem
              key={item.strArea}
              onClick={() => handleTypeChange("a", item.strArea)}
            >
              {item.strArea}
            </MenuItem>
          ))}
        </Menu>

        <Menu
          anchorEl={anchorEl.category}
          open={Boolean(anchorEl.category)}
          onClose={() => setAnchorEl({ ...anchorEl, category: null })}
        >
          {filterOptionCategory?.map((item: any) => (
            <MenuItem
              key={item.strCategory}
              onClick={() => handleTypeChange("c", item.strCategory)}
            >
              {item.strCategory}
            </MenuItem>
          ))}
        </Menu>
      </Box>
    </motion.div>
  );
};


export default FilterComponent;