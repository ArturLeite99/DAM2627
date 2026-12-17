import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { supabase } from "../supabase";
export default function EditClient() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail ] = useState("");
  const [erro, setErro] = useState("");
  const [pronto, setPronto] = useState(false);
useEffect(() => {
    let ativo = true;
    setPronto(false); setErro("");
    async function carregar() {
      const { data, error } = await supabase.from("clients")
        .select("*").eq("id", id).single();
      if (!ativo) return;
      if (error) { setErro(error.message); return; }
      setNome(data.name); setEmail(data.email); setPronto(true);
    }
    carregar();
    return () => { ativo = false; };
  }, [id]);
async function guardar(e) {
    e.preventDefault();
    if (!nome.trim() || !email.trim()) return;
    const { data, error } = await supabase.from("clients")
      .update({ name: nome.trim(), email: email.trim() }).eq("id", id).select("id");
    if (error || !data?.length) { setErro(error?.message || "Registo não atualizado"); return; }
    navigate("/clients");
  }
return <main><h1>Editar cliente {id}</h1><p role="alert">{erro}</p>
    {!pronto ? <p>{erro ? "Cliente indisponível" : "A carregar..."}</p> :
      <form onSubmit={guardar}>
        <input aria-label="Nome" value={nome} onChange={e => setNome(e.target.value)} required />
        <input aria-label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <button>Guardar</button>
      </form>}
    <Link to="/clients">Cancelar</Link></main>;
}
