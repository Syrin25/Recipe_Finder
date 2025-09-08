const favoritesList = document.getElementById('favoritesList');
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

function displayFavorites() {
    favoritesList.innerHTML = "";
    if(favorites.length === 0){
        favoritesList.innerHTML = "<p>No favorites saved!</p>";
        return;
    }

    favorites.forEach(meal => {
        const card = document.createElement('div');
        card.className = "recipe-card";
        card.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <h3>${meal.strMeal}</h3>
            <a href="${meal.strSource || '#'}" target="_blank">View Recipe</a>
        `;
        favoritesList.appendChild(card);
    });
}

displayFavorites();
