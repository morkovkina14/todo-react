const ChildComponent = ({ name, childCounter }) => {
  return (
    <div>
      <p>
        Hello, {name}! Текущий счетчик: {childCounter}
      </p>
    </div>
  );
};

export default ChildComponent;
