console.log("script started")
// Step 1: Create a list of recipes
 let recipes = [
    {
        name: "Spaghetti and Meatballs",
        category: "dinner",
        ingredients: ["pasta", "ground beef", "tomato sauce", "onion"],
        instructions: "Cook pasta. Make meatballs. Mix with sauce."
    },
    {
        name: "Chicken Tacos",
        category: "dinner",
        ingredients: ["chicken", "tortillas", "cheese", "lettuce"],
        instructions: "Cook chicken. Warm tortillas. Add toppings."
    },
    {
        name: "Vegetable Stir Fry",
        category: "dinner",
        ingredients: ["broccoli", "carrots", "soy sauce", "rice"],
        instructions: "Cook rice. Stir fry vegetables. Serve over rice."
    },
    {
        name: "Grilled Cheese Sandwich",
        category: "lunch",
        ingredients: ["bread", "cheese", "butter"],
        instructions: "Butter bread. Add cheese. Grill until golden brown."
    },
    {
        name: "Pancakes",
        category: "breakfast",
        ingredients: ["flour", "eggs", "milk", "butter", "syrup"],
        instructions: "Mix batter. Pour on griddle. Flip when bubbly. Serve with syrup."
    },
    {
        name: "Caesar Salad",
        category: "lunch",
        ingredients: ["lettuce", "croutons", "parmesan cheese", "caesar dressing"],
        instructions: "Chop lettuce. Add croutons and cheese. Toss with dressing."
    },
    {
        name: "Beef Burrito",
        category: "dinner",
        ingredients: ["ground beef", "tortilla", "beans", "rice", "cheese"],
        instructions: "Cook beef. Warm tortilla. Add fillings and wrap."
    },
    {
        name: "Scrambled Eggs",
        category: "breakfast",
        ingredients: ["eggs", "butter", "salt", "pepper"],
        instructions: "Beat eggs. Melt butter in pan. Cook eggs while stirring."
    },
    {
        name: "Chicken Soup",
        category: "lunch",
        ingredients: ["chicken", "carrots", "celery", "noodles", "broth"],
        instructions: "Boil chicken. Add vegetables and noodles. Simmer until done."
    },
    {
        name: "Pizza",
        category: "dinner",
        ingredients: ["pizza dough", "tomato sauce", "mozzarella cheese", "pepperoni"],
        instructions: "Spread sauce on dough. Add cheese and toppings. Bake until crispy."
    },
    {
        name: "Peanut Butter Sandwich",
        category: "breakfast",
        ingredients: ["bread", "peanut butter", "jelly"],
        instructions: "Spread peanut butter on one slice. Add jelly. Put slices together."
    },
    {
        name: "Veggie Burger",
        category: "lunch",
        ingredients: ["veggie patty", "bun", "lettuce", "tomato", "ketchup"],
        instructions: "Cook patty. Toast bun. Add toppings and condiments."
    }
];


// Step 2: Get the button and result area
let randomButton = document.getElementById("random-button");
let randomResult = document.getElementById("random-result");

// Step 3: Add event listener to button
randomButton.addEventListener("click", getRandomMeal);

function getRandomMeal() {
    let randomIndex = Math.floor(Math.random() * recipes.length);
    let selectedRecipe = recipes[randomIndex];
    randomResult.innerText = selectedRecipe.name;
      randomResult.innerText = selectedRecipe.name + " - Ingredients: " + selectedRecipe.ingredients.join(", ");
}

// Add these to your existing code
let searchInput = document.getElementById("search-input");
let searchButton = document.getElementById("search-button");
let searchResults = document.getElementById("search-results");

// Add event listener for search button
searchButton.addEventListener("click", searchRecipes);

function searchRecipes() {
    let searchTerm = searchInput.value;
    let matchingRecipes = [];
    
    // Loop through each recipe
    for (let i = 0; i < recipes.length; i++) {
        let recipe = recipes[i];
        
        // Check if recipe name includes the search term
        if (recipe.name.includes(searchTerm)) {
            // Add this recipe to our matches
            matchingRecipes.push(recipe);
        }
    }
    
    // Display the results
    if (matchingRecipes.length > 0) {
        searchResults.innerText = "Found: " + matchingRecipes[0].name + "\n" + matchingRecipes[0].ingredients;
    } else {
        searchResults.innerText = "No recipes found";
    }
}

function showRecipeDetails(recipe) {
    let recipeDisplay = document.getElementById("recipe-display");
    
    let detailsText = "Recipe: " + recipe.name + "\n\n";
    detailsText = detailsText + "Category: " + recipe.category + "\n\n";
    detailsText = detailsText + "Ingredients: " + recipe.ingredients.join(", ") + "\n\n";
    detailsText = detailsText + "Instructions: " + recipe.instructions;
    
    recipeDisplay.innerText = detailsText;
}


// Get filter buttons and results area
let allButton = document.getElementById("all-button");
let breakfastButton = document.getElementById("breakfast-button");
let lunchButton = document.getElementById("lunch-button");
let dinnerButton = document.getElementById("dinner-button");
let filterResults = document.getElementById("filter-results");

// Add event listeners
allButton.addEventListener("click", function() {
    filterByCategory("all");
});

breakfastButton.addEventListener("click", function() {
    filterByCategory("breakfast");
});

lunchButton.addEventListener("click", function() {
    filterByCategory("lunch");
});

dinnerButton.addEventListener("click", function() {
    filterByCategory("dinner");
});


function filterByCategory(category) {
    filterResults.innerText = "";
    
    for (let i = 0; i < recipes.length; i++) {
        let recipe = recipes[i];
        
        if (category === "all" || recipe.category === category) {
            // Create a container for each recipe
            let recipeContainer = document.createElement("div");
            
            // Create recipe name
            let recipeName = document.createElement("div");
            recipeName.innerText = recipe.name;
            recipeName.style.fontWeight = "bold";
            recipeName.style.fontSize = "18px";
            recipeName.style.marginBottom = "8px";
            
            // Create ingredients list
            let ingredientsText = document.createElement("div");
            ingredientsText.innerText = "Ingredients: " + recipe.ingredients.join(", ");
            ingredientsText.style.fontSize = "14px";
            ingredientsText.style.color = "#666";
            ingredientsText.style.marginBottom = "10px";
            
            // Add everything to container
            recipeContainer.appendChild(recipeName);
            recipeContainer.appendChild(ingredientsText);
            
            // Style the container
            recipeContainer.style.padding = "20px";
            recipeContainer.style.marginBottom = "15px";
            recipeContainer.style.backgroundColor = "white";
            recipeContainer.style.borderRadius = "12px";
            recipeContainer.style.border = "2px solid #667eea";
            
            filterResults.appendChild(recipeContainer);
        }
    }
}
