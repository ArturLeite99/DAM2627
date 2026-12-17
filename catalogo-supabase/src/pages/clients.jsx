import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "../supabase";
export default function Clients() {
  const [clientes, setClientes] = useState([]);
  const [erro, setErro] = useState("");
  async function carregarClientes() {
    const { data, error } = await supabase.from("clients").select("*");
    if (error) { setErro(error.message); return; }
    setClientes(data); setErro("");
  }
  useEffect(() => { carregarClientes(); }, []);
  async function eliminarCliente(id) {
    const { data, error } = await supabase.from("clients")
      .delete().eq("id", id).select("id");
    if (error || !data?.length) { setErro(error?.message || "Sem permissão ou registo inexistente"); return; }
    await carregarClientes();
  }
return <main><h1>Clientes</h1>
    <Link to="/clients/new">Novo cliente</Link>
    <p>Total: {clientes.length}</p><p role="alert">{erro}</p>
    <ul>{clientes.map(c => <li key={c.id}>
      {c.name} — {c.email} {" "}
      <Link to={`/clients/edit/${c.id}`}>Editar</Link>{" "}
      <button onClick={() => eliminarCliente(c.id)}>Eliminar</button>
    </li>)}</ul></main>;
}
