
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import RestaurantIcon from '@mui/icons-material/Restaurant';
import PublicIcon from '@mui/icons-material/Public';
import { loadSuggestionsRequest } from '../recipe/recipeSlice';
import { Box, Chip, CircularProgress, Divider, ImageListItem, ImageListItemBar, Paper, Skeleton, Stack, Typography } from '@mui/material';

const SuggestedRecipe = () => {
    const DEFAULT_IMAGE = "https://www.themealdb.com/images/ingredients/Lime.png"; 
    const dispatch = useDispatch();
    useEffect(()=> {
        dispatch(loadSuggestionsRequest());
    }, []);
    const defaultMeal = 
    {
        "idMeal": "52808",
        "strMeal": "Lamb Rogan josh",
        "strMealAlternate": null,
        "strCategory": "Lamb",
        "strArea": "Indian",
        "strInstructions": "\r\nPut the onions in a food processor and whizz until very finely chopped. Heat the oil in a large heavy-based pan, then fry the onion with the lid on, stirring every now and then, until it is really golden and soft. Add the garlic and ginger, then fry for 5 mins more.\r\nTip the curry paste, all the spices and the bay leaves into the pan, with the tomato purée. Stir well over the heat for about 30 secs, then add the meat and 300ml water. Stir to mix, turn down the heat, then add the yogurt.\r\nCover the pan, then gently simmer for 40-60 mins until the meat is tender and the sauce nice and thick. Serve scattered with coriander, with plain basmati or pilau rice.",
        "strMealThumb": "https://www.themealdb.com/images/media/meals/vvstvq1487342592.jpg",
        "strTags": "Curry,Spicy,Alcoholic",
        "strYoutube": "https://www.youtube.com/watch?v=NZVo32n7iS8",
        "strIngredient1": "Onion",
        "strIngredient2": "Sunflower Oil",
        "strIngredient3": "Garlic",
        "strIngredient4": "Ginger",
        "strIngredient5": "Madras Paste",
        "strIngredient6": "Paprika",
        "strIngredient7": "cinnamon stick",
        "strIngredient8": "Cardamom",
        "strIngredient9": "Cloves",
        "strIngredient10": "Bay Leaf",
        "strIngredient11": "Tomato Purée",
        "strIngredient12": "Lamb",
        "strIngredient13": "Greek yogurt",
        "strIngredient14": "Coriander",
        "strIngredient15": "",
        "strIngredient16": "",
        "strIngredient17": "",
        "strIngredient18": "",
        "strIngredient19": "",
        "strIngredient20": "",
        "strMeasure1": "2 quartered",
        "strMeasure2": "4 tbsp",
        "strMeasure3": "4 cloves",
        "strMeasure4": "Thumb sized peeled and very finely grated",
        "strMeasure5": "2 tbsp",
        "strMeasure6": "2 tsp",
        "strMeasure7": "1",
        "strMeasure8": "6 bashed to break shells",
        "strMeasure9": "4",
        "strMeasure10": "2",
        "strMeasure11": "1 tbsp",
        "strMeasure12": "1kg cubed",
        "strMeasure13": "150ml",
        "strMeasure14": "Garnish chopped ",
        "strMeasure15": "",
        "strMeasure16": "",
        "strMeasure17": "",
        "strMeasure18": "",
        "strMeasure19": "",
        "strMeasure20": "",
        "strSource": "http://www.bbcgoodfood.com/recipes/9643/onepan-rogan-josh",
        "strImageSource": null,
        "strCreativeCommonsConfirmed": null,
        "dateModified": null
    };
    const {suggested, loading} = useSelector((state)=>(state as any).recipe);
    // console.log(useSelector((state)=>(state as any).recipe));
    const meal = suggested?.[0] || defaultMeal;
    

    
    const ingredients = [];
for (let i = 1; i <= 20; i++) {
  const ingredient = (meal as any)?.[`strIngredient${i}`] || "";
  const measure = (meal as any)?.[`strMeasure${i}`] || "";
  
  if (ingredient && ingredient.trim() !== "") {
    ingredients.push({ name: ingredient, measure: measure });
  }
}


  return (
    <div >
      {
        loading?
        <Paper sx={{ display: 'flex', borderRadius: '24px', p: 0, overflow: 'hidden', mb: 3 }}>
    {/* Mimic the 300px Square Image */}
    <Skeleton variant="rectangular" width={300} height={300} animation="wave" />
    
    <Box sx={{ p: 4, flex: 1 }}>
      {/* Mimic the Overline */}
      <Skeleton variant="text" width="30%" height={20} />
      {/* Mimic the H3 Title */}
      <Skeleton variant="text" width="80%" height={60} sx={{ mb: 2 }} />
      {/* Mimic the Chips */}
      <Stack direction="row" spacing={1}>
        <Skeleton variant="rounded" width={80} height={32} />
        <Skeleton variant="rounded" width={80} height={32} />
      </Stack>
    </Box>
  </Paper>
        :
        <Paper elevation={0} sx={{ borderRadius: '24px', overflow: 'hidden', bgcolor: 'background.default' , border: '1px solid #eee'}}>
            {/* Header Image Section */}
            <Paper 
      elevation={0} 
      sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' }, // Stack on mobile, row on tablet+
        borderRadius: '24px', 
        overflow: 'hidden', 
        bgcolor: 'background.paper',
        border: '1px solid #eee',
        mb: 3
      }}
    >
      {/* 1. Fixed Square Image Section */}
      <Box 
        sx={{ 
          width: { xs: '100%', sm: '300px' }, // Fixed width on desktop
          height: '300px', // Matches width for 1:1 aspect ratio
          flexShrink: 0 
        }}
      >
        <img 
          src={meal?.strMealThumb ?? DEFAULT_IMAGE}
          alt={meal?.strMeal ?? "Recipe"} 
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover', // Prevents stretching
            display: 'block' 
          }} 
        />
      </Box>

      {/* 2. Content Section (Right Side) */}
      <Box sx={{ p: 4, display: 'flex', flexDirection: 'column', justifyContent: 'center', flexGrow: 1 }}>
        <Typography 
          variant="overline" 
          sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: 2 }}
        >
          Recipe of the Day
        </Typography>
        
        <Typography variant="h3" sx={{ fontWeight: 900, mb: 2, color: 'text.primary' }}>
          {meal?.strMeal ?? "Recipe"} 
        </Typography>

        <Box sx={{ display: 'flex', gap: 1.5, mb: 3 }}>
          <Chip 
            icon={<RestaurantIcon />} 
            label={meal?.strCategory || 'Category'} 
            sx={{ fontWeight: 'bold', borderRadius: '8px' }} 
            color="primary" 
          />
          <Chip 
            icon={<PublicIcon />} 
            label={meal?.strArea || 'Country'} 
            sx={{ fontWeight: 'bold', borderRadius: '8px' }} 
            variant="outlined" 
          />
        </Box>

        <Divider sx={{ my: 2 }} />

        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: '400px' }}>
          A delicious {meal?.strArea || "Country"} {meal?.strCategory || "Category"} dish. Follow the instructions below to prepare this meal.
        </Typography>
      </Box>
    </Paper>

            <Box sx={{ p: 3}} >
                

                <Divider sx={{ mb: 3 }}>
                <Typography variant="overline" sx={{ fontWeight: 'bold', color: 'text.secondary' }}>
                    Ingredients
                </Typography>
                </Divider>

                {/* Ingredients Grid/List */}
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, mb: 4 }}>
                {ingredients.map((item, index) => (
                    <Typography key={index} variant="body2">
                    • <b>{item.measure}</b> {item.name}
                    </Typography>
                ))}
                </Box>

                <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                Instructions
                </Typography>
                <Typography variant="body2" sx={{ lineHeight: 1.8, color: 'text.secondary', whiteSpace: 'pre-line' }}>
                {meal?.strInstructions}
                </Typography>
            </Box>
            </Paper>
      }
    </div>
  )
}

export default SuggestedRecipe