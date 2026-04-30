export const TabItem = ({ setData, dataCompleted }) => {
  const filterItems = (value) => {
    var newData;
    if (value == null) {
      setData(dataCompleted);
    } else {
      if (value) {
        newData = dataCompleted.filter((item) => item.completed);
      } else {
        newData = dataCompleted.filter((item) => !item.completed);
      }
      setData(newData);
    }
  };
  return (
    <div style={{ margin: 20, display: "flex", gap: 20 }}>
      <button onClick={() => filterItems(null)}> Todas</button>
      <button onClick={() => filterItems(true)}> Completadas </button>
      <button onClick={() => filterItems(false)}> Pendientes </button>
    </div>
  );
};
