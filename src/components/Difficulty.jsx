import styled from "styled-components";

const Container = styled.div`
  margin-top: 10px;
`;

const Badge = styled.span`
  padding: 5px 10px;
  margin: 3px;
  border-radius: 10px;
  font-size: 12px;

  background: ${(props) =>
    props.active ? "#ff6b6b" : "#eee"};
  color: ${(props) =>
    props.active ? "white" : "black"};
`;

export default function Difficulty({ level }) {
  const levels = ["Easy", "Medium", "Hard"];

  return (
    <Container>
      {levels.map((item, index) => (
        <Badge key={item} active={level === index + 1}>
          {item}
        </Badge>
      ))}
    </Container>
  );
}