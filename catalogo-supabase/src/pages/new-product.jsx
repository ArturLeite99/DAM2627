import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../supabase";
export default function NewProduct() {
  const [titulo, setTitulo] = useState("");
  const [preco, setPreco] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();
  async function guardar(e) {
    e.preventDefault();
    if (!titulo.trim() || preco === "" || !Number.isFinite(Number(preco)) || Number(preco) < 0) return;
    const { error } = await supabase.from("produtos")
      .insert({ title: titulo.trim(), price: Number(preco) });
    if (error) { setErro(error.message); return; }
    navigate("/products");
  }
return <main><h1>Novo produto</h1><p role="alert">{erro}</p>
    <form onSubmit={guardar}>
      <input aria-label="Nome" value={titulo} onChange={e => setTitulo(e.target.value)} required />
      <input aria-label="Preço" type="number" min="0" step="0.01" value={preco} onChange={e => setPreco(e.target.value)} required />
      <button>Guardar</button> <Link to="/products">Cancelar</Link>
    </form></main>;
}
