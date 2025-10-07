import express from 'express';
import { task } from './tasks.js';
import { inventory } from './inventory.js';

const app = express();
const port = 3000;

app.use(express.json());

app.get('/tasks', (req, res) => {
    res.json(task);
});

app.get('/inventory', (req, res) => {
    res.json(inventory);
});

app.post('/inventory', (req, res) => {
    const newItem = req.body;
    newItem.id = inventory.length + 1;
    inventory.push(newItem);
    res.json({ message: 'Product added', item: newItem });

});

app.put('/inventory/:id', (req, res) => {
    const id = Number(req.params.id);
    const item = inventory.find(i => i.id === id);

    if (!item) {
        res.status(404).json({ message: 'Item not found' });
    } else {
        Object.assign(item, req.body);
        res.json({ message: 'Item updated', item });
    };
});

app.delete('/inventory/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = inventory.findIndex(i => i.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Item not found' });
    }

    const deleteItem = inventory.splice(index, 1)[0];

    res.json({ message: 'Item deleted', item: deleteItem });
});

app.use((req, res) => {
    res.status(404).json({ message: "Not Found"});
});

app.listen(port, () => {
    console.log("Server is running on port 3000");
});
