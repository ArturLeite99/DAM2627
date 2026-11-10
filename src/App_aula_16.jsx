
import Header from './Header';
import CoreConcept from './CoreConcept';
import { CORE_CONCEPTS } from './data.js';
import { useState } from 'react';

//const ALunos = [
//  { nome: "João", idade:"23", curso:"MM"},
//  { nome: "Filipe", idade:"20", curso:"MM"},
//  { nome: "Maria", idade:"26", curso:"MM"},
//  { nome: "Luís", idade:"30", curso:"MM"},
//];


//console.log(ALunos[0].nome);
//console.log(ALunos[1].idade);
//console.log(ALunos[2].curso);
//console.log(ALunos[3].nome);


function Botao() {
  function mostrarmensagem() {
    alert("Bem-vindo à DAM!.");
  }

  return (
    <button onClick={mostrarmensagem}>
      Mostrar mensagem
    </button>
  );
}

  
function Saudacoes() {
  function saudar() {
    alert("Olá!");
  }
  function despedir() {
    alert("Até breve!");
  }

  return (
    <div>
      <button onClick={saudar}>
        Saudar
      </button>
      <button onClick={despedir}>
        Despedir
      </button>
    </div>
  );
}

function mostrarConceito(nome) {
  alert("Selecionaste: " + nome);
}

function FormularioConteudo() {
  return (
    <section>
      <h2>Novo Conteúdo 1</h2>
      <input type="text" placeholder="Título" />
    </section>
  );
}

//=========================================================================

function CatalogoMultimedia() {

  // ==========================================
  // AULA 14 — ESTADOS DO FORMULÁRIO
  // ==========================================
  const [titulo, setTitulo] = useState("");
  const [tipo, setTipo] = useState("Filme");
  const [descricao, setDescricao] = useState("");
  // ==========================================
  // ETAPA 1 — INSERÇÃO DE CONTEÚDOS
  // ==========================================
  // Estado que guarda todos os conteúdos
  const [conteudos, setConteudos] = useState([]);
  // Função que adiciona um novo conteúdo
  function adicionarConteudo(event) {
    // Impede o recarregamento da página
    event.preventDefault();
    // Verifica se o título foi preenchido
    if (titulo.trim() === "") {
      alert("Introduza um título.");
      return;
    }
    // Cria um objeto com os dados do formulário
    const novoConteudo = {
      id: crypto.randomUUID(),
      titulo: titulo.trim(),
      tipo: tipo,
      descricao: descricao
    };

    // Adiciona o objeto à lista existente
    setConteudos((anteriores) => [
      ...anteriores,
      novoConteudo
    ]);
    // Limpa os campos após a submissão
    setTitulo("");
    setTipo("Filme");
    setDescricao("");
  }

  // ==========================================
  // ETAPA 2 — EXCLUSÃO DE CONTEÚDOS
  // ==========================================

  // NOVO: função para remover um conteúdo
  function removerConteudo(id) {
    setConteudos((anteriores) =>
      anteriores.filter((item) => item.id !== id)
    );
  }


  // ==========================================
  // ETAPA 3 — PESQUISA DE CONTEÚDOS
  // ==========================================

  // NOVO: estado para guardar o texto pesquisado
  const [pesquisa, setPesquisa] = useState("");

  // NOVO: lista filtrada pelo título
  const resultados = conteudos.filter((item) =>
    item.titulo
      .toLowerCase()
      .includes(pesquisa.toLowerCase())
  );


  // ==========================================
  // INTERFACE DA APLICAÇÃO
  // ==========================================

  return (
    <section>
      <h2>Catálogo multimédia</h2>
      {/* =====================================
          ETAPA 1 — FORMULÁRIO DE INSERÇÃO
          ===================================== */}
      <form onSubmit={adicionarConteudo}>

        <label htmlFor="titulo">Título:</label>
        <input
          id="titulo"
          type="text"
          value={titulo}
          onChange={(event) =>
            setTitulo(event.target.value)
          }
        />

        <br />

        <label htmlFor="tipo">Tipo:</label>

        <select
          id="tipo"
          value={tipo}
          onChange={(event) =>
            setTipo(event.target.value)
          }
        >
          <option value="Filme">Filme</option>
          <option value="Série">Série</option>
          <option value="Jogo">Jogo</option>
          <option value="Livro">Livro</option>
        </select>

        <br />

        <label htmlFor="descricao">
          Descrição:
        </label>

        <textarea
          id="descricao"
          value={descricao}
          onChange={(event) =>
            setDescricao(event.target.value)
          }
        />
          {/* =====================================
          ETAPA 1 — Botão de submissão do formulário
          ===================================== */}
        <br />

        <button className="botao" type="submit">
          Adicionar conteúdo
          
        </button>

      </form>


      {/* =====================================
          AULA 14 — PRÉ-VISUALIZAÇÃO
          ===================================== */}

      <h3>Pré-visualização</h3>

      <p>Título: {titulo}</p>
      <p>Tipo: {tipo}</p>
      <p>Descrição: {descricao}</p>


      {/* =====================================
          ETAPA 3 — CAMPO DE PESQUISA
          ===================================== */}

      <h3>Pesquisar conteúdos</h3>

      <input
        type="text"
        value={pesquisa}
        onChange={(event) =>
          setPesquisa(event.target.value)
        }
        placeholder="Pesquisar pelo título"
      />


      {/* =====================================
          ETAPA 1 — LISTA DE CONTEÚDOS
          ===================================== */}

      <h3>Conteúdos adicionados</h3>

      {/* Mensagem quando não existem conteúdos */}
      {conteudos.length === 0 && (
        <p>Ainda não existem conteúdos.</p>
      )}




      {/* ETAPA 3: mensagem sem resultados */}
      {conteudos.length > 0 &&
        resultados.length === 0 && (
          <p>Nenhum conteúdo encontrado.</p>
        )
      }



      <ul>

        {/* ETAPA 3: usar resultados.map()
            em vez de conteudos.map() 

        {resultados.map((conteudo) => (

          <li key={conteudo.id}>

            <hr />

            <h4>{conteudo.titulo}</h4>

            <p>Tipo: {conteudo.tipo}</p>

            <p>{conteudo.descricao}</p>


             ETAPA 2 — BOTÃO REMOVER 

            <button className="botao"
              type="button"
              onClick={() =>
                removerConteudo(conteudo.id)
              }
            >
              Remover
            </button>

          </li>

        ))}
*/}
        {resultados.map((conteudo) => (
          <ItemConteudoo
            key={conteudo.id}
            conteudo={conteudo}
            onRemover={removerConteudo}
          />
        ))}
        
      </ul>


    </section>
  );
}

function ItemConteudoo({ conteudo, onRemover }) {
  return (
    <li>
      <hr />

      <h4>{conteudo.titulo}</h4>
      <p>Tipo: {conteudo.tipo}</p>
      <p>{conteudo.descricao}</p>

      <button className="botao"
        type="button"
        onClick={() => onRemover(conteudo.id)}
      >
        Remover
      </button>
    </li>
  );
}

//=========================================================================

function App() {

  const [contador, setContador] = useState(0);

  function aumentar() {

    setContador(contador + 1);
  }

  function diminuir() {
     
    setContador(contador - 1);
    setContador(contador >=1 ? contador - 1 : 0);
  }
  
  function Detalhes() {
    const[visivel, setVisivel] = useState(false);

    return (
      <div>
        <button onClick={() => setVisivel(!visivel)}>
          {visivel ? "Esconder detalhes" : "Mostrar detalhes"}
        </button>
        {visivel && (
          <p>Estes são os detalhes que podem ser mostrados ou escondidos.</p>
        )}
      </div>
    );
  }

  function Categorias() {
    const [categoria, setCategoria] = useState("Todas");
    
    return (
      <div>
        <button onClick={() => setCategoria("Filmes")}>
          Filmes
        </button>

        <button onClick={() => setCategoria("Jogos")}>
          Jogos
        </button>

        <button onClick={() => setCategoria("Música")}>
          Música
        </button>

        <p>Categoria selecionada: {categoria}</p>
      </div>
    );
  }

  const[selecionado, setSelecionado] = useState(null);  

  function FormularioConteudo1() {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");

  return (
    <section>
      <h2>Novo Conteúdo 2</h2>
      <label htmlFor="titulo">Título:</label>
      <input id="titulo" type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
      <label htmlFor="descricao">Descrição:</label>
      <textarea id="descricao" value={descricao} onChange={(e) => setDescricao(e.target.value)} />
      <h3>Conteúdo inserido:</h3>
      <p>Título: {titulo}</p>
      <p>Descrição: {descricao}</p>
    </section>
  );
} 

function FormularioConteudo2() {
  const [nome, setNome] = useState("");
  const [categoria, setCategoria] = useState("");

  return (
    <section>
      <h2>Novo Conteúdo 3</h2>
      <label htmlFor="nome">Nome:</label>
      <input id="nome" type="text" value={nome} onChange={(e) => setNome(e.target.value)} />
      <label htmlFor="categoria">Categoria:</label>
      <input id="categoria" type="text" value={categoria} onChange={(e) => setCategoria(e.target.value)} />
      <h3>Conteúdo inserido:</h3>
      <p>Nome: {nome}</p>
      <p>Categoria: {categoria}</p>
    </section>
  );
}

function FormularioSimples() {
  function guardar(event) {
    event.preventDefault();
    alert("Formulário enviado!"); 
  }
  
  return (
    <form onSubmit={guardar}>
      <input placeholder="Título" />
      <button type="submit">Guardar</button>
    </form>
  );
}


function FormularioMultimedia() {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [tipo, setTipo] = useState("");

  return (
    <section>
      <h2>Novo Conteúdo Multimedia</h2>
      <label htmlFor="titulo">Título:</label>
      <input id="titulo" type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
      <label htmlFor="descricao">Descrição:</label>
      <textarea id="descricao" value={descricao} onChange={(e) => setDescricao(e.target.value)} />
      <label htmlFor="tipo">Tipo de filme:</label>
      <select id="tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
        <option value="">Selecione</option>
        <option value="Ação">Ação</option>
        <option value="Thriller">Thriller</option>
        <option value="Terror">Terror</option>
      </select>
      <h3>Conteúdo inserido:</h3>
      <p>Título: {titulo}</p>
      <p>Descrição: {descricao}</p>
      <p>Tipo de filme: {tipo}</p>
    </section>
  );
}

function FormularioMultimedia() {
  const [nome, setNome] = useState('');
  const [categoria, setCategoria] = useState('');

  return (
    <section>
      <h2>Exercício 2: Formulários</h2>
      <label htmlFor="nome">Nome</label>
      <input id="nome" value={nome}
        onChange={(e) => setNome(e.target.value)} />
      <label htmlFor="categoria">Categoria</label>
      <textarea id="categoria" value={categoria}
        onChange={(e) => setCategoria(e.target.value)} />
      <h3>Pré-visualização</h3>
      <p>{nome}</p>
      <p>{categoria}</p>
    </section>
  );
}

  return (
    <>
      <Header />

      <main>


        <section id="core-concepts">
          <h2>Conceitos fundamentais</h2>

          <ul>
            {CORE_CONCEPTS.map((concept) => (
              <li key={concept.title}>
                <CoreConcept {...concept} />
              </li>
            ))}
          </ul>
        </section>

        <section id="botao1">
          <h2>Botão 1</h2>

        <Saudacoes />

        </section>

        <section id="botao2">
          <h2>Botão 2</h2>
        
        <Botao />

        </section>

        <section id="botao3">
          <h2>Botão 3</h2>

        <button
          onClick={() => {alert("Não dizia para não clicaaarrrr!!!!")}}
        >
          !NÃO CLICAR!
        </button>

        </section>


        <section id="botao4">
          <h2>Botão 4</h2>

        <div>
        <button
          onClick={() => mostrarConceito("Props")}
        >
          Ver Props
        </button>

        </div>

        </section>

        <section id="botao5">
          <h2>Botão 5</h2>

        <div>
        <button onClick={aumentar}>
          Aumentar
        </button>
        <button
          onClick={diminuir}
        >
          Diminuir
        </button>

        <p>Contador: {contador}</p>

        </div>    
        </section>

        <section id="botao6">
          <h2>Botão 6</h2>

        <Detalhes />

        </section>

        <section id="botao7">
          <h2>Botão 7</h2>

        <Categorias />

        </section>

        <section id="botao8">
          <h2>Botão 8</h2>
          
          {CORE_CONCEPTS.map((concept) => (
              <button className="botao" key={concept.title} 
              onClick={() => setSelecionado(concept.description)}>
              {concept.title}
          </button>
          ))}
              {selecionado && <p>Selecionaste: {selecionado}</p>}

        </section>

        <section id="botao9">

          <FormularioConteudo />

        </section>

        <section id="botao10">

          <FormularioConteudo1 />

        </section>

        <section id="botao11">

          <FormularioConteudo2 />
        
        </section>

        <section id="botao12">

          <FormularioMultimedia />

        </section>

        <section>

        <button>Botão normal do HTML</button>  
        <button className="botao">Botão 2</button>

        <button className="botao-especial">
          Botão especial
        </button>
        </section>

        <section id="botao13">

          <FormularioSimples />

        </section>

        <section id="botao14">


          <CatalogoMultimedia />

        </section>
        


      </main>
    </>
  );
}

export default App;