export const saveDataStorage = (data) => {
  localStorage.setItem("todapp", data);
};

export const getDataStorage = (name) => {
  localStorage.getItem(name);
};
