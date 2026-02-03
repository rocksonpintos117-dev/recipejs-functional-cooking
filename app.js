/***********************
 * RECIPE DATA (Part 1)
 ***********************/
const recipes = [
  {
    id: 1,
    title: "Classic Spaghetti Carbonara",
    time: 25,
    difficulty: "easy",
    category: "pasta"
  },
  {
    id: 2,
    title: "Chicken Tikka Masala",
    time: 45,
    difficulty: "medium",
    category: "curry"
  },
  {
    id: 3,
    title: "Vegetable Stir Fry",
    time: 20,
    difficulty: "easy",
    category: "asian"
  },
  {
    id: 4,
    title: "Beef Wellington",
    time: 90,
    difficulty: "hard",
    category: "main"
  },
  {
    id: 5,
    title: "Caesar Salad",
    time: 15,
    difficulty: "easy",
    category: "salad"
  },
  {
    id: 6,
    title: "Lamb Rogan Josh",
    time: 60,
    difficulty: "hard",
    category: "curry"
  },
  {
    id: 7,
    title: "Paneer Butter Masala",
    time: 40,
    difficulty: "medium",
    category: "curry"
  },
  {
    id: 8,
    title: "Mushroom Risotto",
    time: 50,
    difficulty: "medium",
    category: "rice"
  }
];

/***********************
 * STATE
 ***********************/
let currentFilter = "all";
let currentSort = "none";

/***********************
 * DOM REFERENCES
 ***********************/
const recipeContainer = document.getElementById("recipe-container");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");

/***********************
 * PURE FILTER FUNCTIONS
 ***********************/
const filterByDifficulty = (recipes, level) =>
  recipes.filter(recipe => recipe.difficulty === level);

const filterQuickRecipes = (recipes) =>
  recipes.filter(recipe => recipe.time < 30);

const applyFilter = (recipes, filterType) => {
  switch (filterType) {
    case "easy":
    case "medium":
    case "hard":
      return filterByDifficulty(recipes, filterType);
    case "quick":
      return filterQuickRecipes(recipes);
    default:
      return recipes;
  }
};

/***********************
 * PURE SORT FUNCTIONS
 ***********************/
const sortByName = (recipes) =>
  [...recipes].sort((a, b) => a.title.localeCompare(b.title));

const sortByTime = (recipes) =>
  [...recipes].sort((a, b) => a.time - b.time);

const applySort = (recipes, sortType) => {
  switch (sortType) {
    case "name":
      return sortByName(recipes);
    case "time":
      return sortByTime(recipes);
    default:
      return recipes;
  }
};

/***********************
 * RENDER FUNCTION
 ***********************/
const renderRecipes = (recipes) => {
  recipeContainer.innerHTML = "";

  recipes.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";

    card.innerHTML = `
      <h3>${recipe.title}</h3>
      <p><strong>Time:</strong> ${recipe.time} mins</p>
      <p><strong>Difficulty:</strong> ${recipe.difficulty}</p>
    `;

    recipeContainer.appendChild(card);
  });
};

/***********************
 * MAIN UPDATE FUNCTION
 ***********************/
const updateDisplay = () => {
  let recipesToDisplay = recipes;

  recipesToDisplay = applyFilter(recipesToDisplay, currentFilter);
  recipesToDisplay = applySort(recipesToDisplay, currentSort);

  console.log(
    `Displaying ${recipesToDisplay.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`
  );

  renderRecipes(recipesToDisplay);
};

/***********************
 * ACTIVE BUTTON STATE
 ***********************/
const updateActiveButtons = () => {
  filterButtons.forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.dataset.filter === currentFilter
    );
  });

  sortButtons.forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.dataset.sort === currentSort
    );
  });
};

/***********************
 * EVENT LISTENERS
 ***********************/
filterButtons.forEach(button => {
  button.addEventListener("click", (event) => {
    currentFilter = event.target.dataset.filter;
    updateActiveButtons();
    updateDisplay();
  });
});

sortButtons.forEach(button => {
  button.addEventListener("click", (event) => {
    currentSort = event.target.dataset.sort;
    updateActiveButtons();
    updateDisplay();
  });
});

/***********************
 * INITIALIZATION
 ***********************/
updateActiveButtons();
updateDisplay();
