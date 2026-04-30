import { useEffect, useState } from "react";
import { saveDataStorage } from "../../../utils/storage";

export const useTodoApp = () => {
  const [data, setData] = useState([]);
  const [dataCompleted, setDataComplete] = useState([]);

  const getDataTodoApp = async () => {
    try {
      const data: any = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=10",
      );
      const dataTodoApp = await data.json();
      setData(dataTodoApp);
      setDataComplete(dataTodoApp);
    } catch (e) {
      console.log(e, "error");
    }
  };

  useEffect(() => {
    getDataTodoApp();
  }, []);
  useEffect(() => {
    saveDataStorage(JSON.stringify(data));
  }, [data]);

  const deleteItem = (id) => {
    const dataApp = [...data];
    const newData = dataApp.filter((item) => item.id !== id);
    console.log(newData, "newData");
    setData(newData);
  };
  const changeStatusItem = (id, status) => {
    const dataApp = [...data];
    dataApp.forEach((item, index) => {
      if (item.id == id) {
        dataApp[index].completed = status;
      }
    });
    setData(dataApp);
  };

  const taskIncompleted = data.filter((item) => !item.completed).length;
  const cleanItemsCompleted = () => {
    const dataApp = [...data];
    const newData = dataApp.filter((item) => !item.completed);
    setData(newData);
  };

  return {
    data,
    setData,
    dataCompleted,
    setDataComplete,
    deleteItem,
    changeStatusItem,
    taskIncompleted,
    cleanItemsCompleted,
  };
};
