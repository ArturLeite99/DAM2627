import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { supabase } from "../supabase";
export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [titulo, setTitulo] = useState("");
  const [preco, setPreco] = useState("");
  const [erro, setErro] = useState("");
  const [pronto, setPronto] = useState(false);
useEffect(() => {
    let ativo = true;
    setPronto(false); setErro("");
    async function carregar() {
      const { data, error } = await supabase.from("produtos")
        .select("*").eq("id", id).single();
      if (!ativo) return;
      if (error) { setErro(error.message); return; }
      setTitulo(data.title); setPreco(String(data.price)); setPronto(true);
    }
    carregar();
    return () => { ativo = false; };
  }, [id]);
async function guardar(e) {
    e.preventDefault();
    if (!titulo.trim() || preco === "" || !Number.isFinite(Number(preco)) || Number(preco) < 0) return;
    const { data, error } = await supabase.from("produtos")
      .update({ title: titulo.trim(), price: Number(preco) }).eq("id", id).select("id");
    if (error || !data?.length) { setErro(error?.message || "Registo não atualizado"); return; }
    navigate("/products");
  }
return <main><h1>Editar produto {id}</h1><p role="alert">{erro}</p>
    {!pronto ? <p>{erro ? "Produto indisponível" : "A carregar..."}</p> :
      <form onSubmit={guardar}>
        <input aria-label="Nome" value={titulo} onChange={e => setTitulo(e.target.value)} required />
        <input aria-label="Preço" type="number" min="0" step="0.01" value={preco} onChange={e => setPreco(e.target.value)} required />
        <button>Guardar</button>
      </form>}
    <Link to="/products">Cancelar</Link></main>;
}
