// Diretoria e equipe da i4 Brasil, com as mini-bios enviadas pela cliente
// (arquivo "MINI BIOS SITE - i4Brasil.pdf"). Textos copiados como vieram.
// As fotos ficam em src/images/equipe/ (webp, 640 px) e são ligadas pelo nome do arquivo.

const fotos = import.meta.glob('../images/equipe/*.webp', { eager: true, import: 'default' })
const foto = (arquivo) => fotos[`../images/equipe/${arquivo}.webp`]

export const diretoria = [
  {
    nome: 'Gabriel Rocha Gualberto',
    cargo: 'Diretor-Presidente',
    foto: foto('gabriel-rocha'),
    bio: 'Empresário, responsável pela estratégia institucional, governança e articulação com prefeituras, secretarias e órgãos públicos. Tem experiência em estruturação de projetos municipais, acordos de cooperação técnica, PPPs, concessões e licitações. Fundador da Faconi Tecnologia. Em 2026, a i4Brasil foi proponente de sete projetos no Compêndio do 10º Fórum Internacional de PPPs da UNECE.',
  },
  {
    nome: 'Luis Fernando Parma',
    cargo: 'Diretor de Projetos',
    foto: foto('luis-fernando-parma'),
    bio: 'Bacharel em Gestão Pública pela UFMG, MBA em Gestão de Processos (BPM) pelo IBMEC e especialista em Liderança e Inovação pelo MIT. Atuou na Prefeitura de Contagem/MG e gerenciou mais de 50 modelagens de PPPs de Cidades Inteligentes. Certificado em modelagem de PPPs e concessões (CP3P) e responsável técnico por quatro projetos selecionados pela UNECE (ONU).',
  },
  {
    nome: 'Mirelle Brant',
    cargo: 'Diretora Jurídica',
    foto: foto('mirelle-brant'),
    bio: 'Advogada especialista em Direito Público, Administrativo, Licitações e Contratos, formada pela PUC Minas. Tem mais de 3.000 horas técnicas atestadas na estruturação de PPPs e concessões de alto vulto, na assessoria em licitações e na governança junto aos órgãos de controle.',
  },
  {
    nome: 'Felipe Pontes',
    cargo: 'Diretor Administrativo-Financeiro',
    foto: foto('felipe-pontes'),
    bio: 'Empresário e investidor com ampla experiência em gestão empresarial, finanças e desenvolvimento de negócios. Conduz as áreas administrativa e financeira da i4Brasil, com foco em planejamento, sustentabilidade econômico-financeira e gestão de recursos.',
  },
]

export const equipe = [
  {
    nome: 'João Vitor de Moura Rocha',
    area: 'Econômico Financeiro',
    foto: foto('joao-vitor-rocha'),
    bio: 'Graduado em Controladoria e Finanças pela UFMG. Atua na modelagem econômico-financeira de projetos de infraestrutura, com foco em Cidades Inteligentes, análise de reequilíbrio econômico-financeiro e apoio técnico em disputas contratuais de concessões e PPPs.',
  },
  {
    nome: 'Bernardo Ameno Gonçalves',
    area: 'Engenharia',
    foto: foto('bernardo-ameno'),
    bio: 'Engenheiro formado pela PUC Minas, com MBA em Gestão de Projetos pela USP/Esalq. Lidera equipes técnicas na elaboração de diagnósticos, projetos básicos, Termos de Referência e análises de viabilidade técnica, com experiência em infraestrutura para o setor público.',
  },
  {
    nome: 'Gleyson Natalício da Silva',
    area: 'Engenharia',
    foto: foto('gleyson-silva'),
    bio: 'Graduando em Engenharia Elétrica pela PUC Minas. Atua em projetos luminotécnicos, geração distribuída, IoT e videomonitoramento inteligente, além de estudos técnicos e modelagem licitatória de PPPs e concessões.',
  },
  {
    nome: 'Nina Queirolo Lage',
    area: 'Gestão Pública',
    foto: foto('nina-queirolo'),
    bio: 'Formada em Gestão Pública pela UFMG, com experiência em pesquisa, análise de dados e diagnósticos em segurança pública e políticas públicas. Responsável pelo acompanhamento de cronogramas e entregas e pela articulação entre equipes.',
  },
  {
    nome: 'Augusto Cesar Dutra Mol',
    area: 'Gestão Pública',
    foto: foto('augusto-mol'),
    bio: 'Graduando em Gestão Pública pela UFMG. Apoia a Diretoria de Projetos em pesquisas, diagnósticos e elaboração de documentos.',
  },
  {
    nome: 'Maria Clara Pessoa',
    area: 'Jurídico',
    foto: foto('maria-clara-pessoa'),
    bio: 'Bacharel em Direito pela Escola Superior Dom Helder Câmara, com experiência em Direito Notarial e Registral. Integra o Jurídico Institucional da i4Brasil, atuando na elaboração e revisão de contratos, convênios e termos e na pesquisa de legislação e jurisprudência.',
  },
  {
    nome: 'Pedro Henrique Barbosa',
    area: 'Jurídico',
    foto: foto('pedro-henrique-barbosa'),
    bio: 'Graduando em Direito pela PUC Minas. Apoia a Diretoria Jurídica em pesquisas, diagnósticos e elaboração de documentos.',
  },
  {
    nome: 'Luana Oliveira',
    area: 'Jurídico',
    foto: foto('luana-oliveira'),
    bio: 'Advogada formada pela PUC Minas, com pós-graduação em Compliance e Integridade Corporativa. Atua como Verificadora Independente em contratos de concessão, prestando suporte técnico-jurídico ao Poder Concedente na fiscalização, no monitoramento da execução contratual e na identificação de riscos.',
  },
  {
    nome: 'Liliane Campos Araújo',
    area: 'Administração',
    foto: foto('liliane-campos'),
    bio: 'Profissional de PMO, governança e operações com mais de 4 anos de experiência em coordenação de projetos multifuncionais, melhoria de processos e monitoramento de KPIs nos setores público e privado. Tem experiência internacional como voluntária global no PMI.',
  },
  {
    nome: 'Ana Luiza de Souza Braga',
    area: 'Ciências do Estado',
    foto: foto('ana-luiza-braga'),
    bio: 'Graduada em Ciências do Estado pela UFMG, com experiência em gestão, projetos sociais e articulação institucional. Cuida da relação com órgãos públicos, municípios e parceiros. Tem certificação internacional em gestão de projetos de desenvolvimento social (PMD Pro).',
  },
  {
    nome: 'Hannah Costa',
    area: 'Publicidade',
    foto: foto('hannah-costa'),
    bio: 'Graduanda em Publicidade e Propaganda pela UNA Liberdade. Responsável pela comunicação institucional da i4Brasil, com atuação em planejamento de conteúdo, identidade de marca, análise de desempenho e cobertura de eventos.',
  },
]

// Têm foto na pasta enviada, mas não aparecem nas mini-bios (falta nome completo, área e texto):
// Laura (laura.webp), Milla (milla.webp), Matheus (matheus.webp), Maria Luiza Diniz (maria-luiza-diniz.webp).
export const semBio = ['laura', 'milla', 'matheus', 'maria-luiza-diniz']

// Fotos coletivas: diretoria.webp (retrato), diretoria-2.webp (paisagem), onu.webp e onu-2.webp (UNECE).
export const fotosGrupo = {
  diretoriaRetrato: foto('diretoria'),
  diretoriaPaisagem: foto('diretoria-2'),
  onu: foto('onu'),
  onu2: foto('onu-2'),
}
