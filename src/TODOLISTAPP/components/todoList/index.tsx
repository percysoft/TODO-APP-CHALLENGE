import { AddItem } from "../addItem";
import { TabItem } from "../tabItem";
import { useTodoApp } from "./useTodoApp";

export const TodoListApp = () => {
  const {
    taskIncompleted,
    data,
    setData,
    deleteItem,
    changeStatusItem,
    cleanItemsCompleted,
    dataCompleted,
  } = useTodoApp();

  if (data.length == 0) {
    return <div>NO HAY TAREAS </div>;
  }
  return (
    <div
      style={{
        padding: 10,
        display: "flex",
        flexDirection: "row",
        width: "100%",
      }}
    >
      <div>
        <button
          onClick={() => {
            window.location.reload();
          }}
        >
          Refrescar pantalla{" "}
        </button>
        <button onClick={cleanItemsCompleted}>Limpiar Completadas </button>
        <h1>Todo - APP- Tareas pendientes {taskIncompleted} </h1>
        <TabItem setData={setData} dataCompleted={dataCompleted} />
        {data.map((item) => {
          return (
            <div style={{ display: "flex", flexDirection: "row", gap: "10" }}>
              <p>id: {item.id}</p>
              <p>title: {item.title}</p>
              <div style={{ display: "flex" }}>
                <p>status:</p>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={(e) => changeStatusItem(item.id, e.target.checked)}
                />
              </div>
              <button onClick={() => deleteItem(item.id)}>
                Eliminar tarea
              </button>
            </div>
          );
        })}
      </div>

      <AddItem data={data} setData={setData} />
    </div>
  );
};
