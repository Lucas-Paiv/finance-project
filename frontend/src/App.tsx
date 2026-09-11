import './App.css'
import React, { useState } from 'react';

function App() {
  type Transaction = {
    id: number;
    description: string;
    amount: number;
    type: "income" | "expense";
  };

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");

  async function buscarTransacoes() {
        const response = await fetch("http://localhost:3000/transactions");

        const data = await response.json();

        console.log(data);
        setTransactions(data);
    }

  async function handleSubmit(event:
    React.SubmitEvent<HTMLFormElement>){
      event.preventDefault();

      const newTransaction = {
        description,
        amount: Number(amount),
        type
      };
      
      const response = await 
      fetch("http://localhost:3000/transactions", {
        method: "POST", 
        headers:{
          "Content-Type": "application/json",},
        body: JSON.stringify(newTransaction)
        });

      const data = await response.json();

      console.log(data);
  }  

  return (
    <div>
      <div>
        <h1>Meu Primeiro Aplicativo de Finanças</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Descrição"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
          <input
            type="number"
            placeholder="Valor"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />

          <select
            value={type}
            onChange={(event) => {
              setType(event.target.value as "income" | "expense");
            }}
          >
            <option value="income">Receita</option>
            <option value="expense">Despesa</option>
          </select>

          <button type="submit">
            Enviar
          </button>
        </form>
        
      </div>
      <div>
        <button onClick={buscarTransacoes}>
          Lista de Transacoes
        </button>
      </div>
      <div>
        {transactions.map((transaction) => (
          <div key={transaction.id}>
              <h3>{transaction.description}</h3>

              <p>R$ {transaction.amount}</p>

              <p>{transaction.type}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
