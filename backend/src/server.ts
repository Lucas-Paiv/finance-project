import express from "express";
import cors from "cors";

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());


const transactions = [
    {
        id: 1,
        description: "Salário",
        amount: 3000,
        type: "income"
    },
    {
        id: 2,
        description: "Aluguel",
        amount: 1200,
        type: "expense"
    }
];

app.get("/transactions", (req, res) => {
    res.json(transactions);
});

app.post('/transactions', (req, res) => {
    const {description, amount, type} = req.body;

    const transaction = {
        id: transactions.length + 1,
        description, 
        amount,
        type
    };
    
    transactions.push(transaction)

    res.status(201).json(transaction); //201 = created
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});