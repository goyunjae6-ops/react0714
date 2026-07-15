import st from "./Score.module.css";
console.log(st);

const Score = (props) => {
  console.log(props.children);

  return (
    <>
    <div className={st.box}>
      <p className={st.name}>이름: {props.children}</p>
    </div>
    </>
  );
};
export default Score;
