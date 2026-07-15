import Title from "./components/Title.jsx";
import Picture from "./Picture.jsx";

const List = (props) => {
  return (
    <div className="list">
      <div className="item">
        <Title />
        <Picture />
      </div>
    </div>
  );
};

export default List;
