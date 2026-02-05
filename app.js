// ------------------ RecipeJS App (IIFE) ------------------
const RecipeApp = (() => {
    console.log("RecipeApp initializing...");

    // ------------------ Recipe Data ------------------
    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            time: 25,
            difficulty: "easy",
            description: "A creamy Italian pasta dish.",
            category: "pasta",
            ingredients: [
                "Spaghetti",
                "Eggs",
                "Parmesan",
                "Pancetta",
                "Black pepper"
            ],
            steps: [
                "Boil pasta",
                "Cook pancetta",
                {
                    text: "Prepare sauce",
                    substeps: [
                        "Beat eggs with parmesan",
                        "Mix with pancetta"
                    ]
                },
                "Combine pasta with sauce",
                "Serve hot"
            ]
        },
        {
            id: 2,
            title: "Chicken Tikka Masala",
            time: 45,
            difficulty: "medium",
            description: "Tender chicken in spiced sauce.",
            category: "curry",
            ingredients: [
                "Chicken",
                "Yogurt",
                "Garam masala",
                "Tomato puree",
                "Cream"
            ],
            steps: [
                "Marinate chicken",
                "Cook chicken in oven",
                {
                    text: "Prepare sauce",
                    substeps: [
                        "Sauté onions and garlic",
                        "Add tomato puree",
                        "Add cream and spices"
                    ]
                },
                "Combine chicken with sauce",
                "Garnish and serve"
            ]
        },
        {
            id: 3,
            title: "Homemade Croissants",
            time: 180,
            difficulty: "hard",
            description: "Buttery French pastries.",
            category: "baking",
            ingredients: [
                "Flour",
                "Butter",
                "Yeast",
                "Milk",
                "Sugar",
                "Salt"
            ],
            steps: [
                "Prepare dough",
                "Layer with butter",
                {
                    text: "Fold dough multiple times",
                    substeps: [
                        "First fold",
                        "Second fold",
                        "Third fold"
                    ]
                },
                "Shape croissants",
                "Bake until golden"
            ]
        },
        {
            id: 4,
            title: "Greek Salad",
            time: 15,
            difficulty: "easy",
            description: "Fresh vegetables and feta.",
            category: "salad",
            ingredients: [
                "Tomatoes",
                "Cucumber",
                "Feta cheese",
                "Olives",
                "Olive oil"
            ],
            steps: [
                "Chop vegetables",
                "Mix vegetables in a bowl",
                "Add feta and olives",
                "Drizzle olive oil",
                "Serve fresh"
            ]
        },
        {
            id: 5,
            title: "Beef Wellington",
            time: 120,
            difficulty: "hard",
            description: "Beef wrapped in pastry.",
            category: "meat",
            ingredients: [
                "Beef fillet",
                "Mushrooms",
                "Puff pastry",
                "Eggs",
                "Mustard"
            ],
            steps: [
                "Sear beef fillet",
                "Prepare mushroom duxelles",
                "Wrap beef with pastry",
                "Bake in oven",
                "Rest and serve"
            ]
        },
        {
            id: 6,
            title: "Vegetable Stir Fry",
            time: 20,
            difficulty: "easy",
            description: "Quick mixed vegetables.",
            category: "vegetarian",
            ingredients: [
                "Broccoli",
                "Carrots",
                "Bell peppers",
                "Soy sauce",
                "Garlic"
            ],
            steps: [
                "Chop vegetables",
                "Heat pan with oil",
                "Stir fry vegetables",
                "Add soy sauce and seasoning",
                "Serve hot"
            ]
        },
        {
            id: 7,
            title: "Pad Thai",
            time: 30,
            difficulty: "medium",
            description: "Thai noodles with sauce.",
            category: "noodles",
            ingredients: [
                "Rice noodles",
                "Tofu",
                "Eggs",
                "Tamarind paste",
                "Peanuts"
            ],
            steps: [
                "Soak noodles",
                "Cook tofu and eggs",
                {
                    text: "Prepare sauce",
                    substeps: [
                        "Mix tamarind paste",
                        "Add fish sauce",
                        "Add sugar"
                    ]
                },
                "Combine noodles with sauce",
                "Garnish with peanuts and lime"
            ]
        },
        {
            id: 8,
            title: "Margherita Pizza",
            time: 60,
            difficulty: "medium",
            description: "Classic pizza.",
            category: "pizza",
            ingredients: [
                "Pizza dough",
                "Tomato sauce",
                "Mozzarella",
                "Basil",
                "Olive oil"
            ],
            steps: [
                "Prepare dough",
                "Spread tomato sauce",
                "Add mozzarella and basil",
                "Bake in oven",
                "Drizzle olive oil and serve"
            ]
        }
    ];

    // ------------------ DOM Elements ------------------
    const recipeContainer = document.querySelector("#recipe-container");
    const filterButtons = document.querySelectorAll(".filters button");
    const sortButtons = document.querySelectorAll(".sorts button");

    // ------------------ App State ------------------
    let currentFilter = "all";
    let currentSort = "none";

    // ------------------ Recursive Steps Renderer ------------------
    const renderSteps = (steps, level = 0) => {
        const listClass = level === 0 ? "steps-list" : "substeps-list";
        let html = `<ol class="${listClass}">`;

        steps.forEach(step => {
            if (typeof step === "string") {
                html += `<li>${step}</li>`;
            } else {
                html += `<li>${step.text}`;
                if (step.substeps?.length) {
                    html += renderSteps(step.substeps, level + 1);
                }
                html += `</li>`;
            }
        });

        return html + `</ol>`;
    };

    // ------------------ Card Template ------------------
    const createRecipeCard = recipe => `
        <div class="recipe-card" data-id="${recipe.id}">
            <h3>${recipe.title}</h3>
            <p>${recipe.time} min | ${recipe.difficulty}</p>
            <p>${recipe.description}</p>

            <div class="card-actions">
                <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="steps">
                    Show Steps
                </button>
                <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="ingredients">
                    Show Ingredients
                </button>
            </div>

            <div class="steps-container" data-recipe-id="${recipe.id}">
                ${renderSteps(recipe.steps)}
            </div>

            <div class="ingredients-container" data-recipe-id="${recipe.id}">
                <ul>
                    ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
                </ul>
            </div>
        </div>
    `;

    // ------------------ Filter & Sort ------------------
    const filterRecipes = (list, filter) => {
        if (filter === "all") return list;
        if (filter === "quick") return list.filter(r => r.time <= 30);
        return list.filter(r => r.difficulty === filter);
    };

    const sortRecipes = (list, sort) => {
        if (sort === "name") {
            return [...list].sort((a, b) => a.title.localeCompare(b.title));
        }
        if (sort === "time") {
            return [...list].sort((a, b) => a.time - b.time);
        }
        return list;
    };

    // ------------------ Render ------------------
    const updateDisplay = () => {
        const filtered = filterRecipes(recipes, currentFilter);
        const sorted = sortRecipes(filtered, currentSort);
        recipeContainer.innerHTML = sorted.map(createRecipeCard).join("");
    };

    // ------------------ Event Delegation ------------------
    recipeContainer.addEventListener("click", e => {
        if (!e.target.classList.contains("toggle-btn")) return;

        const { recipeId, toggle } = e.target.dataset;
        const containerClass =
            toggle === "steps" ? "steps-container" : "ingredients-container";

        const container = document.querySelector(
            `.${containerClass}[data-recipe-id="${recipeId}"]`
        );

        if (!container) return;

        container.classList.toggle("visible");
        const isVisible = container.classList.contains("visible");

        e.target.textContent =
            (isVisible ? "Hide " : "Show ") +
            (toggle === "steps" ? "Steps" : "Ingredients");
    });

    // ------------------ Filter Buttons ------------------
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.dataset.filter;
            updateDisplay();
        });
    });

    // ------------------ Sort Buttons ------------------
    sortButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            sortButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentSort = btn.dataset.sort;
            updateDisplay();
        });
    });

    // ------------------ Init ------------------
    const init = () => {
        console.log("RecipeApp ready!");
        updateDisplay();
    };

    return {
        init,
        updateDisplay
    };
})();

// ------------------ Start App ------------------
RecipeApp.init();
(() => {
  /* =========================
     STATE
  ========================= */
  let searchQuery = '';
  let activeFilter = 'all';
  let activeSort = 'none';

  let favorites =
    JSON.parse(localStorage.getItem('recipeFavorites')) || [];

  let debounceTimer = null; // prevents search on every keystroke

  /* =========================
     DOM REFERENCES
  ========================= */
  const recipeContainer = document.querySelector('#recipe-container');
  const searchInput = document.querySelector('#search-input');
  const clearSearchBtn = document.querySelector('#clear-search');
  const recipeCounter = document.querySelector('#recipe-counter');

  const filterButtons = document.querySelectorAll('[data-filter]');
  const sortButtons = document.querySelectorAll('[data-sort]');

  /* =========================
     UI HELPERS
  ========================= */
  const updateRecipeCounter = (shown, total) => {
    recipeCounter.textContent = `Showing ${shown} of ${total} recipes`;
  };

  const renderRecipes = (recipes) => {
    recipeContainer.innerHTML = recipes
      .map(createRecipeCard)
      .join('');
  };

  /* =========================
     RECIPE CARD
  ========================= */
  const createRecipeCard = (recipe) => {
    const isFavorite = favorites.includes(recipe.id);

    return `
      <article class="recipe-card">
        <button 
          class="favorite-btn ${isFavorite ? 'active' : ''}" 
          data-recipe-id="${recipe.id}">
          ♥
        </button>

        <h3>${recipe.title}</h3>
        <p>${recipe.description}</p>

        <button class="toggle-btn" data-id="${recipe.id}">
          Toggle Ingredients
        </button>

        <ul class="ingredients hidden">
          ${recipe.ingredients.map(i => `<li>${i}</li>`).join('')}
        </ul>
      </article>
    `;
  };

  /* =========================
     FILTERS
  ========================= */
  const applySearchFilter = (recipes, query) => {
    if (!query) return recipes;

    const lowerQuery = query.toLowerCase().trim();

    return recipes.filter(recipe => {
      const titleMatch =
        recipe.title.toLowerCase().includes(lowerQuery);

      const ingredientMatch = recipe.ingredients.some(ingredient =>
        ingredient.toLowerCase().includes(lowerQuery)
      );

      const descriptionMatch =
        recipe.description.toLowerCase().includes(lowerQuery);

      return titleMatch || ingredientMatch || descriptionMatch;
    });
  };

  const applyFavoritesFilter = (recipes) =>
    recipes.filter(recipe => favorites.includes(recipe.id));

  const applyFilter = (recipes, filterType) => {
    switch (filterType) {
      case 'favorites':
        return applyFavoritesFilter(recipes);
      case 'easy':
        return recipes.filter(r => r.difficulty === 'Easy');
      case 'medium':
        return recipes.filter(r => r.difficulty === 'Medium');
      case 'hard':
        return recipes.filter(r => r.difficulty === 'Hard');
      default:
        return recipes;
    }
  };

  /* =========================
     SORTING
  ========================= */
  const applySort = (recipes, sortType) => {
    switch (sortType) {
      case 'az':
        return [...recipes].sort((a, b) =>
          a.title.localeCompare(b.title)
        );
      case 'za':
        return [...recipes].sort((a, b) =>
          b.title.localeCompare(a.title)
        );
      default:
        return recipes;
    }
  };

  /* =========================
     FAVORITES (localStorage)
  ========================= */
  const saveFavorites = () => {
    localStorage.setItem(
      'recipeFavorites',
      JSON.stringify(favorites)
    );
  };

  const toggleFavorite = (recipeId) => {
    if (favorites.includes(recipeId)) {
      favorites = favorites.filter(id => id !== recipeId);
    } else {
      favorites.push(recipeId);
    }

    saveFavorites();
    updateDisplay();
  };

  /* =========================
     DISPLAY PIPELINE
     (Search → Filter → Sort)
  ========================= */
  const updateDisplay = () => {
    let result = [...recipesData];

    result = applySearchFilter(result, searchQuery);
    result = applyFilter(result, activeFilter);
    result = applySort(result, activeSort);

    updateRecipeCounter(result.length, recipesData.length);
    renderRecipes(result);
  };

  /* =========================
     EVENT HANDLERS
  ========================= */
  const handleSearch = (e) => {
    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
      searchQuery = e.target.value;
      clearSearchBtn.style.display =
        searchQuery ? 'inline' : 'none';
      updateDisplay();
    }, 300);
  };

  const clearSearch = () => {
    searchInput.value = '';
    searchQuery = '';
    clearSearchBtn.style.display = 'none';
    updateDisplay();
  };

  /* =========================
     EVENT LISTENERS
  ========================= */
  const setupEventListeners = () => {
    searchInput.addEventListener('input', handleSearch);
    clearSearchBtn.addEventListener('click', clearSearch);

    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        updateDisplay();
      });
    });

    sortButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        activeSort = btn.dataset.sort;
        updateDisplay();
      });
    });

    // Event delegation
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('favorite-btn')) {
        const id = Number(e.target.dataset.recipeId);
        toggleFavorite(id);
      }
    });
  };

  /* =========================
     INIT
  ========================= */
  const init = () => {
    console.log('RecipeJS Part 4 Initialized');
    setupEventListeners();
    updateDisplay();
  };

  init();
})();
