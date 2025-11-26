import { useSelector } from "react-redux";

const Display = () => {
  const number = useSelector((store) => store.number);
  return (
    <div>
      <p className="lead mb-4">counter: {number}</p>
    </div>
  );
};

export default Display;
