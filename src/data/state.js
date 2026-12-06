let items = [];
let nextId = 1;

export const getItems = () => items.map(item => ({ ...item }));

export const addItem = data => {
    items.push({ ...data, id: nextId++ });
};

export const findItem = id => items.find(item => item.id === id);

export const updateItem = (id, data) => {
    const index = items.findIndex(item => item.id === id);
    if (index === -1) throw new Error('Item not found.');
    items[index] = { ...data, id };
};

export const deleteItem = id => {
    items = items.filter(item => item.id !== id);
};
