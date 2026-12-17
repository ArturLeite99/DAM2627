import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../supabase";
export default function NewClient() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();
  async function guardar(e) {
    e.preventDefault();
    if (!nome.trim() || !email.trim()) return;
    const { error } = await supabase.from("clients")
      .insert({ name: nome.trim(), email: email.trim() });
    if (error) { setErro(error.message); return; }
    navigate("/clients");
  }
return <main><h1>Novo cliente</h1><p role="alert">{erro}</p>
    <form onSubmit={guardar}>
      <input aria-label="Nome" value={nome} onChange={e => setNome(e.target.value)} required />
      <input aria-label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
      <button>Guardar</button> <Link to="/clients">Cancelar</Link>
    </form></main>;
}
