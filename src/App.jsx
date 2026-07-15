import Child from "./Child";
import Member from "./Member.jsx";
import List from "./List";
import "./style.css";

function Name() {
  return <h1>App안에서 태어난 컴포넌트</h1>;
}

function App() {
  return (
    <>
      <Name />
      <List />
      <Child />
      <Child />
      <Member />
    </>
  );
}

export default App;
