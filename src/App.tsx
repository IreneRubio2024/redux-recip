import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addFavorite,
  removeFavorite,
  clearFavorites,
} from "./features/favorites/favoritesSlice";
import type { RootState } from "./app/store";
import { useSearchRecipesQuery } from "./features/recipes/recipesApi";
import type { AppDispatch } from "./app/store";

const RecipesPage = () => {
  const [query, setQuery] = useState("");
  const { data, isFetching, isError, error } = useSearchRecipesQuery({
    q: query,
  });
  const favorites = useSelector((s: RootState) => s.favorites.items);
  const dispatch = useDispatch<AppDispatch>();

  const toggleFavorite = (recipe: any) => {
    if (favorites.find((fav) => fav.id === recipe.id)) {
      dispatch(removeFavorite(recipe.id));
    } else {
      dispatch(addFavorite(recipe));
    }
  };

  const recipes = data?.recipes ?? [];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "2rem",
      }}
    >
      <h1
        style={{ textAlign: "center", fontSize: "2rem", marginBottom: "1rem" }}
      >
        Recept
      </h1>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Sök recept..."
        style={{
          marginBottom: "2rem",
          width: "300px",
          padding: "0.5rem",
          borderRadius: "0.5rem",
          border: "1px solid #ccc",
        }}
      />

      {isFetching && <p>Laddar...</p>}
      {isError && <p>Fel: {error?.toString()}</p>}

      {recipes.length > 0 ? (
        <ul
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "2rem",
            listStyle: "none",
            padding: 0,
          }}
        >
          {recipes.map((recipe: any) => (
            <li
              key={recipe.id}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "200px",
              }}
            >
              <strong style={{ marginBottom: "0.5rem", textAlign: "center" }}>
                {recipe.name}
              </strong>

              {recipe.image && (
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  style={{
                    width: "100%",
                    height: "150px",
                    objectFit: "cover",
                    borderRadius: "0.5rem",
                    marginBottom: "1rem",
                  }}
                />
              )}

              <p
                style={{
                  fontSize: "0.875rem",
                  color: "#4B5563",
                  marginBottom: "0.5rem",
                  textAlign: "center",
                }}
              >
                {recipe.cuisine && `Cuisine: ${recipe.cuisine}`}{" "}
                {recipe.difficulty && ` | Difficulty: ${recipe.difficulty}`}{" "}
                {recipe.mealType && ` | Type: ${recipe.mealType}`}
              </p>

              <button
                onClick={() => toggleFavorite(recipe)}
                style={{
                  backgroundColor: "#3B82F2",
                  color: "#fff",
                  fontWeight: "bold",
                  padding: "0.5rem 1rem",
                  borderRadius: "0.5rem",
                  cursor: "pointer",
                  border: "none",
                }}
              >
                {favorites.find((fav) => fav.id === recipe.id)
                  ? "Ta bort från favoriter"
                  : "Till favoriter"}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p style={{ textAlign: "center", marginTop: "1rem" }}>
          Inga recept hittades.
        </p>
      )}

      <h2
        style={{
          fontSize: "1.5rem",
          fontWeight: "bold",
          marginTop: "2rem",
          marginBottom: "1rem",
        }}
      >
        Favoriter ({favorites.length})
      </h2>

      {favorites.length > 0 && (
        <div style={{ textAlign: "center" }}>
          <button
            onClick={() => dispatch(clearFavorites())}
            style={{
              backgroundColor: "#EF4444",
              color: "#fff",
              fontWeight: "bold",
              padding: "0.5rem 1rem",
              borderRadius: "0.5rem",
              cursor: "pointer",
              border: "none",
              marginBottom: "1rem",
            }}
          >
            Rensa alla
          </button>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {favorites.map((fav: any) => (
              <li key={fav.id} style={{ marginBottom: "0.5rem" }}>
                {fav.title}
                <button
                  onClick={() => dispatch(removeFavorite(fav.id))}
                  style={{
                    marginLeft: "0.5rem",
                    backgroundColor: "#D1D5DB",
                    color: "#1F2937",
                    fontWeight: "bold",
                    padding: "0.25rem 0.5rem",
                    borderRadius: "0.25rem",
                    cursor: "pointer",
                    border: "none",
                  }}
                >
                  Ta bort
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default RecipesPage;
