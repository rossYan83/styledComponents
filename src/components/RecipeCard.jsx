import styled from "styled-components";
import Difficulty from "./Difficulty";

const Card = styled.div`
  width: 250px;
  border-radius: 20px;
  padding: 15px;
  background: white;
  text-align: center;

  ${(props) =>
    props.difficulty === 3 &&
    `
    border: 3px solid red;
    transform: scale(1.05);
  `}
`;

const Image = styled.img`
  width: 100%;
  border-radius: 15px;
`;

export default function RecipeCard({ recipe }) {
  return (
    <Card difficulty={recipe.difficulty}>
      <Image src={recipe.image} />
      <h3>{recipe.title}</h3>

      <p>{recipe.time} min</p>
      <p>{recipe.servings} servings</p>
      <p>{recipe.calories} calories</p>

      <Difficulty level={recipe.difficulty} />
    </Card>
  );
}