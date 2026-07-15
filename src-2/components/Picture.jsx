import "./Picture.css";

const Picture = (props) => {
  return (
    <>
      <span>사진</span>
      <img className="picture-image" src="http://qwerew.cafe24.com/images/pet-7.jpg" alt="" />
    </>
  );
};

export default Picture;