import { useState } from "react";

export default function Dashboard() {

  const [a, setA] = useState("");
  const [b, setB] = useState("");

  return (
    <div style={{padding:20}}>
      <h1>Palpites</h1>

      <p>Brasil vs França</p>

      <input placeholder="Brasil" onChange={e=>setA(e.target.value)} />
      <input placeholder="França" onChange={e=>setB(e.target.value)} />

      <br/><br/>

      <button>Salvar</button>

      <br/><br/>

      <a href="/pagamento">Ir para pagamento</a>
    </div>
  );
}
