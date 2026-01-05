import 'dotenv/config';
import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
const teas = [];
let nextId = 1;

// Routes
// List teas
app.get("/teas", (req, res) => {
    res.status(200).send(teas);
});

// Add a new tea
app.post("/teas", (req, res) => {
    const {name, price } = req.body;
    const tea = { id: nextId++, name, price };
    teas.push(tea);
    res.status(201).send(`Tea: ${tea} added!`);
});

// Get tea by ID
app.get("/teas/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const tea = teas.find(t => t.id === id);
    if (tea) {
        res.status(200).send(tea);
    } else {
        res.status(404).send("Tea not found");
    }
});
// Update tea by ID
app.put("/teas/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { name, price } = req.body;
    const tea = teas.find(t => t.id === id);
    if (tea) {
        tea.name = name;
        tea.price = price;
        res.status(200).send(`Tea with ID: ${id} updated!`);
    } else {
        res.status(404).send("Tea not found");
    }
});
// Delete tea by ID
app.delete("/teas/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = teas.findIndex(t => t.id === id);
    if (index !== -1) {
        teas.splice(index, 1);
        res.status(200).send(`Tea with ID: ${id} deleted!`);
    }
    else {
        res.status(404).send("Tea not found");
    }
});

// Start the server
app.listen(port, () => {
    console.log(`Listening on port ${port}`);
})
