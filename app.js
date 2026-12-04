import { getItems, addItem, findItem, updateItem, deleteItem } from './data/state.js';
import { validate } from './utils/helpers.js';
import { simulateRequest } from './utils/asyncSim.js';
import { renderItems } from './ui/render.js';

const form = document.querySelector('#reportForm');
const save = document.querySelector('#save');
const cancel = document.querySelector('#cancel');
const error = document.querySelector('#error');
const message = document.querySelector('#message');
const title = document.querySelector('#formTitle');
let editing = null;
let busy = false;

const refresh = () => renderItems(getItems(), edit, remove);
const reset = () => {
    form.reset();
    editing = null;
    title.textContent = 'Report an Item';
    save.textContent = 'Add Item';
    cancel.hidden = true;
    error.textContent = '';
};
const edit = id => {
    if (busy) return;
    const item = findItem(id);
    if (!item) return;
    editing = id;
    ['name', 'quantity', 'status', 'location', 'email'].forEach(key => {
        form.elements.namedItem(key).value = item[key];
    });
    title.textContent = 'Edit Item';
    save.textContent = 'Save Changes';
    cancel.hidden = false;
    error.textContent = '';
};
const remove = async id => {
    if (busy || !confirm('Delete this item?')) return;
    busy = true;
    save.disabled = true;
    try {
        await simulateRequest(() => deleteItem(id));
        if (editing === id) reset();
        refresh();
        message.textContent = 'Item deleted.';
    } catch (err) {
        error.textContent = err.message;
    } finally {
        busy = false;
        save.disabled = false;
    }
};
form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy) return;
    const data = {
        name: form.elements.name.value.trim(),
        quantity: Number(form.elements.quantity.value),
        status: form.elements.status.value,
        location: form.elements.location.value.trim(),
        email: form.elements.email.value.trim()
    };
    error.textContent = '';
    try {
        validate(data);
        busy = true;
        save.disabled = true;
        message.textContent = 'Saving...';
        await simulateRequest(() => {
            if (editing === null) addItem(data);
            else updateItem(editing, data);
        });
        message.textContent = `${data.name} saved successfully.`;
        reset();
        refresh();
    } catch (err) {
        error.textContent = err.message;
        message.textContent = '';
    } finally {
        busy = false;
        save.disabled = false;
    }
});
cancel.onclick = () => { if (!busy) reset(); };
refresh();
