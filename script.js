const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const recipeResults = document.getElementById('recipeResults');

// Modal Elements
const modal = document.getElementById('recipeModal');
const closeModal = document.querySelector('.close');
const modalTitle = document.getElementById('modalTitle');
const modalImage = document.getElementById('modalImage');
const modalIngredients = document.getElementById('modalIngredients');
const modalInstructions = document.getElementById('modalInstructions');
const modalVideo = document.getElementById('modalVideo');
const saveFavoriteBtn = document.getElementById('saveFavorite');

let currentRecipe = null;

searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if(query === "") {
        alert("Please enter a recipe or ingredient!");
        return;
    }
    fetchRecipes(query);
});

// Fetch Recipes
function fetchRecipes(query) {
    recipeResults.innerHTML = "Loading...";
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
    .then(res => res.json())
    .then(data => displayRecipes(data.meals))
    .catch(err => recipeResults.innerHTML = "Error fetching recipes.");
}

// Display Recipe Cards
function displayRecipes(meals) {
    recipeResults.innerHTML = "";
    if(!meals) {
        recipeResults.innerHTML = "<p>No recipes found!</p>";
        return;
    }
    meals.forEach(meal => {
        const card = document.createElement('div');
        card.className = "recipe-card";
        card.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <h3>${meal.strMeal}</h3>
            <button>View Recipe</button>
        `;
        card.querySelector('button').addEventListener('click', () => showRecipeDetails(meal));
        recipeResults.appendChild(card);
    });
}

// Show Modal
function showRecipeDetails(meal) {
    currentRecipe = meal;
    modalTitle.textContent = meal.strMeal;
    modalImage.src = meal.strMealThumb;

    modalIngredients.innerHTML = "";
    for(let i=1; i<=20; i++){
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        if(ingredient && ingredient.trim() !== ""){
            const li = document.createElement('li');
            li.textContent = `${ingredient} - ${measure}`;
            modalIngredients.appendChild(li);
        }
    }

    modalInstructions.textContent = meal.strInstructions;
    modalVideo.href = meal.strYoutube || "#";
    modal.style.display = "block";
}

// Close Modal
closeModal.onclick = () => modal.style.display = "none";
window.onclick = e => { if(e.target === modal) modal.style.display = "none"; }

// Save to Favorites using Local Storage
saveFavoriteBtn.onclick = () => {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    if(!favorites.find(r => r.idMeal === currentRecipe.idMeal)){
        favorites.push(currentRecipe);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        alert("Saved to Favorites!");
    } else {
        alert("Already in Favorites!");
    }
};
