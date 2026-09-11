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

app.get("/transactions/:id", (req, res) =>{
    const id = Number(req.params.id)
    const transaction = transactions.find(t => t.id == id)

    if(!transaction){
        return res.status(404).json({
            message: "Transação não encontrada"
        })
    }

    return res.status(200).json(transaction)
})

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
    console.log("VERSÃO NOVA DO BACKEND")
    console.log("Servidor rodando em http://localhost:3000")
})