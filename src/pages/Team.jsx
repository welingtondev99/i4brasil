import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import TitleSection from '../components/TitleSection'
import { diretoria, equipe, fotosGrupo } from '../data/equipe'
import '../components/equipePage.css'

// Cartão de uma pessoa: foto, cargo/área, nome e mini-bio. O perfil completo fica no pop-up.
// O nome é o botão; a área clicável cobre o cartão inteiro.
const Pessoa = ({ pessoa, detalhe, destaque, aoAbrir }) => (
  <article className={`pessoa ${destaque ? 'pessoa--destaque' : ''}`}>
    <span className="pessoaFoto">
      <img src={pessoa.foto} alt="" loading="lazy" width="640" height="640" />
    </span>
    <div className="pessoaTexto">
      <span className="pessoaDetalhe">{detalhe}</span>
      <h4>
        <button type="button" className="pessoaAbrir" aria-haspopup="dialog" onClick={() => aoAbrir(pessoa, detalhe)}>
          {pessoa.nome}
        </button>
      </h4>
    </div>
    <p className="pessoaBio">{pessoa.bio}</p>
    <span className="pessoaMais" aria-hidden="true">Clique para saber mais</span>
  </article>
)

// Pop-up do site com o perfil completo. Usa <dialog>: fica sobre a página,
// escurece o fundo, prende o foco e fecha com Esc, com o botão ou clicando fora.
// PROTÓTIPO: os trechos marcados como "exemplo" são provisórios até a cliente mandar o conteúdo.
const Perfil = ({ pessoa, detalhe, aoFechar }) => {
  const dialogo = useRef(null)

  useEffect(() => {
    const el = dialogo.current
    if (!el.open) el.showModal()
    // trava a rolagem da página enquanto o pop-up está aberto
    const raiz = document.documentElement
    const anterior = raiz.style.overflow
    raiz.style.overflow = 'hidden'
    // ao desmontar, o <dialog> sai da página junto; não chamar close() aqui,
    // senão o evento "close" dispara de novo e fecha o pop-up seguinte
    return () => {
      raiz.style.overflow = anterior
    }
  }, [])

  // Clique no fundo escuro (fora da caixa) fecha
  const aoClicar = (e) => {
    if (e.target === dialogo.current) aoFechar()
  }

  return (
    <dialog
      ref={dialogo}
      className="perfil"
      aria-labelledby="perfil-titulo"
      onClose={aoFechar}
      onClick={aoClicar}
    >
      <div className="perfilCaixa">
        <button type="button" className="perfilFechar" onClick={aoFechar} aria-label="Fechar perfil">
          <span aria-hidden="true">×</span>
        </button>

        <div className="perfilLado">
          <img className="perfilFoto" src={pessoa.foto} alt={`Foto de ${pessoa.nome}`} />
        </div>

        <div className="perfilTexto">
          <span className="pessoaDetalhe">{detalhe}</span>
          <h4 id="perfil-titulo">{pessoa.nome}</h4>

          <p className="perfilBio">{pessoa.bio}</p>

          <p className="perfilExemplo">
            <strong>Trajetória (exemplo).</strong> Aqui entra a descrição completa de {pessoa.nome.split(' ')[0]}:
            a história profissional, os principais projetos conduzidos na i4 Brasil e a forma como contribui
            para a entrega de cada contrato.
          </p>

          <dl className="perfilFicha">
            <div>
              <dt>Formação (exemplo)</dt>
              <dd>Graduação, pós-graduação e certificações.</dd>
            </div>
            <div>
              <dt>Atuação (exemplo)</dt>
              <dd>PPPs, concessões e Cidades Inteligentes.</dd>
            </div>
            <div>
              <dt>Projetos em destaque (exemplo)</dt>
              <dd>Lista dos projetos de que participou.</dd>
            </div>
          </dl>
        </div>
      </div>
    </dialog>
  )
}

const Team = () => {
  const { hash } = useLocation()
  // Quem está aberto no pop-up: { pessoa, detalhe }
  const [aberto, setAberto] = useState(null)
  const botaoOrigem = useRef(null)

  // Vindo do menu (/equipe#diretoria ou #corpo-tecnico), rola até a seção
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [hash])

  const abrir = (pessoa, detalhe) => {
    botaoOrigem.current = document.activeElement
    setAberto({ pessoa, detalhe })
  }

  // Ao fechar, devolve o foco ao cartão que abriu o pop-up
  const fechar = () => {
    setAberto(null)
    botaoOrigem.current?.focus?.()
  }

  return (
    <>
      <Header />
      <main className="paginaInterna paginaEquipe">
        <div className="containerPagesText">
          <TitleSection title="Quem conduz os projetos da i4." />
          <p className="equipeIntro">
            {diretoria.length} diretores e {equipe.length} especialistas em finanças, engenharia, gestão pública, direito, administração e comunicação. Em 2026, a i4 foi proponente de sete projetos no Compêndio do 10º Fórum Internacional de PPPs da UNECE.
          </p>

          <section id="diretoria" className="equipeSecao">
            <div className="equipeLateral">
              <div className="equipeCabeca">
                <h3>Diretoria executiva</h3>
                <span className="equipeContagem">{diretoria.length} pessoas</span>
              </div>
              <p className="equipeIntro">
                A diretoria reúne mais de 50 modelagens de PPPs de Cidades Inteligentes e mais de 3.000 horas técnicas atestadas em PPPs e concessões de alto vulto.
              </p>
              <img
                className="equipeFotoGrupo"
                src={fotosGrupo.diretoriaPaisagem}
                alt="Diretoria executiva da i4 Brasil"
                loading="lazy"
              />
            </div>
            <div className="pessoasGrade pessoasGrade--diretoria">
              {diretoria.map((p) => (
                <Pessoa key={p.nome} pessoa={p} detalhe={p.cargo} destaque aoAbrir={abrir} />
              ))}
            </div>
          </section>

          <section id="corpo-tecnico" className="equipeSecao">
            <div className="equipeLateral">
              <div className="equipeCabeca">
                <h3>Corpo técnico</h3>
                <span className="equipeContagem">{equipe.length} pessoas</span>
              </div>
              <p className="equipeIntro">
                Finanças, engenharia, gestão pública, direito, administração e comunicação trabalham juntas em cada projeto, da modelagem ao acompanhamento do contrato.
              </p>
            </div>
            <div className="pessoasGrade">
              {equipe.map((p) => (
                <Pessoa key={p.nome} pessoa={p} detalhe={p.area} aoAbrir={abrir} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />

      {aberto && <Perfil pessoa={aberto.pessoa} detalhe={aberto.detalhe} aoFechar={fechar} />}
    </>
  )
}

export default Team
