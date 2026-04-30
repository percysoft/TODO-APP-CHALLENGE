import { useState } from "react";

export const AddItem = ({ data, setData }) => {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState(false);

  const addItem = (e) => {
    e.preventDefault();
    let newData = [...data];
    newData.push({
      id: Math.random(),
      title,
      completed: status,
    });
    setData(newData);
    setTitle("");
    setStatus(false);
  };

  return (
    <div
      style={{
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
      }}
    >
      <form onSubmit={addItem}>
        <div>
          <span>Titulo</span>
          <input
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <span>status</span>
          <input
            checked={status}
            name="statyus"
            type="checkbox"
            onChange={(e) => setStatus(e.target.checked)}
          />
        </div>
        <button type="submit">Agregar item</button>
      </form>
    </div>
  );
};
