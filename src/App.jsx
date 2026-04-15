import { GlobalStyle } from "./components/styles/GlobalStyle";
import RecipeCard from "./components/RecipeCard";
import styled from "styled-components";
import salmonImg from "./images/salmon.jpg";
import tomatoImg from "./images/tomato.jpg";
import spicyImg from "./images/spicy.jpg";
import chickenImg from "./images/chicken.jpg";

const Grid = styled.div`
  display: flex;
  gap: 20px;
  padding: 40px;
  flex-wrap: wrap;
  justify-content: center;
`;

const recipes = [
  {
    title: "Smoked salmon burger",
    time: 20,
    servings: 6,
    calories: 210,
    difficulty: 1,
    image: salmonImg,
  },
  {
    title: "Tomatoes With Creamy Feta",
    time: 15,
    servings: 3,
    calories: 600,
    difficulty: 1,
    image: tomatoImg,
  },
  {
    title: "Spicy potato salad",
    time: 30,
    servings: 2,
    calories: 320,
    difficulty: 2,
    image: spicyImg,
  },
  {
    title: "Chicken Biryani",
    time: 40,
    servings: 4,
    calories: 700,
    difficulty: 3,
    image: chickenImg,
  },
];

function App() {
  return (
    <>
      <GlobalStyle />
      <Grid>
        {recipes.map((recipe, index) => (
          <RecipeCard key={index} recipe={recipe} />
        ))}
      </Grid>
    </>
  );
}

export default App;