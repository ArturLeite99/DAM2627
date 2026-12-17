
import { useState, useEffect } from "react";
import { supabase } from "./supabase";
import "./App.css";

function App() {
  const [produtos, setProdutos] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [preco, setPreco] = useState("");
  const [pesquisa, setPesquisa] = useState("");
  const [editId, setEditId] = useState(null);

  // Filtrar produtos
  const filtrados = produtos.filter(p =>
    p.title.toLowerCase().includes(pesquisa.toLowerCase())
  );

  // Carregar produtos
  async function carregarProdutos() {
    const { data, error } = await supabase
      .from("produtos")
      .select("*");

    if (error) {
      console.log(error);
      return;
    }

    setProdutos(data);
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  // Adicionar produto
  async function adicionarProduto(event) {
    event.preventDefault();

    if (!titulo.trim() || preco === "" ||
        !Number.isFinite(Number(preco)) || Number(preco) < 0) return;

    const { error } = await supabase
      .from("produtos")
      .insert({
        title: titulo.trim(),
        price: Number(preco)
      });

    if (error) {
      console.log(error);
      return;
    }

    setTitulo("");
    setPreco("");
    await carregarProdutos();
  }

  // Aumentar preço em 10€
  async function atualizarProduto10(id, precoAtual) {
    const { error } = await supabase
      .from("produtos")
      .update({ price: Number(precoAtual) + 10 })
      .eq("id", id);

    if (error) {
      console.log(error);
      return;
    }

    await carregarProdutos();
  }

  // Diminuir preço em 5€
  async function atualizarProduto5(id, precoAtual) {
    const novoPreco = Number(precoAtual) - 5;

    if (novoPreco < 0) {
      alert("O preço não pode ser negativo!");
      return;
    }

    const { error } = await supabase
      .from("produtos")
      .update({ price: novoPreco })
      .eq("id", id);

    if (error) {
      console.log(error);
      return;
    }

    await carregarProdutos();
  }

  // Preparar edição
  function editar(p) {
    setEditId(p.id);
    setTitulo(p.title);
    setPreco(String(p.price));
  }

  // Guardar edição
  async function guardarEdicao(event) {
    event.preventDefault();

    if (!titulo.trim() || preco === "" ||
        !Number.isFinite(Number(preco)) || Number(preco) < 0) return;

    const { error } = await supabase
      .from("produtos")
      .update({
        title: titulo.trim(),
        price: Number(preco)
      })
      .eq("id", editId);

    if (error) {
      console.log(error);
      return;
    }

    setEditId(null);
    setTitulo("");
    setPreco("");

    await carregarProdutos();
  }

  // Eliminar produto
  async function eliminarProduto(id) {
    if (!window.confirm("Eliminar este produto?")) return;

    const { error } = await supabase
      .from("produtos")
      .delete()
      .eq("id", id);

    if (error) {
      console.log(error);
      return;
    }

    await carregarProdutos();
  }

  return (
    <main>

      {/* Cabeçalho */}
      <header className="cabecalho">
        <h1>Catálogo Supabase</h1>
        <p>Gestão de produtos</p>
      </header>

      {/* Adicionar produto */}
      <section className="adicionar">
        <h2>Adicionar produto</h2>

        <form onSubmit={adicionarProduto}>
          <input
            value={titulo}
            onChange={e => setTitulo(e.target.value)}
            placeholder="Nome do produto"
            required
          />

          <input
            type="number"
            value={preco}
            onChange={e => setPreco(e.target.value)}
            min="0"
            step="0.01"
            placeholder="Preço (€)"
            required
          />

          <button type="submit">Adicionar</button>
        </form>
      </section>

      {/* Pesquisa */}
      <section className="pesquisa">
        <h2>Os meus produtos</h2>

        <input
          value={pesquisa}
          onChange={e => setPesquisa(e.target.value)}
          placeholder="Pesquisar produtos..."
        />

        <p>Total de produtos: {filtrados.length}</p>
      </section>

      {/* Lista de produtos */}
      <section className="lista-produtos">

        {filtrados.map(produto => (
          <article className="produto-card" key={produto.id}>

            <div className="produto-info">
              <h3>{produto.title}</h3>
              <p>{Number(produto.price).toFixed(2)} €</p>
            </div>

            {/* Botões */}
            <div className="produto-acoes">
              <button onClick={() =>
                atualizarProduto5(produto.id, produto.price)}>
                -5 €
              </button>

              <button onClick={() =>
                atualizarProduto10(produto.id, produto.price)}>
                +10 €
              </button>

              <button onClick={() => editar(produto)}>
                Editar
              </button>

              <button onClick={() =>
                eliminarProduto(produto.id)}>
                Eliminar
              </button>
            </div>

            {/* Formulário de edição */}
            {editId === produto.id && (
              <form className="form-edicao" onSubmit={guardarEdicao}>

                <h3>Editar produto</h3>

                <input
                  value={titulo}
                  onChange={e => setTitulo(e.target.value)}
                  placeholder="Nome do produto"
                  required
                />

                <input
                  type="number"
                  value={preco}
                  onChange={e => setPreco(e.target.value)}
                  min="0"
                  step="0.01"
                  placeholder="Preço (€)"
                  required
                />

                <button type="submit">Guardar alterações</button>

                <button type="button" onClick={() => {
                  setEditId(null);
                  setTitulo("");
                  setPreco("");
                }}>
                  Cancelar
                </button>

              </form>
            )}

          </article>
        ))}

        {filtrados.length === 0 && (
          <p className="sem-produtos">Não foram encontrados produtos.</p>
        )}

      </section>

    </main>
  );
}

export default App;
