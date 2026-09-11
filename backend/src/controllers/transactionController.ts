import type { Response, Request } from "express"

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
]

export function getTransactions(req: Request, res: Response){
    res.json(transactions)
}

export function getTransactionById(req: Request, res: Response){
    const id = Number(req.params.id)
    const transaction = transactions.find(t => t.id == id)

    if(!transaction){
        return res.status(404).json({
            message: "Transação não encontrada"
        })
    }

    return res.status(200).json(transaction)
}

export function createTransaction(req: Request, res: Response){
    const {description, amount, type} = req.body;
    // validações

    
    const transaction = {
        id: transactions.length + 1,
        description, 
        amount,
        type
    };
    
    transactions.push(transaction)

    res.status(201).json(transaction); //201 = created
}