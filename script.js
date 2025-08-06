let recipes = []; 

async function loadRecipes() {
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error("Failed to load JSON");

    recipes = await response.json();
  } catch (error) {
    console.error("Error fetching recipes:", error);
  }
}
loadRecipes();
