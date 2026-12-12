/**
 * WNK CORPORATE — CORE SCRIPTS
 * Multilingual Engine (PT/EN), Light/Dark Theme Switcher,
 * Interactive Tabs, Custom Video Controller, Contact Form & UI Micro-interactions.
 */

// ==========================================================================
// 1. DICIONÁRIO DE IDIOMAS (I18N: PORTUGUÊS / ENGLISH)
// ==========================================================================
const translations = {
  pt: {
    // Nav
    "nav.home": "Início",
    "nav.about": "Sobre",
    "nav.services": "Serviços",
    "nav.bts": "BTS",
    "nav.assets": "Ativos",
    "nav.track_record": "Track Record",
    "nav.exterior": "Exterior",
    "nav.video": "Vídeo",
    "nav.clients": "Parceiros",
    "nav.compliance": "Compliance",
    "nav.contact": "Contato",
    "nav.leadership": "Liderança",
    "nav.cta": "Fale Conosco",

    // Hero
    "hero.badge": "Conexão direta com os melhores negócios imobiliários",
    "hero.title": "Estruturação, Fusões e Ativos Corporativos de Alto Padrão",
    "hero.desc": "A WNK Corporate integra corretagem imobiliária especializada, projetos de arquitetura e engenharia financeira em soluções sob medida no Brasil e no exterior.",
    "hero.cta_primary": "Fale com um Especialista",
    "hero.cta_secondary": "Conheça os Serviços",
    "hero.cred_creci": "CRECI 32.390-J",
    "hero.cred_cau": "Arquitetura CAU / CREA",
    "hero.cred_global": "Operações Globais",

    // Manifesto
    "manifesto.label": "Posicionamento Estratégico",
    "manifesto.quote": "“A WNK Corporate é a conexão direta que leva você aos melhores negócios do mercado imobiliário.”",
    "manifesto.desc": "Sua parceira estratégica no mundo dos negócios corporativos. Atuamos com agilidade e máxima eficiência, conectando dos grandes players institucionais aos microempreendedores em múltiplos setores: corporativo, varejo, atacado e agronegócio.",
    "stat.stores": "+100",
    "stat.stores_lbl": "Lojas vendidas",
    "stat.bts": "+80",
    "stat.bts_lbl": "Estruturação de BTS",
    "stat.cities": "+40",
    "stat.cities_lbl": "Cidades com vendas de ativos",
    "stat.m2_sold": "+2 mi",
    "stat.m2_sold_lbl": "m² comercializados",
    "stat.m2_leased": "+1 mi",
    "stat.m2_leased_lbl": "m² locados",
    "stat.slb": "+500 mil",
    "stat.slb_lbl": "Sale and Leaseback",

    // Serviços
    "services.label": "Expertise Multidisciplinar",
    "services.title": "Soluções Integradas de Ponta a Ponta",
    "services.subtitle": "Reunimos corretagem especializada, arquitetura técnica e operações financeiras para destravar o valor máximo de cada patrimônio.",
    "serv1.tag": "Pilar Técnico",
    "serv1.title": "Arquitetura & Viabilidade",
    "serv1.desc": "Desenvolvimento técnico e visão urbanística com registros CAU e CREA, antecipando parâmetros de ocupação e rentabilidade.",
    "serv1.item1": "Desenvolvimento de projetos arquitetônicos e executivos",
    "serv1.item2": "Definição de estudo aprofundado de viabilidade técnica",
    "serv1.item3": "Adequação normativa e parametrização urbana",

    "serv2.tag": "Pilar Comercial",
    "serv2.title": "Real Estate & Sale Leaseback & BTS",
    "serv2.desc": "Estruturação sob medida de grandes ativos, desmobilização de capital e intermediação nos mais sofisticados modelos corporativos.",
    "serv2.item1": "Desenvolvimento de BTS (Build to Suit) com câmaras frias e crossdocking",
    "serv2.item2": "Operações de Sale & Leaseback para liberação de liquidez",
    "serv2.item3": "Valuation e Due Diligence com auditoria completa de ativos",
    "serv2.item4": "Securitização de recebíveis imobiliários & CRI",

    "serv3.tag": "Pilar Estratégico",
    "serv3.title": "Operações Financeiras & M&A",
    "serv3.desc": "Fusões e aquisições com foco em ganho de escala, sinergia de mercado e absorção de concorrência com absoluta confidencialidade.",
    "serv3.item1": "Estruturação completa de M&A (Fusões e Aquisições)",
    "serv3.item2": "Assessoria Buy-Side e Sell-Side especializada",
    "serv3.item3": "Cruzamento de métricas financeiras para valor justo de venda",
    "serv4.tag": "Pilar Estruturação",
    "serv4.title": "Aquisição com Dinheiro e Quotas",
    "serv4.desc": "Desenho e estruturação de operações de aquisição de ativos com pagamento parcial em dinheiro e em quotas (CRI, CRA e Fundos).",
    "serv4.item1": "Cota Única: modalidade sem divisão de séries em CRI, CRA e fundos",
    "serv4.item2": "Cota Subordinada: colchão de proteção (skin in the game) em FIDCs",
    "serv4.item3": "Subordinação e Risco: Sênior (1.ª), Mezanino (2.ª) e Júnior",
    "serv4.details_btn": "Ver Estrutura Completa",
    "quotas.modal_title": "Desenho e Estruturação de Operações de Aquisição de Ativos com Pagamento Parcial em Dinheiro e em Quotas",
    "quotas.u_title": "Tipo de Cotas — Cota Única",
    "quotas.u_p1": "Cota única de investimento é uma modalidade em que um fundo, classe de fundo ou título securitizado (como um CRI ou CRA) possui apenas um único tipo ou classe de cota, sem divisão em séries ou subclasses com regras diferentes de prioridade, risco ou remuneração.",
    "quotas.u_p2": "Na prática, isso significa que todos os investidores que entram nessa emissão ou classe compartilham as mesmas condições básicas.",
    "quotas.u_sub": "Como funciona nos principais contextos:",
    "quotas.u_li1": "Em títulos securitizados (como CRI e CRA): Existe apenas uma série/cota em vez de divisão em séries sênior, mezanino ou subordinada. Todos os investidores recebem a mesma taxa acordada e sofrem os mesmos efeitos em caso de inadimplência ou atraso dos recebíveis.",
    "quotas.u_li2": "Em fundos ou classes de investimento: O fundo ou classe opera com uma única classe de cotas, sem separação entre subclasses com taxas, prazos ou prioridades distintas. O valor de cada cota reflete a divisão do patrimônio líquido da classe pela quantidade de cotas emitidas.",
    "quotas.s_title": "Tipo de Cotas — Cota Subordinada",
    "quotas.s_p1": "A cota subordinada é a classe de cota de um fundo (como os FIDCs) que fica no fim da fila para receber amortizações e resgates, funcionando como colchão de proteção para as demais cotas em troca de maior potencial de retorno.",
    "quotas.s_sub": "Como funciona na prática:",
    "quotas.s_li1": "Ordem de pagamento: Recebe depois das cotas sêniores e mezanino (subordinadas preferenciais), tanto na distribuição de resultados quanto na liquidação do fundo.",
    "quotas.s_li2": "Absorção de perdas: É a primeira a sofrer perdas em casos de inadimplência dos recebíveis ou provisões (PDD), protegendo os cotistas seniores até o limite do seu valor.",
    "quotas.s_li3": "Rentabilidade residual: Em geral, não tem meta fixa de rendimento; o retorno vem do excedente da carteira após custos e pagamento das cotas prioritárias. Se o fundo performa bem, o ganho pode ser alto; se a inadimplência sobe, o prejuízo é grande.",
    "quotas.s_li4": "Alinhamento de interesses: Costuma ficar com o cedente (quem origina os créditos) ou partes ligadas à operação, servindo como \"pele em jogo\" (skin in the game) sobre a qualidade da carteira.",
    "quotas.s_struct": "Estrutura de subordinação e risco:",
    "quotas.t1_title": "Sênior",
    "quotas.t1_p1": "Prioridade de pagamento: 1.ª (maior prioridade).",
    "quotas.t1_p2": "Absorção de perdas: última a sofrer perdas.",
    "quotas.t1_p3": "Perfil de risco/retorno: menor risco e menor retorno relativo.",
    "quotas.t2_title": "Subordinada Mezanino",
    "quotas.t2_p1": "Prioridade de pagamento: 2.ª (após a sênior).",
    "quotas.t2_p2": "Absorção de perdas: intermédia (após a júnior e antes da sênior).",
    "quotas.t2_p3": "Perfil de risco/retorno: risco intermédio e retorno intermédio.",
    "quotas.t3_title": "Subordinada / Júnior",
    "quotas.t3_p1": "Prioridade de pagamento: última (após a sênior e a mezanino).",
    "quotas.t3_p2": "Absorção de perdas: 1.ª a absorver perdas.",
    "quotas.t3_p3": "Perfil de risco/retorno: maior risco e maior potencial de retorno.",

    // BTS
    "bts.label": "Especialidade Institucional",
    "bts.title": "Desenvolvimento BTS (Build to Suit)",
    "bts.desc": "A WNK Corporate, em conjunto com seus parceiros do mercado imobiliário, estrutura e participa de concorrências para viabilizar operações de BTS no Brasil e no Exterior. Criamos ativos na medida exata da operação do cliente.",
    "bts.f1_title": "Concorrências Competitivas",
    "bts.f1_desc": "Participação em disputas e licitações privadas no Brasil e exterior.",
    "bts.f2_title": "Crossdocking & Armazenagem",
    "bts.f2_desc": "Layouts logísticos inteligentes para alta rotatividade de cargas.",
    "bts.f3_title": "Câmaras Frias & Climatização",
    "bts.f3_desc": "Infraestrutura termoisolada para cadeias farmacêuticas e alimentícias.",
    "bts.f4_title": "Contratos Longos 10+10 Anos",
    "bts.f4_desc": "Segurança jurídica e fluxo de caixa contínuo com os melhores players.",
    "bts.badge_title": "Contratos Institucionais 10+10 Anos",
    "bts.badge_sub": "Projetos customizados seguindo os padrões do seu negócio",

    // Vídeo
    "video.label": "Apresentação Oficial",
    "video.title": "WNK Corporate em Movimento",
    "video.subtitle": "Assista ao nosso vídeo institucional e conheça nossa visão de mercado, agilidade e presença em múltiplos segmentos.",

    // Ativos
    "assets.label": "Portfólio Abrangente",
    "assets.title": "Segmentos de Ativos Comercializados",
    "assets.subtitle": "Dos grandes complexos industriais ao varejo capilarizado, atendemos demandas sob medida em mais de 30 categorias patrimoniais.",
    "assets.choose_segment": "Escolha o segmento:",
    "segment.academias": "Academias",
    "segment.aeroportos_hangar": "Aeroportos e Hangar",
    "segment.area_condominio_galpoes": "Área para Condomínio de Galpões",
    "segment.areas_mcmv": "Áreas MCMV",
    "segment.arenas": "Arenas",
    "segment.armazens_alfandegados": "Armazéns alfandegados",
    "segment.bancos_digitais": "Bancos Digitais",
    "segment.bancos_privados": "Bancos Privados",
    "segment.call_center": "Call center",
    "segment.casas_aptos_exterior": "Casas e aptos no exterior",
    "segment.centros_distribuicao": "Centros de distribuição",
    "segment.condominios_logisticos": "Condomínios logísticos",
    "segment.logistica_bts_ecommerce": "Logística & BTS Plataformas de E-Commerce",
    "segment.energia_eolica": "Energia e Parques Eólicos",
    "segment.fazendas_haras": "Fazendas e Haras",
    "segment.fazendas_mineradoras": "Fazendas e Mineradoras",
    "segment.frigorificos": "Frigoríficos (suíno / bovino e aves)",
    "segment.galpoes_retrofit": "Galpões (RETROFIT)",
    "segment.galpoes_refrigerados": "Galpões refrigerados",
    "segment.hidreletricas_pchs": "Hidrelétricas e PCH's",
    "segment.hospitais": "Hospitais",
    "segment.hoteis": "Hotéis",
    "segment.ilhas": "Ilhas",
    "segment.imoveis_exterior": "Imóveis no exterior",
    "segment.papel_celulose": "Indústria de papel e celulose",
    "segment.lojas_big_box": "Lojas Big Box “Tijolo”",
    "segment.lojas_de_rua": "Lojas de rua",
    "segment.lojas_fast_food": "Lojas e fast food",
    "segment.varejo_retail": "Varejo & Retail",
    "segment.ma": "Processo de Fusões e Aquisições (M&A)",
    "segment.office_park": "Office Park",
    "segment.pets": "Pets",
    "segment.portos_sec": "Portos e Portos Secos",
    "segment.pousadas": "Pousadas",
    "segment.power_centers": "Power centers",
    "segment.predio_monousuario": "Prédio monousuário",
    "segment.predios_comerciais": "Prédios comerciais",
    "segment.rede_farmacias": "Rede de farmácias",
    "segment.supermercados_atacarejo": "Redes de Supermercados Atacarejo",
    "segment.ensino_faculdades": "Redes de ensino e faculdades",
    "segment.supermercados_varejistas": "Redes de Supermercados Varejistas",
    "segment.refinaria_petroleo": "Refinaria de petróleo",
    "segment.retrofit": "Retrofit",
    "segment.shopping_centers": "Shopping Centers",
    "segment.strip_malls": "Strip Malls",
    "segment.terminal_portuario": "Terminal Portuário",
    "segment.terrenos_loteamento": "Terrenos & Loteamento",
    "segment.transportadoras": "Transportadoras",
    "segment.usina_etanol": "Usina de Etanol",
    "segment.usina_acucar": "Usina de Açúcar",
    "contact.f_or_wpp_btn": "Conversar pelo WhatsApp (+55 11 95580-5749)",

    // Track Record
    "track.label": "Marcos Históricos & Conquistas",
    "track.title": "Projetos que Marcam Nossa Trajetória",
    "track.subtitle": "Grandes transações e marcos imobiliários estruturados com os principais conglomerados corporativos do país.",
    "track.c1_tag": "Varejo & Shopping Centers • 2009",
    "track.c1_title": "Estruturação de Venda ABB → Grupo Savoy",
    "track.c1_desc": "Estruturação de Venda da ABB para o Grupo Savoy inaugurar em 2009 o Shopping União de Osasco.",
    "track.c1_metric": "Shopping União de Osasco",
    "track.c2_tag": "Logística Triple AAA • 100.000 m²",
    "track.c2_title": "Locação Triple AAA → Grupo Pão de Açúcar (GPA)",
    "track.c2_desc": "Locação de 100.000 M² do Galpão Triple AAA para o GPA em Recife no Complexo CONE SUAPE.",
    "track.c2_metric": "Complexo CONE Suape • Recife / PE",
    "track.c3_tag": "Incorporação & Terrenos Estruturados",
    "track.c3_title": "Venda de Terreno Colgate-Palmolive",
    "track.c3_desc": "Venda de Terreno da Colgate Palmolive para construção do Living Magic Osasco.",
    "track.c3_metric": "Living Magic Osasco • Osasco / SP",
    "track.cta_btn": "Consultar Detalhes no WhatsApp ➔",
    "track.tradition_sub": "Desde 1986 • 40 Anos de Tradição",
    "track.tradition_title": "Estruturamos o Futuro do Mercado Imobiliário — Portfólio 1995 a 2027",
    "track.tradition_badge": "36 Operações Catalogadas",
    "track.f_all": "Todos (37)",
    "track.f_bigbox": "Big Box & Atacarejo",
    "track.f_cd": "Centros de Distribuição",
    "track.f_shopping": "Power Centers & Shoppings",
    "track.f_terreno": "Terrenos & Incorporação",

    // Exterior
    "global.label": "Presença Internacional",
    "global.title": "Imóveis e Oportunidades no Exterior",
    "global.desc": "Portfólio selecionado de casas, lofts e empreendimentos de alto padrão nos principais centros financeiros e destinos turísticos mundiais.",
    "global.p1": "Estados Unidos",
    "global.p2": "França",
    "global.p3": "Portugal",
    "global.p4": "Dubai",
    "global.p5": "Abu Dhabi",
    "global.p6": "Espanha",
    "global.p7": "Uruguai",
    "global.p8": "Argentina",
    "global.card_title": "Casas e Lofts Exclusivos",
    "global.card_sub": "Assessoria integral para aquisição, estruturação e blindagem patrimonial internacional.",

    // Metodologia
    "process.label": "Rigor Operacional",
    "process.title": "Como Conduzimos os Negócios",
    "process.subtitle": "Processo disciplinado que protege o capital dos investidores e acelera a liquidez dos proprietários.",
    "step1.title": "01. Diagnóstico Inicial",
    "step1.desc": "Mapeamento aprofundado dos objetivos da empresa, vocação do imóvel e análise preliminar de viabilidade.",
    "step2.title": "02. Due Diligence",
    "step2.desc": "Auditoria minuciosa das certidões, passivos, contratos e saúde jurídica para blindar a transação.",
    "step3.title": "03. Valuation Preciso",
    "step3.desc": "Cruzamento de dados de mercado para estabelecer o valor justo do ativo ou negócio.",
    "step4.title": "04. Estruturação Técnica",
    "step4.desc": "Projetos de arquitetura, parâmetros urbanísticos e modelagem econômico-financeira sob medida.",
    "step5.title": "05. Negociação Qualificada",
    "step5.desc": "Apresentação sigilosa aos maiores players e condução de concorrências estruturadas.",
    "step6.title": "06. Fechamento & Compliance",
    "step6.desc": "Formalização de contratos de longo prazo com máxima segurança jurídica e ética irrepreensível.",

    // Compliance
    "compliance.label": "Governança & Integridade",
    "compliance.title": "Ética, Transparência & Compliance",
    "compliance.quote": "“Fazer negócios tendo conduta e ética, agindo da melhor forma com o cliente, respeitando a legislação e cumprindo as necessidades de cada órgão público, com seriedade dentro das leis para não haver atos de corrupção, suborno e tentativas de lavagem de dinheiro no mercado imobiliário. Estamos sempre atentos para fazer o negócio com a maior transparência possível.”",
    "compliance.p1": "Transparência Absoluta",
    "compliance.p2": "Anticorrupção & PLD",
    "compliance.p3": "Rigor Regulatório",
    "compliance.p4": "Conformidade Legal",

    // Clientes
    "clients.label": "Histórico de Confiança",
    "clients.title": "Empresas que Confiaram na WNK",
    "clients.subtitle": "Grandes corporações, fundos imobiliários e redes multinacionais com as quais realizamos negócios, concorrências e parcerias.",
    "partners.label": "Ecossistema Corporativo",
    "partners.title": "Empresas Parceiras",
    "partners.subtitle": "Corporações, redes varejistas, operadores logísticos e fundos imobiliários conectados às nossas operações.",
    "clients.mosaic_cta": "Clique para ampliar o mosaico oficial de clientes",

    // Liderança
    "lead.label": "Direção Executiva & Novos Negócios",
    "lead.title": "Liderança com Visão Multidisciplinar",
    "lead.name": "Rodrigo Solla",
    "lead.roles": "Sócio-Proprietário | Head de Novos Negócios | Estruturação de Negócios, Finanças & M&A",
    "lead.bio1": "Com mais de duas décadas de trajetória executiva, atua na liderança das frentes Comercial, Administrativa e de Gestão de Projetos. À frente da unidade de Novos Negócios da WNK Corporate, conduz estudos de viabilidade mercadológica, prospecção e avaliação estratégica de oportunidades de investimento e fusões & aquisições (M&A).",
    "lead.bio2": "É Arquiteto e Designer de Interiores, com especialização em Gestão de Projetos pela Universidade Paulista (UNIP).",
    "lead.creci": "CRECI: 63.893-F",
    "lead.cau": "CAU: A136977-6",
    "lead.crea": "CREA: 260562967-8",
    "lead.unip": "Gestão de Projetos • UNIP",

    // Contato
    "contact.label": "Atendimento Direto",
    "contact.title": "Inicie sua Negociação Conosco",
    "contact.subtitle": "Nossa equipe está pronta para avaliar sua demanda patrimonial com total discrição e velocidade de resposta.",
    "contact.phone_lbl": "WhatsApp / Telefone Direto",
    "contact.email_lbl": "E-mail Corporativo Principal",
    "contact.email_alt_lbl": "E-mail de Apoio",
    "contact.address_lbl": "Cobertura & Atendimento",
    "contact.address_val": "Atendimento em todo o Brasil e no Exterior",
    "contact.form_title": "Solicitar Contato Estratégico",
    "contact.f_name": "Seu Nome Completo",
    "contact.f_company": "Empresa / Organização",
    "contact.f_email": "E-mail Corporativo",
    "contact.f_phone": "WhatsApp / Telefone com DDD",
    "contact.f_interest": "Área de Interesse Principal",
    "contact.f_interest_def": "Selecione a operação desejada...",
    "contact.f_opt_bts": "Desenvolvimento BTS (Build to Suit)",
    "contact.f_opt_mna": "Operações Financeiras & M&A",
    "contact.f_opt_logistics": "Galpões Logísticos / Indústria",
    "contact.f_opt_retail": "Varejo & Comercial",
    "contact.f_opt_global": "Imóveis no Exterior",
    "contact.f_opt_valuation": "Valuation & Due Diligence",
    "contact.f_opt_other": "Outros Segmentos Corporativos",
    "contact.f_msg": "Detalhes da Demanda / Mensagem",
    "contact.f_lgpd": "Concordo com o tratamento dos dados conforme a",
    "contact.f_lgpd_link": "Política de Privacidade (LGPD)",
    "contact.f_submit": "Enviar Mensagem pelo Site",
    "contact.f_or_wpp": "Ou fale diretamente no WhatsApp",

    // Footer
    "footer.desc": "Conexão direta com os melhores negócios do mercado imobiliário corporativo no Brasil e no exterior.",
    "footer.nav_title": "Navegação Rápida",
    "footer.serv_title": "Principais Serviços",
    "footer.legal_title": "Informações Corporativas",
    "footer.legal_razao": "WNK Corporate Gestão de Imóveis",
    "footer.legal_cnpj": "CNPJ: 20.929.539/0001-37",
    "footer.legal_creci": "CRECI: 32.390-J",
    "footer.rights": "Todos os direitos reservados.",
    "footer.privacy": "Política de Privacidade (LGPD)"
  },

  en: {
    // Nav
    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.bts": "BTS",
    "nav.assets": "Asset Classes",
    "nav.track_record": "Track Record",
    "nav.exterior": "Global",
    "nav.video": "Video",
    "nav.clients": "Partners",
    "nav.compliance": "Compliance",
    "nav.contact": "Contact",
    "nav.leadership": "Leadership",
    "nav.cta": "Contact Us",

    // Hero
    "hero.badge": "Direct connection to prime real estate opportunities",
    "hero.title": "Structuring, M&A, and Prime Corporate Real Estate Assets",
    "hero.desc": "WNK Corporate integrates specialized real estate brokerage, architectural design, and financial engineering for institutional players and leading investors across Brazil and worldwide.",
    "hero.cta_primary": "Speak with an Expert",
    "hero.cta_secondary": "Explore Our Services",
    "hero.cred_creci": "CRECI 32.390-J Certified",
    "hero.cred_cau": "Architecture CAU / CREA",
    "hero.cred_global": "Global Transactions",

    // Manifesto
    "manifesto.label": "Strategic Positioning",
    "manifesto.quote": "“WNK Corporate is the direct connection leading you to the highest value real estate opportunities.”",
    "manifesto.desc": "Your strategic partner in commercial real estate. Operating with agile execution and institutional rigor, connecting major corporate players and entrepreneurs across corporate, retail, wholesale, and agribusiness sectors.",
    "stat.stores": "+100",
    "stat.stores_lbl": "Retail Stores Sold",
    "stat.bts": "+80",
    "stat.bts_lbl": "BTS Projects Structured",
    "stat.cities": "+40",
    "stat.cities_lbl": "Cities with Asset Sales",
    "stat.m2_sold": "+2M",
    "stat.m2_sold_lbl": "Sq. Meters Marketed",
    "stat.m2_leased": "+1M",
    "stat.m2_leased_lbl": "Sq. Meters Leased",
    "stat.slb": "+500k",
    "stat.slb_lbl": "Sale & Leaseback",

    // Serviços
    "services.label": "Multidisciplinary Expertise",
    "services.title": "End-to-End Integrated Solutions",
    "services.subtitle": "Bringing together prime brokerage, architectural intelligence, and financial operations to unlock the maximum valuation of every asset.",
    "serv1.tag": "Technical Pillar",
    "serv1.title": "Architecture & Feasibility",
    "serv1.desc": "Technical design and master planning backed by official CAU and CREA credentials, optimizing spatial efficiency and yields.",
    "serv1.item1": "Comprehensive executive and architectural project drafting",
    "serv1.item2": "In-depth economic and technical feasibility analysis",
    "serv1.item3": "Zoning parameterization and urban code compliance",

    "serv2.tag": "Commercial Pillar",
    "serv2.title": "Real Estate & Sale Leaseback & BTS",
    "serv2.desc": "Tailor-made structuring of institutional assets, capital unlocking, and mediation in complex commercial transactions.",
    "serv2.item1": "Build to Suit (BTS) with crossdocking and temperature-controlled cold rooms",
    "serv2.item2": "Sale & Leaseback strategies for corporate liquidity release",
    "serv2.item3": "Rigorous valuation models and full due diligence audits",
    "serv2.item4": "Receivables securitization and real estate debt notes (CRI)",

    "serv3.tag": "Strategic Pillar",
    "serv3.title": "Financial Operations & M&A",
    "serv3.desc": "Mergers and acquisitions driving market consolidation, competitor integration, and diversification under strict non-disclosure.",
    "serv3.item1": "Full-cycle M&A structuring (Mergers & Acquisitions)",
    "serv3.item2": "Specialized Buy-Side and Sell-Side advisory",
    "serv3.item3": "Multi-variable financial modeling for fair market pricing",
    "serv4.tag": "Structuring Pillar",
    "serv4.title": "Cash & Quotas Acquisition",
    "serv4.desc": "Design and structuring of asset acquisition operations with partial payment in cash and quotas (CRI, CRA, and Funds).",
    "serv4.item1": "Single Quota: single class without series split in CRI, CRA, and funds",
    "serv4.item2": "Subordinated Quota: protection buffer (skin in the game) in FIDCs",
    "serv4.item3": "Subordination & Risk: Senior (1st), Mezzanine (2nd), and Junior",
    "serv4.details_btn": "View Full Structure",
    "quotas.modal_title": "Design & Structuring of Asset Acquisition Operations with Partial Payment in Cash and Quotas",
    "quotas.u_title": "Quota Type — Single Quota (Cota Única)",
    "quotas.u_p1": "A single investment quota is a structure in which a fund, fund class, or securitized security (such as a CRI or CRA) has only a single quota class, without division into series or subclasses with different priority, risk, or yield rules.",
    "quotas.u_p2": "In practice, all investors entering that issuance or class share the same baseline terms.",
    "quotas.u_sub": "How it works in key contexts:",
    "quotas.u_li1": "In securitized securities (CRI & CRA): There is only one series/quota instead of senior, mezzanine, or subordinated tranches. All investors receive the same agreed rate and share the same impact in case of receivable defaults or delays.",
    "quotas.u_li2": "In investment funds or classes: The fund operates with a single quota class, without subclasses with distinct rates, maturities, or priorities. Each quota value reflects net equity divided by issued quotas.",
    "quotas.s_title": "Quota Type — Subordinated Quota",
    "quotas.s_p1": "A subordinated quota is a fund share class (such as in FIDCs) that sits at the end of the payment waterfall for amortizations and redemptions, acting as a protective cushion for senior classes in exchange for higher return potential.",
    "quotas.s_sub": "How it works in practice:",
    "quotas.s_li1": "Payment waterfall: Paid after senior and mezzanine quotas, both in yield distributions and fund liquidation.",
    "quotas.s_li2": "Loss absorption: First to absorb losses from receivable defaults or provisions, protecting senior holders up to its capital limit.",
    "quotas.s_li3": "Residual yield: Usually has no fixed return target; returns come from portfolio surplus after costs and priority tranches.",
    "quotas.s_li4": "Alignment of interests: Typically held by the originator or related parties, serving as skin in the game regarding portfolio quality.",
    "quotas.s_struct": "Subordination and risk structure:",
    "quotas.t1_title": "Senior",
    "quotas.t1_p1": "Payment priority: 1st (highest priority).",
    "quotas.t1_p2": "Loss absorption: last to absorb losses.",
    "quotas.t1_p3": "Risk/return profile: lower risk and lower relative return.",
    "quotas.t2_title": "Subordinated Mezzanine",
    "quotas.t2_p1": "Payment priority: 2nd (after senior).",
    "quotas.t2_p2": "Loss absorption: intermediate (after junior, before senior).",
    "quotas.t2_p3": "Risk/return profile: intermediate risk and intermediate return.",
    "quotas.t3_title": "Subordinated / Junior",
    "quotas.t3_p1": "Payment priority: last (after senior and mezzanine).",
    "quotas.t3_p2": "Loss absorption: 1st to absorb losses.",
    "quotas.t3_p3": "Risk/return profile: highest risk and highest return potential.",

    // BTS
    "bts.label": "Institutional Benchmark",
    "bts.title": "BTS Development (Build to Suit)",
    "bts.desc": "WNK Corporate, alongside institutional capital partners, structures and participates in selective bidding tenders to deliver turn-key BTS developments in Brazil and internationally. Tailored to client specifications.",
    "bts.f1_title": "Competitive Procurement",
    "bts.f1_desc": "Participation in private tenders and RFPs across Brazil and global hubs.",
    "bts.f2_title": "Crossdocking Logistics",
    "bts.f2_desc": "Engineered high-throughput sorting layouts for supply chains.",
    "bts.f3_title": "Cold Storage Capabilities",
    "bts.f3_desc": "Thermal-controlled facilities for pharmaceutical and grocery giants.",
    "bts.f4_title": "10+10 Year Long Leases",
    "bts.f4_desc": "Predictable long-term institutional cash flows and legal security.",
    "bts.badge_title": "10+10 Year Institutional Leases",
    "bts.badge_sub": "Custom developments built strictly to your operational blueprint",

    // Vídeo
    "video.label": "Official Showcase",
    "video.title": "WNK Corporate in Action",
    "video.subtitle": "Watch our institutional video and learn about our market agility and multi-sector reach.",

    // Ativos
    "assets.label": "Comprehensive Portfolio",
    "assets.title": "Asset Classes Commercialized",
    "assets.subtitle": "From mega-logistics campuses to prime high-street retail, handling institutional mandates across over 30 asset categories.",
    "assets.choose_segment": "Select Asset Class:",
    "segment.academias": "Gyms & Fitness Chains",
    "segment.aeroportos_hangar": "Airports & Hangars",
    "segment.area_condominio_galpoes": "Land for Warehouse Parks",
    "segment.areas_mcmv": "Affordable Housing Land (MCMV)",
    "segment.arenas": "Arenas & Stadiums",
    "segment.armazens_alfandegados": "Bonded Warehouses",
    "segment.bancos_digitais": "Digital Banks",
    "segment.bancos_privados": "Private Banks",
    "segment.call_center": "Call Centers & BPO",
    "segment.casas_aptos_exterior": "International Houses & Apartments",
    "segment.centros_distribuicao": "Distribution Centers",
    "segment.condominios_logisticos": "Logistics Parks",
    "segment.logistica_bts_ecommerce": "Logistics & BTS E-Commerce Platforms",
    "segment.energia_eolica": "Energy & Wind Farms",
    "segment.fazendas_haras": "Farms & Stud Farms",
    "segment.fazendas_mineradoras": "Farms & Mining Operations",
    "segment.frigorificos": "Cold Meat Processing Plants",
    "segment.galpoes_retrofit": "Warehouse Retrofit",
    "segment.galpoes_refrigerados": "Refrigerated Warehouses",
    "segment.hidreletricas_pchs": "Hydroelectric Plants & SHPs",
    "segment.hospitais": "Hospitals & Healthcare",
    "segment.hoteis": "Hotels & Resorts",
    "segment.ilhas": "Private Islands",
    "segment.imoveis_exterior": "International Real Estate",
    "segment.papel_celulose": "Pulp & Paper Industry",
    "segment.lojas_big_box": "Big Box Brick-and-Mortar Stores",
    "segment.lojas_de_rua": "High Street Retail Stores",
    "segment.lojas_fast_food": "Retail & Fast Food Chains",
    "segment.varejo_retail": "Retail & Urban Yield",
    "segment.ma": "Mergers & Acquisitions Process (M&A)",
    "segment.office_park": "Office Parks",
    "segment.pets": "Pet Retail & Veterinary Hubs",
    "segment.portos_sec": "Ports & Dry Ports",
    "segment.pousadas": "Boutique Inns & Lodges",
    "segment.power_centers": "Power Centers",
    "segment.predio_monousuario": "Single-Tenant Buildings",
    "segment.predios_comerciais": "Commercial Office Buildings",
    "segment.rede_farmacias": "Pharmacy Chains",
    "segment.supermercados_atacarejo": "Cash & Carry Supermarket Chains",
    "segment.ensino_faculdades": "Schools & University Networks",
    "segment.supermercados_varejistas": "Retail Supermarket Chains",
    "segment.refinaria_petroleo": "Oil Refineries",
    "segment.retrofit": "Building Retrofit",
    "segment.shopping_centers": "Shopping Centers",
    "segment.strip_malls": "Strip Malls",
    "segment.terminal_portuario": "Port Terminals",
    "segment.terrenos_loteamento": "Land & Subdivisions",
    "segment.transportadoras": "Freight & Logistics Carriers",
    "segment.usina_etanol": "Ethanol Plants",
    "segment.usina_acucar": "Sugar Mills",
    "contact.f_or_wpp_btn": "Chat on WhatsApp (+55 11 95580-5749)",

    // Track Record
    "track.label": "Historical Milestones & Deals",
    "track.title": "Flagship Projects Defining Our Track Record",
    "track.subtitle": "Major corporate transactions and landmark real estate deals structured with leading national conglomerates.",
    "track.c1_tag": "Retail & Shopping Centers • 2009",
    "track.c1_title": "ABB Sale Structuring → Grupo Savoy",
    "track.c1_desc": "Sale structuring of ABB facilities for Grupo Savoy to inaugurate Shopping União de Osasco in 2009.",
    "track.c1_metric": "Shopping União de Osasco",
    "track.c2_tag": "Triple-AAA Logistics • 100,000 sqm",
    "track.c2_title": "100,000 sqm Triple-AAA Lease → GPA",
    "track.c2_desc": "100,000 sqm Triple-AAA warehouse leasing for GPA in Recife at CONE Suape Complex.",
    "track.c2_metric": "CONE Suape Complex • Recife / PE",
    "track.c3_tag": "Land Banking & Residential Development",
    "track.c3_title": "Colgate-Palmolive Land Transaction",
    "track.c3_desc": "Sale of Colgate-Palmolive strategic land plot for the development of Living Magic Osasco.",
    "track.c3_metric": "Living Magic Osasco • Osasco / SP",
    "track.cta_btn": "Inquire Details on WhatsApp ➔",
    "track.tradition_sub": "Since 1986 • 40 Years of Tradition",
    "track.tradition_title": "Structuring the Future of Real Estate — Portfolio 1995 to 2027",
    "track.tradition_badge": "36 Cataloged Transactions",
    "track.f_all": "All (37)",
    "track.f_bigbox": "Big Box & Cash & Carry",
    "track.f_cd": "Distribution Centers",
    "track.f_shopping": "Power Centers & Malls",
    "track.f_terreno": "Land & Development",

    // Exterior
    "global.label": "Global Reach",
    "global.title": "Prime Real Estate Worldwide",
    "global.desc": "Curated portfolio of prime mansions, lofts, and investments in top global financial hubs and luxury lifestyle markets.",
    "global.p1": "United States",
    "global.p2": "France",
    "global.p3": "Portugal",
    "global.p4": "Dubai",
    "global.p5": "Abu Dhabi",
    "global.p6": "Spain",
    "global.p7": "Uruguay",
    "global.p8": "Argentina",
    "global.card_title": "Exclusive Lofts & Luxury Villas",
    "global.card_sub": "Cross-border advisory for acquisition, structuring, and wealth preservation.",

    // Metodologia
    "process.label": "Operational Discipline",
    "process.title": "Our Execution Methodology",
    "process.subtitle": "A disciplined 6-stage lifecycle safeguarding capital and accelerating deal closings.",
    "step1.title": "01. Initial Diagnosis",
    "step1.desc": "Comprehensive scoping of business objectives, site analysis, and preliminary feasibility.",
    "step2.title": "02. Due Diligence",
    "step2.desc": "Rigorous investigation of legal, financial, and regulatory standing to derisk the deal.",
    "step3.title": "03. Precise Valuation",
    "step3.desc": "Multi-variable comparative modeling establishing justifiable fair asset pricing.",
    "step4.title": "04. Technical Structuring",
    "step4.desc": "Master architectural drafts, zoning approval mapping, and financial pro formas.",
    "step5.title": "05. Qualified Negotiations",
    "step5.desc": "Targeted outreach to top-tier institutional investors through private bid processes.",
    "step6.title": "06. Closing & Compliance",
    "step6.desc": "Contract finalization with bulletproof governance and ethical adherence.",

    // Compliance
    "compliance.label": "Governance & Integrity",
    "compliance.title": "Ethics, Transparency & Compliance",
    "compliance.quote": "“Conducting transactions with the utmost ethics, acting in the best interest of our clients, complying with every public authority and regulatory framework, strictly enforcing anti-bribery, anti-corruption, and anti-money laundering laws. Our commitment is complete transparency in every deal.”",
    "compliance.p1": "Absolute Transparency",
    "compliance.p2": "Anti-Corruption & AML",
    "compliance.p3": "Regulatory Compliance",
    "compliance.p4": "Legal Certainty",

    // Clientes
    "clients.label": "Track Record",
    "clients.title": "Companies That Trusted WNK",
    "clients.subtitle": "Global institutions, real estate investment trusts, and market leaders we have collaborated with.",
    "partners.label": "Corporate Ecosystem",
    "partners.title": "Partner Companies",
    "partners.subtitle": "Corporations, retail chains, logistics operators, and real estate funds connected to our operations.",
    "clients.mosaic_cta": "Click to expand the official corporate client mosaic",

    // Liderança
    "lead.label": "Executive Leadership & New Business",
    "lead.title": "Multidisciplinary Leadership",
    "lead.name": "Rodrigo Solla",
    "lead.roles": "Partner-Owner | Head of New Business | Business Structuring, Finance & M&A",
    "lead.bio1": "With over two decades of executive experience, he leads Commercial, Administrative, and Project Management operations. Heading the New Business unit at WNK Corporate, he oversees market feasibility analyses, origination, and strategic valuation of investment opportunities and mergers & acquisitions (M&A).",
    "lead.bio2": "Architect and Interior Designer, with a specialization in Project Management from Universidade Paulista (UNIP).",
    "lead.creci": "CRECI: 63.893-F",
    "lead.cau": "CAU: A136977-6",
    "lead.crea": "CREA: 260562967-8",
    "lead.unip": "Project Management • UNIP",

    // Contato
    "contact.label": "Direct Advisory",
    "contact.title": "Initiate Your Deal With Us",
    "contact.subtitle": "Our team is prepared to analyze your corporate real estate mandate with full discretion and speed.",
    "contact.phone_lbl": "Direct Phone / WhatsApp",
    "contact.email_lbl": "Primary Corporate E-mail",
    "contact.email_alt_lbl": "Secondary Support E-mail",
    "contact.address_lbl": "Service & Coverage",
    "contact.address_val": "Nationwide & International Service",
    "contact.form_title": "Request Confidential Advisory",
    "contact.f_name": "Full Name",
    "contact.f_company": "Company / Organization",
    "contact.f_email": "Corporate E-mail",
    "contact.f_phone": "Phone / WhatsApp with Country Code",
    "contact.f_interest": "Primary Area of Interest",
    "contact.f_interest_def": "Select transaction type...",
    "contact.f_opt_bts": "Build to Suit (BTS) Development",
    "contact.f_opt_mna": "Financial Operations & M&A",
    "contact.f_opt_logistics": "Logistics & Industrial Warehouses",
    "contact.f_opt_retail": "Retail & Commercial Complexes",
    "contact.f_opt_global": "International Real Estate",
    "contact.f_opt_valuation": "Valuation & Due Diligence",
    "contact.f_opt_other": "Other Corporate Assets",
    "contact.f_msg": "Project Details / Message",
    "contact.f_lgpd": "I agree to the processing of my data according to the",
    "contact.f_lgpd_link": "Privacy Policy (GDPR/LGPD)",
    "contact.f_submit": "Submit Strategic Inquiry",
    "contact.f_or_wpp": "Or message us directly on WhatsApp",

    // Footer
    "footer.desc": "Your direct gateway to the finest commercial real estate opportunities in Brazil and globally.",
    "footer.nav_title": "Quick Links",
    "footer.serv_title": "Key Services",
    "footer.legal_title": "Corporate Information",
    "footer.legal_razao": "WNK Corporate Gestão de Imóveis",
    "footer.legal_cnpj": "CNPJ: 20.929.539/0001-37",
    "footer.legal_creci": "CRECI: 32.390-J",
    "footer.rights": "All rights reserved.",
    "footer.privacy": "Privacy Policy (LGPD)"
  },
  zh: {
    // Nav
    "nav.home": "首页",
    "nav.about": "关于我们",
    "nav.services": "核心服务",
    "nav.bts": "定制开发 (BTS)",
    "nav.assets": "资产类别",
    "nav.track_record": "经典案例",
    "nav.global": "海外地产",
    "nav.video": "企业视频",
    "nav.clients": "合作伙伴",
    "nav.compliance": "合规准则",
    "nav.contact": "联系我们",
    "nav.leadership": "管理团队",
    "nav.cta": "立即咨询",

    // Hero
    "hero.badge": "直通优质商业房地产投资机遇",
    "hero.title": "高端商业地产架构、并购重组与核心资产管理",
    "hero.desc": "WNK Corporate 整合专业房地产经纪、建筑规划设计与金融工程，为巴西及全球机构客户提供定制化解决方案。",
    "hero.cta_primary": "联系专业顾问",
    "hero.cta_secondary": "探索核心服务",
    "hero.cred_creci": "CRECI 32.390-J 认证",
    "hero.cred_cau": "CAU / CREA 建筑资质",
    "hero.cred_global": "全球化业务布局",

    // Manifesto
    "manifesto.label": "战略定位",
    "manifesto.quote": "“WNK Corporate 是您直通房地产市场优质核心交易的桥梁。”",
    "manifesto.desc": "您值得信赖的商业地产战略伙伴。我们以高效敏捷的执行力，连接大型机构投资者、跨国企业与创业者，覆盖办公、零售、批发及农业综合体等多元领域。",
    "stat.stores": "+100",
    "stat.stores_lbl": "已售大型商业门店",
    "stat.bts": "+80",
    "stat.bts_lbl": "BTS 定制项目架构",
    "stat.cities": "+40",
    "stat.cities_lbl": "资产交易覆盖城市",
    "stat.m2_sold": "+200万",
    "stat.m2_sold_lbl": "平方米累计销售面积",
    "stat.m2_leased": "+100万",
    "stat.m2_leased_lbl": "平方米累计租赁面积",
    "stat.slb": "+50万",
    "stat.slb_lbl": "售后回租交易面积",

    // Serviços
    "services.label": "多学科专业实力",
    "services.title": "端到端一体化房地产解决方案",
    "services.subtitle": "融合专业地产经纪、建筑工程可行性与金融结构化服务，全面释放每一项核心资产的长期价值。",
    "serv1.tag": "技术支柱",
    "serv1.title": "建筑规划与可行性研究",
    "serv1.desc": "依托 CAU 和 CREA 注册资质进行技术设计与城市规划评估，提前测算空间利用率与投资回报。",
    "serv1.item1": "建筑方案设计与施工图深化",
    "serv1.item2": "深度技术与经济可行性评估",
    "serv1.item3": "法规合规审核与城市规划参数优化",

    "serv2.tag": "商业支柱",
    "serv2.title": "Real Estate & Sale Leaseback & BTS",
    "serv2.desc": "为大型商业资产提供定制化交易架构、资本盘活及高端企业级不动产中介服务。",
    "serv2.item1": "BTS 定制开发（含冷库与越库转运设施）",
    "serv2.item2": "售后回租（Sale & Leaseback）释放企业现金流",
    "serv2.item3": "严谨的资产估值模型与全流程尽职调查",
    "serv2.item4": "应收账款证券化与房地产债权凭证（CRI）",

    "serv3.tag": "战略支柱",
    "serv3.title": "金融运作与并购 (M&A)",
    "serv3.desc": "以绝对保密为前提，聚焦规模效应、市场协同与行业整合的并购重组顾问服务。",
    "serv3.item1": "全流程并购（M&A）交易架构设计",
    "serv3.item2": "专业买方（Buy-Side）与卖方（Sell-Side）顾问",
    "serv3.item3": "多维财务建模以确定公允市场交易价值",
    "serv4.tag": "架构支柱",
    "serv4.title": "现金与份额组合收购",
    "serv4.desc": "设计并架构部分现金与部分基金/债权份额支付的资产收购方案（CRI、CRA 及各类基金）。",
    "serv4.item1": "单一份额（Cota Única）：CRI、CRA 及基金中不分级的统一份额",
    "serv4.item2": "劣后份额（Cota Subordinada）：FIDC 中的风险缓冲与利益绑定机制",
    "serv4.item3": "分级与风险结构：优先（第一顺位）、夹层（第二顺位）及劣后级",
    "serv4.details_btn": "查看完整结构",
    "quotas.modal_title": "部分现金与部分份额支付的资产收购交易设计与结构化方案",
    "quotas.u_title": "份额类型 — 单一份额（Cota Única）",
    "quotas.u_p1": "单一投资份额是指基金、基金类别或资产证券化产品（如 CRI 或 CRA）仅设单一份额类别，不划分为具有不同优先级、风险或收益规则的子系列。",
    "quotas.u_p2": "在实际运作中，所有参与该期发行或类别的投资者享有相同的基础条件。",
    "quotas.u_sub": "主要应用场景及运作方式：",
    "quotas.u_li1": "资产证券化产品（如 CRI 与 CRA）：仅设单一序列，不区分优先、夹层或劣后级。所有投资者获得相同的约定利率，并在应收账款违约或逾期时承担同等影响。",
    "quotas.u_li2": "投资基金或基金类别：以单一份额类别运作，无不同费率、期限或优先级的子类别。每份净值等于该类别净资产除以已发行份额总数。",
    "quotas.s_title": "份额类型 — 劣后份额（Cota Subordinada）",
    "quotas.s_p1": "劣后份额是基金（如 FIDC）中在摊还与赎回顺位上排在最后的份额类别，作为其他优先级份额的风险保护垫，以换取更高的潜在回报。",
    "quotas.s_sub": "实际运作机制：",
    "quotas.s_li1": "受偿顺位：无论是收益分配还是基金清算，均在优先份额和夹层份额之后受偿。",
    "quotas.s_li2": "损失吸收：当应收账款发生违约或计提坏账准备（PDD）时首先承担损失，在其资本限额内保护优先份额持有人。",
    "quotas.s_li3": "剩余收益：通常不设固定收益目标；回报来自扣除费用与优先级分配后的资产池超额收益。若组合表现良好则收益丰厚，若违约率上升则亏损较大。",
    "quotas.s_li4": "利益绑定：通常由资产原始权益人或关联方持有，作为对底层资产质量的“风险共担”（Skin in the Game）。",
    "quotas.s_struct": "分级与风险结构：",
    "quotas.t1_title": "优先份额（Sênior）",
    "quotas.t1_p1": "受偿优先级：第 1 顺位（最高优先级）。",
    "quotas.t1_p2": "损失吸收：最后承担损失。",
    "quotas.t1_p3": "风险/收益特征：风险最低，相对收益较稳健。",
    "quotas.t2_title": "夹层劣后份额（Mezanino）",
    "quotas.t2_p1": "受偿优先级：第 2 顺位（次于优先份额）。",
    "quotas.t2_p2": "损失吸收：居中（次于初级劣后，先于优先份额）。",
    "quotas.t2_p3": "风险/收益特征：中等风险与中等收益。",
    "quotas.t3_title": "初级劣后份额（Júnior）",
    "quotas.t3_p1": "受偿优先级：最后顺位（次于优先与夹层份额）。",
    "quotas.t3_p2": "损失吸收：第 1 顺位吸收损失。",
    "quotas.t3_p3": "风险/收益特征：最高风险与最高潜在收益。",

    // BTS
    "bts.label": "核心专长",
    "bts.title": "定制开发 BTS (Build to Suit)",
    "bts.desc": "WNK Corporate 联合一线地产合作伙伴，参与巴西及海外 BTS 竞标与开发架构，为企业量身打造完全契合运营需求的专属物业。",
    "bts.f1_title": "竞争性招标竞价",
    "bts.f1_desc": "参与巴西及国际大型企业私有土地与定制项目竞标。",
    "bts.f2_title": "越库转运与智能仓储",
    "bts.f2_desc": "专为高频周转物流打造的高效园区布局。",
    "bts.f3_title": "冷链温控设施",
    "bts.f3_desc": "符合医药与食品冷链标准的恒温隔热专业仓库。",
    "bts.f4_title": "10+10 年长期租约",
    "bts.f4_desc": "与顶级租户签署长期不可撤销合约，保障稳定现金流。",
    "bts.badge_title": "10+10 年机构级长期合约",
    "bts.badge_sub": "依据企业运营标准量身定制开发",

    // Vídeo
    "video.label": "官方宣传片",
    "video.title": "动态视野下的 WNK Corporate",
    "video.subtitle": "观看我们的企业宣传片，了解我们在多领域资产交易中的市场洞察与高效执行力。",

    // Ativos
    "assets.label": "全品类资产布局",
    "assets.title": "核心交易资产类别",
    "assets.subtitle": "从大型工业物流园区到高密度城市零售网点，覆盖超过 30 个商业不动产细分领域。",
    "assets.choose_segment": "选择资产类别：",
    "segment.academias": "健身中心",
    "segment.aeroportos_hangar": "机场与机库",
    "segment.area_condominio_galpoes": "物流仓储园区用地",
    "segment.areas_mcmv": "保障性住房用地 (MCMV)",
    "segment.arenas": "体育场馆与演艺中心",
    "segment.armazens_alfandegados": "保税仓库",
    "segment.bancos_digitais": "数字银行",
    "segment.bancos_privados": "私人银行",
    "segment.call_center": "呼叫中心与 BPO 园区",
    "segment.casas_aptos_exterior": "海外别墅与公寓",
    "segment.centros_distribuicao": "区域配送中心 (CD)",
    "segment.condominios_logisticos": "现代物流园区",
    "segment.logistica_bts_ecommerce": "物流与电商 BTS 平台",
    "segment.energia_eolica": "能源与风力发电场",
    "segment.fazendas_haras": "大型农场与马场",
    "segment.fazendas_mineradoras": "农牧场与矿业资产",
    "segment.frigorificos": "肉类冷链屠宰加工厂",
    "segment.galpoes_retrofit": "仓库翻新改造 (RETROFIT)",
    "segment.galpoes_refrigerados": "冷藏与冷冻仓库",
    "segment.hidreletricas_pchs": "水电站与小型水电 (PCH)",
    "segment.hospitais": "医院与医疗中心",
    "segment.hoteis": "酒店与度假村",
    "segment.ilhas": "私人海岛",
    "segment.imoveis_exterior": "海外不动产",
    "segment.papel_celulose": "纸浆与造纸工业",
    "segment.lojas_big_box": "大型仓储式卖场 (Big Box)",
    "segment.lojas_de_rua": "城市核心临街商铺",
    "segment.lojas_fast_food": "零售与快餐连锁网点",
    "segment.varejo_retail": "商业零售 (Retail)",
    "segment.ma": "并购重组流程 (M&A)",
    "segment.office_park": "商务办公园区 (Office Park)",
    "segment.pets": "宠物连锁零售与医疗中心",
    "segment.portos_sec": "港口与内陆旱港",
    "segment.pousadas": "精品客栈与度假庄园",
    "segment.power_centers": "大型商业综合体 (Power Centers)",
    "segment.predio_monousuario": "独栋企业总部大楼",
    "segment.predios_comerciais": "甲级商业写字楼",
    "segment.rede_farmacias": "连锁药房网点",
    "segment.supermercados_atacarejo": "仓储批发超市连锁 (Atacarejo)",
    "segment.ensino_faculdades": "教育集团与大学校园",
    "segment.supermercados_varejistas": "零售超市连锁",
    "segment.refinaria_petroleo": "石油炼化设施",
    "segment.retrofit": "建筑升级改造 (Retrofit)",
    "segment.shopping_centers": "大型购物中心",
    "segment.strip_malls": "社区商业街区 (Strip Malls)",
    "segment.terminal_portuario": "港口货运码头",
    "segment.terrenos_loteamento": "开发用地与土地分宗",
    "segment.transportadoras": "货运物流与车队基地",
    "segment.usina_etanol": "乙醇燃料工厂",
    "segment.usina_acucar": "大型制糖厂",
    "contact.f_or_wpp_btn": "通过 WhatsApp 直接对话 (+55 11 95580-5749)",

    // Track Record
    "track.label": "历史里程碑与代表案例",
    "track.title": "奠定行业地位的代表性项目",
    "track.subtitle": "与巴西领先企业集团及跨国机构合作完成的标志性地产交易。",
    "track.c1_tag": "零售与购物中心 • 2009",
    "track.c1_title": "ABB 资产出售架构 → Grupo Savoy",
    "track.c1_desc": "为 ABB 与 Grupo Savoy 架构资产出售交易，促成 2009 年奥萨斯库 União 购物中心落成。",
    "track.c1_metric": "Shopping União de Osasco",
    "track.c2_tag": "AAA 级物流 • 100,000 m²",
    "track.c2_title": "AAA 级物流中心租赁 → 巴西糖果集团 (GPA)",
    "track.c2_desc": "在累西腓 CONE SUAPE 物流园为 GPA 达成 100,000 平方米超甲级仓库租赁。",
    "track.c2_metric": "Complexo CONE Suape • 累西腓 / PE",
    "track.c3_tag": "土地开发与结构化出售",
    "track.c3_title": "高露洁棕榄 (Colgate-Palmolive) 土地出售",
    "track.c3_desc": "完成高露洁棕榄工业土地出售交易，用于开发 Living Magic Osasco 住宅项目。",
    "track.c3_metric": "Living Magic Osasco • 奥萨斯库 / SP",
    "track.cta_btn": "通过 WhatsApp 咨询详情 ➔",
    "track.tradition_sub": "始于 1986 年 • 40 年行业积淀",
    "track.tradition_title": "构建房地产未来 — 1995 至 2027 年核心交易档案",
    "track.tradition_badge": "36 项经典交易记录",
    "track.f_all": "全部 (37)",
    "track.f_bigbox": "Big Box 与仓储批发",
    "track.f_cd": "区域配送中心",
    "track.f_shopping": "Power Centers 与购物中心",
    "track.f_terreno": "土地与住宅开发",

    // Exterior
    "global.label": "国际化布局",
    "global.title": "全球高端房产与投资机遇",
    "global.desc": "严选全球金融中心与高端度假胜地的豪宅、Loft 及高净值商业地产项目。",
    "global.p1": "美国",
    "global.p2": "法国",
    "global.p3": "葡萄牙",
    "global.p4": "迪拜",
    "global.p5": "阿布扎比",
    "global.p6": "西班牙",
    "global.p7": "乌拉圭",
    "global.p8": "阿根廷",
    "global.card_title": "全球臻选豪宅与 Loft",
    "global.card_sub": "提供跨境资产购置、架构设计与财富保护全流程顾问服务。",

    // Metodologia
    "process.label": "严谨的执行标准",
    "process.title": "我们的业务推进流程",
    "process.subtitle": "以机构级纪律保障投资者资本安全，并加速业主资产变现。",
    "step1.title": "01. 需求诊断",
    "step1.desc": "深入分析企业战略目标、物业定位及初步技术与财务可行性。",
    "step2.title": "02. 尽职调查",
    "step2.desc": "全面审查产权证照、潜在负债、租约条款与法律合规性。",
    "step3.title": "03. 精准估值",
    "step3.desc": "结合多维市场数据与财务模型，测算资产公允市场价格。",
    "step4.title": "04. 技术架构",
    "step4.desc": "制定建筑规划方案、城市法规适配与定制化金融交易模型。",
    "step5.title": "05. 精准谈判",
    "step5.desc": "向顶级机构买家保密推介并主导竞争性交易谈判。",
    "step6.title": "06. 交割与合规",
    "step6.desc": "以最高法律安全标准完成长期合约签署与最终资产交割。",

    // Compliance
    "compliance.label": "公司治理与诚信",
    "compliance.title": "道德准则、透明度与合规",
    "compliance.quote": "“在商业活动中秉持最高道德与职业操守，以客户最佳利益为先，严格遵守法律法规及各级监管部门要求，杜绝任何腐败、贿赂及洗钱行为，始终以最大透明度推进每一项交易。”",
    "compliance.p1": "绝对透明",
    "compliance.p2": "反腐败与反洗钱 (AML)",
    "compliance.p3": "严格监管合规",
    "compliance.p4": "法律安全保障",

    // Clientes
    "clients.label": "长期信赖",
    "clients.title": "信赖 WNK 的合作企业",
    "clients.subtitle": "与我们开展资产交易、竞标及长期合作的全球机构、房地产基金与行业龙头。",
    "partners.label": "企业生态体系",
    "partners.title": "合作伙伴企业",
    "partners.subtitle": "与我们深度合作的跨国集团、零售连锁、物流运营商及房地产投资基金。",
    "clients.mosaic_cta": "点击放大查看官方合作伙伴名录",

    // Liderança
    "leadership.label": "执行管理层",
    "leadership.title": "执行董事与战略引领",
    "leadership.role": "合伙创始人 & 执行董事",
    "leadership.bio": "拥有数十年高端商业地产与金融结构化经验，主导 WNK Corporate 与全球大型零售集团、物流运营商、跨国企业及机构基金的重大交易，始终坚持绝对透明与精准执行。",
    "leadership.c1": "CRECI 32.390-J",
    "leadership.c2": "CAU / CREA 认证",
    "leadership.c3": "CNPJ 20.929.539/0001-37",

    // Contato
    "contact.label": "直属顾问服务",
    "contact.title": "开启您的商业地产合作",
    "contact.subtitle": "我们的专业团队随时准备以最高保密标准与响应速度评估您的资产需求。",
    "contact.phone_lbl": "直拨电话 / WhatsApp",
    "contact.email_lbl": "主要企业邮箱",
    "contact.email_alt_lbl": "备用联系邮箱",
    "contact.address_lbl": "服务覆盖范围",
    "contact.address_val": "覆盖巴西全境及欧美、中东重点市场",
    "contact.f_title": "提交合作意向",
    "contact.f_name": "您的姓名",
    "contact.f_company": "公司 / 机构名称",
    "contact.f_email": "企业邮箱",
    "contact.f_phone": "电话 / WhatsApp（含国家区号）",
    "contact.f_interest": "主要关注领域",
    "contact.f_interest_def": "请选择交易类型...",
    "contact.f_opt_bts": "定制开发 (BTS)",
    "contact.f_opt_mna": "金融运作与并购 (M&A)",
    "contact.f_opt_logistics": "物流与工业仓储",
    "contact.f_opt_retail": "商业零售与购物中心",
    "contact.f_opt_global": "海外不动产投资",
    "contact.f_opt_valuation": "资产估值与尽职调查",
    "contact.f_opt_other": "其他商业地产资产",
    "contact.f_msg": "项目详情 / 留言",
    "contact.f_lgpd": "我同意按照以下条款处理我的个人数据：",
    "contact.f_lgpd_link": "隐私政策 (LGPD)",
    "contact.f_submit": "发送战略咨询",
    "contact.f_or_wpp": "或直接通过 WhatsApp 联系",

    // Footer
    "footer.desc": "直通巴西及全球优质商业房地产投资机遇的战略桥梁。",
    "footer.nav_title": "快速导航",
    "footer.serv_title": "核心服务",
    "footer.legal_title": "企业资质信息",
    "footer.legal_razao": "WNK Corporate Gestão de Imóveis",
    "footer.legal_cnpj": "CNPJ: 20.929.539/0001-37",
    "footer.legal_creci": "CRECI: 32.390-J",
    "footer.rights": "版权所有。",
    "footer.privacy": "隐私政策 (LGPD)"
  }
};

// ==========================================================================
// 2. DADOS DOS SEGMENTOS DE ATIVOS (6 CATEGORIAS OFICIAIS)
// ==========================================================================
const assetsData = {
  lajes: [
    { icon: "building-2", pt: "Lajes Corporativas Triple A (AAA)", en: "Triple-A Corporate Office Floors", descPt: "Andares em edifícios de altíssimo padrão nos principais eixos econômicos.", descEn: "High-spec corporate floors in premier financial districts." },
    { icon: "briefcase", pt: "Edifícios Corporativos Monousuário", en: "Single-Tenant Corporate HQs", descPt: "Sedes institucionais completas para grandes corporações e multinacionais.", descEn: "Dedicated corporate headquarters and standalone towers." },
    { icon: "building", pt: "Salas Comerciais & Andares Corridos", en: "Executive Suites & Open Space", descPt: "Módulos flexíveis para consultorias, escritórios e empresas de tecnologia.", descEn: "Flexible floorplates for consultancies, tech firms and law offices." },
    { icon: "landmark", pt: "Complexos Financeiros & Centros de Negócios", en: "Financial Complexes & Business Centers", descPt: "Ativos estratégicos integrados a redes bancárias e centros de convenções.", descEn: "Prime assets adjacent to financial districts and corporate services." },
    { icon: "briefcase", pt: "Retrofit de Espaços Corporativos", en: "Corporate Retrofit & Modernization", descPt: "Requalificação completa de edifícios consolidados para novos padrões ESG.", descEn: "Comprehensive upgrades of corporate towers to modern ESG standards." },
    { icon: "building-2", pt: "Sedes Administrativas Sob Medida (BTS)", en: "Tailored Corporate BTS HQs", descPt: "Estruturação sob demanda com contratos atípicos de longo prazo (10 a 20 anos).", descEn: "Custom-built corporate headquarters under long-term leases." }
  ],
  logistico: [
    { icon: "boxes", pt: "Condomínios de Galpões Logísticos", en: "Logistics Warehouse Parks", descPt: "Módulos com pé-direito livre de 12m e alta capacidade de piso (6 ton/m²).", descEn: "Class-A parks with 12m clear height and 6 ton/sqm floor load." },
    { icon: "warehouse", pt: "Centros de Distribuição (CD)", en: "Distribution Centers (CD)", descPt: "Plataformas logísticas para redes de varejo, atacado e comércio eletrônico.", descEn: "Large logistics hubs for e-commerce, retail and wholesale operators." },
    { icon: "boxes", pt: "Galpões Last Mile e Cross-Docking", en: "Last Mile & Cross-Docking Hubs", descPt: "Operações ágeis posicionadas no anel viário das grandes capitais brasileiras.", descEn: "Strategic suburban hubs enabling rapid same-day urban deliveries." },
    { icon: "warehouse", pt: "Portos Secos & Zonas Aduaneiras", en: "Dry Ports & Customs Depots", descPt: "Estruturas alfandegadas e pátios intermodais para importação e exportação.", descEn: "Bonded facilities and intermodal transport terminals." },
    { icon: "boxes", pt: "Câmaras Frias & Galpões Climatizados", en: "Cold Storage & Refrigerated Facilities", descPt: "Instalações especializadas para indústria farmacêutica, vacinas e perecíveis.", descEn: "Temperature-controlled facilities for pharmaceutical and food logistics." },
    { icon: "warehouse", pt: "Plantas Industriais & BTS Especializado", en: "Industrial Manufacturing Plants & BTS", descPt: "Instalações fabris de alta complexidade desenvolvidas sob medida.", descEn: "Specialized industrial facilities built to tenant specifications." }
  ],
  renda_urbana: [
    { icon: "trending-up", pt: "Imóveis de Varejo com Renda Ativa (Yield)", en: "Yield-Generating Retail Assets", descPt: "Ativos locados para operadores de primeira linha com fluxos de dividendos estáveis.", descEn: "Properties leased to blue-chip tenants with predictable dividend cashflows." },
    { icon: "shopping-bag", pt: "Supermercados & Atacarejos de Grande Porte ( Big Box / Tijolo)", en: "Big Box Supermarkets & Cash & Carry ( Big Box / Brick-and-Mortar )", descPt: "Lojas âncora operadas pelas maiores redes atacadistas e supermercadistas.", descEn: "Anchor stores leased to major national retail and cash & carry chains." },
    { icon: "store", pt: "Drogarias & Farmácias de Rede", en: "Pharmacies & Retail Health Hubs", descPt: "Pontos de esquina de altíssimo fluxo nas capitais e cidades polo.", descEn: "High-traffic corner retail units tenanted by national pharmacy chains." },
    { icon: "landmark", pt: "Agências Bancárias Corporativas", en: "Bank Branches & Financial Hubs", descPt: "Imóveis locados para bancos institucionais com contratos de longo prazo.", descEn: "Institutional bank branches backed by investment-grade tenants." },
    { icon: "store", pt: "Postos de Combustíveis & Conveniência", en: "Gas Stations & Convenience Strips", descPt: "Empreendimentos em rodovias e avenidas principais com bandeiras consagradas.", descEn: "Prime petrol stations with convenience retail on major highways." },
    { icon: "building", pt: "Complexos Hospitalares & Clínicas Integradas", en: "Hospitals & Medical Clinics", descPt: "Infraestruturas de saúde especializadas para grupos médicos e operadoras.", descEn: "Healthcare infrastructure tenanted by leading hospital networks." },
    { icon: "briefcase", pt: "Colégios & Campi Universitários", en: "Colleges & University Campuses", descPt: "Ativos educacionais com locatários de relevância e contratos atípicos.", descEn: "Educational campuses tenanted by reputable educational groups." },
    { icon: "trending-up", pt: "Operações de Sale & Leaseback Urbano", en: "Urban Sale & Leaseback Transactions", descPt: "Desmobilização patrimonial estratégica para otimizar o capital de giro.", descEn: "Monetizing corporate real estate to unlock operational working capital." }
  ],
  agro: [
    { icon: "wheat", pt: "Fazendas de Soja, Grãos & Pecuária", en: "Soy, Grain & Cattle Farmlands", descPt: "Propriedades produtivas com solo de alta fertilidade e histórico comprovado.", descEn: "Productive farmlands with high soil quality and proven harvest records." },
    { icon: "warehouse", pt: "Silos & Centros de Armazenamento de Grãos", en: "Grain Storage Terminals & Silos", descPt: "Capacidade estática em polos do Centro-Oeste, Matopiba e Sul do Brasil.", descEn: "Static storage capacity across Brazil's core agricultural corridors." },
    { icon: "boxes", pt: "Plantas Agroindustriais & Frigoríficos", en: "Agro-industrial Plants & Processing Units", descPt: "Estruturas habilitadas para abate, processamento e exportação global.", descEn: "Processing facilities certified for international food export markets." },
    { icon: "trending-up", pt: "Usinas de Bioenergia & Etanol", en: "Bioenergy & Ethanol Facilities", descPt: "Ativos de cogeração de energia a biomassa e destilarias de cana e milho.", descEn: "Biomass cogeneration assets and corn/cane ethanol distilleries." },
    { icon: "wheat", pt: "Terras Produtivas e Imóveis Rurais Estruturados", en: "Prime Productive Land Banks", descPt: "Regularização fundiária, CAR e conformidade ambiental rigorosa.", descEn: "Structured rural assets with complete registry and environmental compliance." },
    { icon: "wheat", pt: "Haras de Elite & Centros Equestres", en: "Elite Stud Farms & Equestrian Centers", descPt: "Infraestrutura de ponta para criação, treinamento e reprodução de cavalos de raça.", descEn: "State-of-the-art infrastructure for elite horse breeding and training." }
  ],
  shopping: [
    { icon: "shopping-cart", pt: "Shopping Centers Regionais & Malls", en: "Regional Shopping Centers & Malls", descPt: "Centros de compras dominantes com mix qualificado de lazer e gastronomia.", descEn: "Dominant retail malls featuring entertainment, dining and national anchors." },
    { icon: "store", pt: "Power Centers & Strip Malls de Conveniência", en: "Power Centers & Neighborhood Strip Malls", descPt: "Formatos abertos de compras rápidas com estacionamento frontal e baixo condomínio.", descEn: "Open-air convenience formats with dedicated parking and low condo fees." },
    { icon: "shopping-bag", pt: "Lojas Âncora e Mega Stores", en: "Anchor Stores & Mega Stores", descPt: "Espaços amplos locados para grandes magazines, livrarias e academias.", descEn: "Large retail premises tenanted by departmental chains and fitness centers." },
    { icon: "store", pt: "Galerias Comerciais & Calçadões Urbanos", en: "Commercial Galleries & Shopping Arcades", descPt: "Pontos comerciais densamente povoados com alta conversão diária.", descEn: "Dense footfall shopping arcades with high retail sales conversion." },
    { icon: "shopping-cart", pt: "Outlets de Desconto & Varejo Promocional", en: "Outlet Malls & Off-Price Retail", descPt: "Empreendimentos em rodovias de acesso com público regional consumidor.", descEn: "Destination highway outlets offering off-price retail shopping." },
    { icon: "store", pt: "Parques Temáticos & Centros de Lazer Integrados", en: "Theme Parks & Integrated Leisure Hubs", descPt: "Destinos turísticos com atrações familiares, cinemas e áreas gastronômicas.", descEn: "Entertainment and tourist centers featuring cinemas and family attractions." }
  ],
  residencial: [
    { icon: "users", pt: "Empreendimentos Multifamily (Renda Residencial)", en: "Multifamily Residential Yield", descPt: "Edifícios residenciais inteiros desenvolvidos para locação com gestão profissional.", descEn: "Entire residential towers designed for professionally managed rental yield." },
    { icon: "users", pt: "Student Housing (Residencial Estudantil)", en: "Student Housing & Co-living", descPt: "Moradias inteligentes projetadas nas proximidades dos maiores polos universitários.", descEn: "Modern purpose-built student accommodations near top university campuses." },
    { icon: "building", pt: "Apartamentos & Condomínios de Alto Padrão", en: "Luxury High-Rise Condominiums", descPt: "Unidades residenciais nos bairros mais nobres com arquitetura autoral.", descEn: "High-end residential developments in prime metropolitan locations." },
    { icon: "home", pt: "Casas em Condomínios Fechados Exclusivos", en: "Gated Community Villas & Mansions", descPt: "Residências de altíssimo padrão com segurança perimetral e lazer completo.", descEn: "Luxury villas in gated communities with 24/7 security and resort amenities." },
    { icon: "home", pt: "Loteamentos e Terrenos para Incorporação", en: "Residential Land Banking & Subdivisions", descPt: "Glebas estruturadas com viabilidade técnica para incorporadoras.", descEn: "Approved master-planned land parcels for residential development." },
    { icon: "building-2", pt: "Lofts & Residências no Exterior", en: "Lofts & Prime International Residences", descPt: "Ativos nos Estados Unidos, Europa e Emirados com assessoria cambial e jurídica.", descEn: "Curated residential assets in the US, Europe and UAE with foreign advisory." }
  ]
};

// ==========================================================================
// 3. INICIALIZAÇÃO DE ESTADO
// ==========================================================================
let currentLang = localStorage.getItem("wnk_lang") || "pt";
let currentTheme = localStorage.getItem("wnk_theme") || "dark";
let currentAssetTab = "academias";

// ==========================================================================
// 4. FUNÇÃO DE IDIOMA
// ==========================================================================
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("wnk_lang", lang);
  document.documentElement.setAttribute("lang", lang === "pt" ? "pt-BR" : lang === "zh" ? "zh-CN" : "en");

  // Atualizar botões de idioma
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  // Atualizar textos com atributo data-i18n
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // Atualizar atributos de placeholder
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    const key = el.getAttribute("data-i18n-ph");
    if (translations[lang] && translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  // Atualizar status do botão de áudio do vídeo
  const audioStatusText = document.getElementById("audioStatusText");
  const video = document.getElementById("instVideo");
  if (audioStatusText && video) {
    audioStatusText.textContent = video.muted
      ? (lang === "pt" ? "Ativar Áudio" : lang === "zh" ? "开启声音" : "Unmute")
      : (lang === "pt" ? "Som Ativo" : lang === "zh" ? "声音已开启" : "Sound On");
  }

  // Renderizar ativos no idioma selecionado
  renderAssets();
  renderTrackPortfolio();
}

// ==========================================================================
// 5. FUNÇÃO DE TEMA (DARK / LIGHT)
// ==========================================================================
function setTheme(theme) {
  currentTheme = theme;
  localStorage.setItem("wnk_theme", theme);
  document.documentElement.setAttribute("data-theme", theme);

  const iconMarkup = theme === "light"
    ? `<path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
  document.querySelectorAll("#themeIcon, .theme-icon-svg").forEach(icon => {
    icon.innerHTML = iconMarkup;
  });
}

// ==========================================================================
// 6. RENDERIZADOR DE ATIVOS
// ==========================================================================
function getAssetIconSvg(icon) {
  switch (icon) {
    case "building":
    case "building-2":
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="9" y1="6" x2="9.01" y2="6"></line><line x1="15" y1="6" x2="15.01" y2="6"></line><line x1="9" y1="10" x2="9.01" y2="10"></line><line x1="15" y1="10" x2="15.01" y2="10"></line><line x1="9" y1="14" x2="9.01" y2="14"></line><line x1="15" y1="14" x2="15.01" y2="14"></line><line x1="9" y1="18" x2="15" y2="18"></line></svg>`;
    case "warehouse":
    case "boxes":
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`;
    case "briefcase":
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`;
    case "shopping-cart":
    case "shopping-bag":
    case "store":
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>`;
    case "wheat":
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 22s5-5 10-5 10 5 10 5"></path><path d="M12 17V2"></path><path d="M12 7c-2 0-4-1.5-4-3s2-2 4-2 4 .5 4 2-2 3-4 3z"></path><path d="M12 12c-2.5 0-5-1.5-5-3s2.5-2 5-2 5 .5 5 2-2.5 3-5 3z"></path></svg>`;
    case "home":
    case "users":
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`;
    case "trending-up":
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>`;
    case "landmark":
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"></line><line x1="6" y1="18" x2="6" y2="11"></line><line x1="10" y1="18" x2="10" y2="11"></line><line x1="14" y1="18" x2="14" y2="11"></line><line x1="18" y1="18" x2="18" y2="11"></line><polygon points="12 2 20 7 4 7"></polygon></svg>`;
    default:
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 6 12 12 16 14"/></svg>`;
  }
}

function renderAssets() {
  const container = document.getElementById("assetsList");
  if (container) container.innerHTML = "";
}


// ==========================================================================
// 6B. PORTFÓLIO COMPLETO TRACK RECORD (36 OPERAÇÕES OFICIAIS 1995 - 2027)
// ==========================================================================
const trackRecordPortfolio = [
  { year: "1995", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Atacadão", titleEn: "Big Box Store – Atacadão", loc: "Vila Maria (Marginal Tietê) / SP", area: "Área Construída: 15.000 m²", partners: "Sollos • Atacadão", img: "assets/images/track_record/p02.jpg" },
  { year: "1995", cat: "cd", catPt: "Centro de Distribuição", catEn: "Distribution Center", titlePt: "Centro de Distribuição – Atacadão", titleEn: "Distribution Center – Atacadão", loc: "Vila Maria (Marginal Tietê) / SP", area: "Área de Terreno: 95.000 m²", partners: "Sollos • Atacadão", img: "assets/images/track_record/p03.jpg" },
  { year: "1997", cat: "terreno", catPt: "Terreno & Incorporação", catEn: "Land & Development", titlePt: "Terreno – Plano 100 / Rossi Residencial (Vida Nova)", titleEn: "Land – Plano 100 / Rossi Residencial (Vida Nova)", loc: "Parque Savoy City / SP", area: "Incorporação Residencial", partners: "Rossi • Sollos • Savoy", img: "assets/images/track_record/p04.jpg" },
  { year: "2006", cat: "terreno", catPt: "Incorporação Alto Padrão", catEn: "Luxury Residential Land", titlePt: "Terreno p/ Incorporação Residencial – Condomínio Villa Natura", titleEn: "High-End Residential Land – Villa Natura Condominium", loc: "Av. Washington Luís, 1.277 – Alto da Boa Vista / SP", area: "Incorporação Residencial de Alto Padrão", partners: "America Properties • Sollos", img: "assets/images/track_record/p05.jpg" },
  { year: "2008", cat: "cd", catPt: "Centro de Distribuição", catEn: "Distribution Center", titlePt: "Centro de Distribuição – Dia% / FedEx / Patrus", titleEn: "Distribution Center – Dia% / FedEx / Patrus", loc: "Guarulhos / SP", area: "Terreno: 123.705 m² • Construída: 46.947 m²", partners: "FedEx • Patrus • Dia% • Rapidão Cometa • Savoy", img: "assets/images/track_record/p06.jpg" },
  { year: "2009", cat: "shopping", catPt: "Shopping Center", catEn: "Shopping Center", titlePt: "Shopping Center União", titleEn: "Shopping Center União", loc: "Osasco / SP", area: "Terreno: 204.000 m² • Construída: 98.000 m²", partners: "Sollos • ABB • Savoy", img: "assets/images/track_record/p07.jpg" },
  { year: "2009", cat: "cd", catPt: "Centro de Distribuição", catEn: "Distribution Center", titlePt: "Centro de Distribuição – Carrefour", titleEn: "Distribution Center – Carrefour", loc: "Itapevi - SP", area: "Plataforma Logística", partners: "Diase • Sollos • Carrefour", img: "assets/images/track_record/p08.jpg" },
  { year: "2012", cat: "bigbox", catPt: "Loja Big Box", catEn: "Big Box Store", titlePt: "Loja Big Box – Cobasi", titleEn: "Big Box Store – Cobasi", loc: "Central Interlagos - SP", area: "Varejo Especializado Pet", partners: "Sollos • Cobasi", img: "assets/images/track_record/p09.jpg" },
  { year: "2014", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Atacadão", titleEn: "Big Box Store – Atacadão", loc: "Alagoinhas - BA", area: "Varejo Atacarejo", partners: "Sollos • Atacadão", img: "assets/images/track_record/p10.jpg" },
  { year: "2014", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Paulista - PE", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p11.jpg" },
  { year: "2014", cat: "cd", catPt: "Centro de Distribuição", catEn: "Distribution Center", titlePt: "Centro de Distribuição – Assaí Atacadista", titleEn: "Distribution Center – Assaí Atacadista", loc: "Paulista - PE", area: "Operação Logística Regional", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p12.jpg" },
  { year: "2015", cat: "shopping", catPt: "Loja Big Box / Shopping", catEn: "Big Box / Shopping Mall", titlePt: "Loja Big Box – C&C Casa e Construção", titleEn: "Big Box Store – C&C Casa e Construção", loc: "Central Plaza Shopping - SP", area: "Varejo Material de Construção", partners: "Sollos • C&C", img: "assets/images/track_record/p13.jpg" },
  { year: "2016", cat: "cd", catPt: "Centro de Distribuição", catEn: "Distribution Center", titlePt: "Centro de Distribuição – CONE / GPA", titleEn: "Distribution Center – CONE / GPA", loc: "Cabo de Santo Agostinho - PE", area: "Terreno: 303.000 m² • Construída: 109.359 m²", partners: "CONE • Sollos • GPA", img: "assets/images/track_record/p14.jpg" },
  { year: "2016", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Lauro de Freitas - BA", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p15.jpg" },
  { year: "2018", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Camaçari - BA", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p16.jpg" },
  { year: "2018", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Golf Club Salvador - BA", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p17.jpg" },
  { year: "2018", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Jaraguá / Parada de Taipas - SP", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p18.jpg" },
  { year: "2018", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Benfica / Sabão Rio - RJ", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p19.jpg" },
  { year: "2018", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Balas Juquinha / Santo André - SP", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p20.jpg" },
  { year: "2019", cat: "shopping", catPt: "Power Center", catEn: "Power Center", titlePt: "Power Center – Assaí + Obramax", titleEn: "Power Center – Assaí + Obramax", loc: "Praia Grande / SP", area: "Complexo Varejo & Atacado", partners: "Sollos • Obramax • Assaí", img: "assets/images/track_record/p21.jpg" },
  { year: "2019", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Mesquita (Rio Dutra) - RJ", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p22.jpg" },
  { year: "2021", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Recife (Imbiribeira) - PE", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p23.jpg" },
  { year: "2021", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Nova Iguaçu – Via Light - RJ", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p24.jpg" },
  { year: "2021", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "São Gonçalo (Porto Velho) - RJ", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p25.jpg" },
  { year: "2021", cat: "bigbox", catPt: "Big Box Construção", catEn: "Big Box Construction", titlePt: "Loja Big Box – Obramax", titleEn: "Big Box Store – Obramax", loc: "Mesquita - RJ", area: "Atacado de Construção", partners: "Sollos • Obramax", img: "assets/images/track_record/p26.jpg" },
  { year: "2021", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Dom Atacadista", titleEn: "Big Box Store – Dom Atacadista", loc: "Inhaúma - RJ", area: "Varejo Atacarejo", partners: "Sollos • Dom Atacadista", img: "assets/images/track_record/p27.jpg" },
  { year: "2021", cat: "terreno", catPt: "Terreno Expansão", catEn: "Expansion Land", titlePt: "Terreno Vizinho SH Central Plaza (Expansão)", titleEn: "Adjacent Land to Central Plaza Mall (Expansion)", loc: "Ipiranga – SP", area: "Área de Terreno: 56.370 m²", partners: "ACIL • Sollos • Savoy", img: "assets/images/track_record/p28.jpg" },
  { year: "Marco", cat: "terreno", catPt: "Terrenos & Incorporação", catEn: "Land & Development", titlePt: "Venda de Terreno Colgate-Palmolive (Living Magic Osasco)", titleEn: "Colgate-Palmolive Land Sale (Living Magic Osasco)", loc: "Osasco / SP", area: "Incorporação Residencial • Terrenos Estruturados", partners: "Colgate-Palmolive • Living", img: "assets/images/track_record_colgate_living_magic.jpg" },
  { year: "2022", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Araruama - RJ", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p29.jpg" },
  { year: "2023", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Macaé - RJ", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p30.jpg" },
  { year: "2023", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Bangu - RJ", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p31.jpg" },
  { year: "2023", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Duque de Caxias - RJ", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p32.jpg" },
  { year: "2023", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Olinda - PE", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p33.jpg" },
  { year: "2023", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Dom Atacadista", titleEn: "Big Box Store – Dom Atacadista", loc: "Duque de Caxias - RJ", area: "Varejo Atacarejo", partners: "Sollos • Dom Atacadista", img: "assets/images/track_record/p34.jpg" },
  { year: "2024", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Guarujá - SP", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "assets/images/track_record/p35.jpg" },
  { year: "2025", cat: "bigbox", catPt: "Big Box Construção", catEn: "Big Box Construction", titlePt: "Loja Big Box – Obramax", titleEn: "Big Box Store – Obramax", loc: "São Gonçalo - RJ", area: "Atacado de Construção", partners: "Sollos • Obramax", img: "assets/images/track_record/p36.jpg" },
  { year: "2027", cat: "bigbox", catPt: "Big Box Construção", catEn: "Big Box Construction", titlePt: "Loja Big Box – Obramax", titleEn: "Big Box Store – Obramax", loc: "Rodoanel / Carapicuíba - SP", area: "Atacado de Construção", partners: "Sollos • Obramax", img: "assets/images/track_record/p37.jpg" }
];

let currentTrackFilter = "all";

function renderTrackPortfolio() {
  const grid = document.getElementById("trackPortfolioGrid");
  if (!grid) return;

  const items = currentTrackFilter === "all"
    ? trackRecordPortfolio
    : trackRecordPortfolio.filter(i => i.cat === currentTrackFilter);

  grid.innerHTML = "";
  items.forEach(item => {
    const title = currentLang === "en" ? item.titleEn : item.titlePt;
    const cat = currentLang === "en" ? item.catEn : item.catPt;
    const ctaText = currentLang === "en" ? "Details ➔" : currentLang === "zh" ? "详情 ➔" : "Detalhes ➔";
    const msg = currentLang === "pt"
      ? `Olá! Gostaria de mais informações sobre a operação ${item.titlePt} (${item.loc} - ${item.year}).`
      : currentLang === "zh"
      ? `您好！我想了解有关 ${item.titleEn} (${item.loc} - ${item.year}) 项目的更多信息。`
      : `Hello! I would like more information about ${item.titleEn} (${item.loc} - ${item.year}).`;
    const wppUrl = `https://api.whatsapp.com/send?phone=5511955805749&text=${encodeURIComponent(msg)}`;

    const card = document.createElement("article");
    card.className = "track-mini-card";
    card.innerHTML = `
      <div class="track-mini-img">
        <img src="${item.img}" alt="${title} - ${item.loc}" loading="lazy">
        <span class="track-mini-year">${item.year}</span>
        <span class="track-mini-cat">${cat}</span>
      </div>
      <div class="track-mini-body">
        <h4 class="track-mini-title">${title}</h4>
        <div class="track-mini-loc">${item.loc}</div>
        <div class="track-mini-area">${item.area}</div>
        <div class="track-mini-footer">
          <span class="track-mini-partners">${item.partners}</span>
          <a href="${wppUrl}" target="_blank" rel="noopener noreferrer" class="track-mini-link">${ctaText}</a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ==========================================================================
// 7. TOAST NOTIFICATION
// ==========================================================================
function showToast(msg) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast-msg";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
}

// ==========================================================================
// 8. DOM CONTENT LOADED HANDLERS
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Inicializar Tema e Idioma
  setTheme(currentTheme);
  setLanguage(currentLang);

  // Alternador de Idioma
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      setLanguage(btn.dataset.lang);
    });
  });

  // Alternador de Tema
  document.querySelectorAll(".theme-toggle-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      setTheme(nextTheme);
    });
  });

  // Header Scroll
  const header = document.querySelector(".header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Menu Mobile
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("open");
    });

    navMenu.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("open");
      });
    });
  }

  // Seleção de Segmentos (Barra conforme Imagem de Referência)
  const segmentBtns = document.querySelectorAll(".segment-tab-btn");
  segmentBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      segmentBtns.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      currentAssetTab = btn.dataset.segment;
      renderAssets();
    });
  });

  // Controles de Vídeo (Autoplay contínuo em Loop e Áudio inicialmente mudo)
  const video = document.getElementById("instVideo");
  const playBtn = document.getElementById("videoPlayBtn");
  const audioBtn = document.getElementById("videoAudioBtn");
  const audioStatusText = document.getElementById("audioStatusText");

  if (video) {
    video.muted = true;
    video.loop = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(err => {
        console.log("Autoplay silencioso aguardando interação:", err);
      });
    }

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (video.paused) {
          video.play();
          playBtn.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
        } else {
          video.pause();
          playBtn.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
        }
      });

      video.addEventListener("play", () => {
        playBtn.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
      });

      video.addEventListener("pause", () => {
        playBtn.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
      });
    }

    if (audioBtn) {
      function syncAudioButton() {
        if (video.muted) {
          audioBtn.innerHTML = `
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M11 5L6 9H2v6h4l5 4V5z"/>
              <line x1="23" y1="9" x2="17" y2="15"/>
              <line x1="17" y1="9" x2="23" y2="15"/>
            </svg>
            <span id="audioStatusText">${currentLang === "pt" ? "Ativar Áudio" : currentLang === "zh" ? "开启声音" : "Unmute"}</span>
          `;
          audioBtn.setAttribute("title", currentLang === "pt" ? "Ativar áudio" : "Unmute audio");
        } else {
          audioBtn.innerHTML = `
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            </svg>
            <span id="audioStatusText">${currentLang === "pt" ? "Som Ativo" : currentLang === "zh" ? "声音已开启" : "Sound On"}</span>
          `;
          audioBtn.setAttribute("title", currentLang === "pt" ? "Silenciar áudio" : "Mute audio");
        }
      }

      audioBtn.addEventListener("click", () => {
        video.muted = !video.muted;
        syncAudioButton();
      });
    }
  }

  // Formulário de Contato
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("formName").value.trim();
      const company = document.getElementById("formCompany").value.trim();
      const email = document.getElementById("formEmail").value.trim();
      const phone = document.getElementById("formPhone").value.trim();
      const interest = document.getElementById("formInterest").value;
      const message = document.getElementById("formMessage").value.trim();
      const lgpd = document.getElementById("formLgpd").checked;

      if (!lgpd) {
        alert(currentLang === "pt" ? "Por favor aceite os termos de privacidade para continuar." : currentLang === "zh" ? "请先同意隐私政策条款后再继续。" : "Please agree to the privacy policy to continue.");
        return;
      }

      // Preparar mensagem estruturada para WhatsApp
      const interestTopic = interest || (currentLang === "pt" ? "as soluções corporativas da WNK Corporate" : "WNK Corporate solutions");
      const wppText = currentLang === "pt"
        ? `Olá! Gostaria de mais informações sobre ${interestTopic}.\n\n*Nome:* ${name}\n*Empresa:* ${company || 'Particular'}\n*E-mail:* ${email}\n*Telefone:* ${phone}\n*Detalhes:* ${message}`
        : `Hello! I would like more information about ${interestTopic}.\n\n*Name:* ${name}\n*Company:* ${company || 'Individual'}\n*Email:* ${email}\n*Phone:* ${phone}\n*Details:* ${message}`;

      const whatsappUrl = `https://api.whatsapp.com/send?phone=5511955805749&text=${encodeURIComponent(wppText)}`;

      // Feedback ao usuário
      showToast(
        currentLang === "pt"
          ? "Obrigado! Redirecionando para o WhatsApp oficial (+55 11 95580-5749)..."
          : "Thank you! Redirecting to official WhatsApp (+55 11 95580-5749)..."
      );

      // Redireciona para o WhatsApp oficial
      window.open(whatsappUrl, "_blank");

      // Limpar formulário
      contactForm.reset();
    });
  }


  // Filtros do Portfólio Completo Track Record
  document.querySelectorAll(".track-filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".track-filter-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentTrackFilter = btn.dataset.trackFilter || "all";
      renderTrackPortfolio();
    });
  });

  // Carrossel Horizontal Sequencial de Logotipos (Empresas Parceiras)
  const partnerLogosTrack = document.getElementById("partnerLogosTrack");
  if (partnerLogosTrack) {
    const totalLogos = 121;
    const fragment = document.createDocumentFragment();
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 1; i <= totalLogos; i++) {
        const num = String(i).padStart(3, "0");
        const card = document.createElement("div");
        card.className = "partner-logo-card";
        if (pass === 1) card.setAttribute("aria-hidden", "true");
        card.innerHTML = `<img src="assets/images/partners/logo_${num}.jpg" alt="Empresa Parceira ${i}" loading="lazy">`;
        fragment.appendChild(card);
      }
    }
    partnerLogosTrack.appendChild(fragment);
  }

  // Modal de Estruturação de Quotas (4º Pilar)
  const quotasModal = document.getElementById("quotasModal");
  const openQuotasBtn = document.getElementById("openQuotasModalBtn");
  const closeQuotasBtn = document.getElementById("closeQuotasModalBtn");
  if (quotasModal && openQuotasBtn) {
    openQuotasBtn.addEventListener("click", () => {
      quotasModal.classList.add("open");
      document.body.style.overflow = "hidden";
    });
    if (closeQuotasBtn) {
      closeQuotasBtn.addEventListener("click", () => {
        quotasModal.classList.remove("open");
        document.body.style.overflow = "";
      });
    }
    quotasModal.addEventListener("click", (e) => {
      if (e.target === quotasModal) {
        quotasModal.classList.remove("open");
        document.body.style.overflow = "";
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && quotasModal.classList.contains("open")) {
        quotasModal.classList.remove("open");
        document.body.style.overflow = "";
      }
    });
  }
});
