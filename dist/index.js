var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// shared/schema.ts
var schema_exports = {};
__export(schema_exports, {
  chatSessions: () => chatSessions,
  createLeadSchema: () => createLeadSchema,
  demos: () => demos,
  emailCampaigns: () => emailCampaigns,
  emailTemplates: () => emailTemplates,
  formularioCliente: () => formularioCliente,
  formularioPersonalizado: () => formularioPersonalizado,
  insertChatSessionSchema: () => insertChatSessionSchema,
  insertDemoSchema: () => insertDemoSchema,
  insertEmailCampaignSchema: () => insertEmailCampaignSchema,
  insertEmailTemplateSchema: () => insertEmailTemplateSchema,
  insertFormularioClienteSchema: () => insertFormularioClienteSchema,
  insertFormularioPersonalizadoSchema: () => insertFormularioPersonalizadoSchema,
  insertLeadSchema: () => insertLeadSchema,
  insertOnboardingSurveySchema: () => insertOnboardingSurveySchema,
  insertPagamentoRecusadoSchema: () => insertPagamentoRecusadoSchema,
  insertReuniaoProspectoSchema: () => insertReuniaoProspectoSchema,
  insertScheduledEmailSchema: () => insertScheduledEmailSchema,
  insertSubscriptionSchema: () => insertSubscriptionSchema,
  insertUserSchema: () => insertUserSchema,
  leads: () => leads,
  onboardingSurveys: () => onboardingSurveys,
  pagamentoRecusado: () => pagamentoRecusado,
  reuniaoProspecto: () => reuniaoProspecto,
  scheduledEmails: () => scheduledEmails,
  subscriptions: () => subscriptions,
  users: () => users
});
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, decimal, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
var users, leads, chatSessions, demos, subscriptions, emailTemplates, emailCampaigns, scheduledEmails, onboardingSurveys, formularioPersonalizado, reuniaoProspecto, pagamentoRecusado, formularioCliente, insertUserSchema, createLeadSchema, insertLeadSchema, insertChatSessionSchema, insertDemoSchema, insertSubscriptionSchema, insertEmailTemplateSchema, insertEmailCampaignSchema, insertScheduledEmailSchema, insertOnboardingSurveySchema, insertFormularioPersonalizadoSchema, insertPagamentoRecusadoSchema, insertReuniaoProspectoSchema, insertFormularioClienteSchema;
var init_schema = __esm({
  "shared/schema.ts"() {
    "use strict";
    users = pgTable("users", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      username: text("username").notNull().unique(),
      password: text("password").notNull(),
      email: text("email").notNull().unique(),
      stripeCustomerId: text("stripe_customer_id"),
      stripeSubscriptionId: text("stripe_subscription_id"),
      createdAt: timestamp("created_at").default(sql`now()`).notNull()
    });
    leads = pgTable("leads", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      name: text("name").notNull(),
      email: text("email").notNull(),
      phone: text("phone").notNull(),
      company: text("company").notNull(),
      companySize: text("company_size").notNull(),
      revenue: text("revenue").notNull(),
      leadsVolume: text("leads_volume").notNull(),
      painPoint: text("pain_point").notNull(),
      timeline: text("timeline").notNull(),
      score: integer("score").notNull(),
      roiData: jsonb("roi_data"),
      status: text("status").default("new").notNull(),
      lgpdConsent: boolean("lgpd_consent").notNull(),
      lgpdConsentDate: timestamp("lgpd_consent_date").notNull(),
      createdAt: timestamp("created_at").default(sql`now()`).notNull()
    });
    chatSessions = pgTable("chat_sessions", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      leadId: varchar("lead_id").references(() => leads.id),
      messages: jsonb("messages").notNull(),
      status: text("status").default("active").notNull(),
      createdAt: timestamp("created_at").default(sql`now()`).notNull()
    });
    demos = pgTable("demos", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      leadId: varchar("lead_id").references(() => leads.id),
      scheduledDate: timestamp("scheduled_date").notNull(),
      status: text("status").default("scheduled").notNull(),
      notes: text("notes"),
      createdAt: timestamp("created_at").default(sql`now()`).notNull()
    });
    subscriptions = pgTable("subscriptions", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      userId: varchar("user_id").references(() => users.id).notNull(),
      plan: text("plan").notNull(),
      status: text("status").notNull(),
      amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
      billingCycle: text("billing_cycle").notNull(),
      createdAt: timestamp("created_at").default(sql`now()`).notNull()
    });
    emailTemplates = pgTable("email_templates", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      name: text("name").notNull(),
      subject: text("subject").notNull(),
      htmlContent: text("html_content").notNull(),
      textContent: text("text_content").notNull(),
      templateType: text("template_type").notNull(),
      // welcome, case_study, educational, roi, testimonials, special_offer, last_chance
      delayDays: integer("delay_days").notNull(),
      isActive: boolean("is_active").default(true).notNull(),
      createdAt: timestamp("created_at").default(sql`now()`).notNull()
    });
    emailCampaigns = pgTable("email_campaigns", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      leadId: varchar("lead_id").references(() => leads.id).notNull(),
      status: text("status").default("active").notNull(),
      // active, paused, completed, cancelled
      startedAt: timestamp("started_at").default(sql`now()`).notNull(),
      completedAt: timestamp("completed_at"),
      totalEmails: integer("total_emails").default(7).notNull(),
      emailsSent: integer("emails_sent").default(0).notNull(),
      emailsOpened: integer("emails_opened").default(0).notNull(),
      emailsClicked: integer("emails_clicked").default(0).notNull(),
      createdAt: timestamp("created_at").default(sql`now()`).notNull()
    });
    scheduledEmails = pgTable("scheduled_emails", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      campaignId: varchar("campaign_id").references(() => emailCampaigns.id).notNull(),
      leadId: varchar("lead_id").references(() => leads.id).notNull(),
      templateId: varchar("template_id").references(() => emailTemplates.id).notNull(),
      scheduledAt: timestamp("scheduled_at").notNull(),
      sentAt: timestamp("sent_at"),
      openedAt: timestamp("opened_at"),
      clickedAt: timestamp("clicked_at"),
      status: text("status").default("scheduled").notNull(),
      // scheduled, sent, opened, clicked, failed
      personalizedSubject: text("personalized_subject").notNull(),
      personalizedContent: text("personalized_content").notNull(),
      errorMessage: text("error_message"),
      createdAt: timestamp("created_at").default(sql`now()`).notNull()
    });
    onboardingSurveys = pgTable("onboarding_surveys", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      userId: varchar("user_id").references(() => users.id),
      leadId: varchar("lead_id").references(() => leads.id),
      // Seção 1: Dados da Empresa
      nomeEmpresa: text("nome_empresa").notNull(),
      setor: text("setor").notNull(),
      setorOutro: text("setor_outro"),
      telefoneWhatsApp: text("telefone_whatsapp").notNull(),
      emailCalendar: text("email_calendar").notNull(),
      apresentacaoWhatsApp: text("apresentacao_whatsapp").notNull(),
      horarioFuncionamento: text("horario_funcionamento").notNull(),
      horarioPersonalizado: text("horario_personalizado"),
      // Seção 2: Produtos e Atendimento
      produtosServicos: text("produtos_servicos").notNull(),
      iaInformaValores: text("ia_informa_valores").notNull(),
      tomComunicacao: text("tom_comunicacao").notNull(),
      processoQualificacao: text("processo_qualificacao").notNull(),
      quandoTransferir: text("quando_transferir").notNull(),
      // Seção 3: Agendamento
      tiposReuniao: text("tipos_reuniao").notNull(),
      duracaoPadrao: text("duracao_padrao").notNull(),
      duracaoOutro: text("duracao_outro"),
      disponibilidadeHorarios: text("disponibilidade_horarios").notNull(),
      informacoesNecessarias: text("informacoes_necessarias").notNull(),
      // Seção 4: Follow-up e Automação
      quandoFollowUp: text("quando_follow_up").notNull(),
      followUpPersonalizado: text("follow_up_personalizado"),
      tentativasFollowUp: text("tentativas_follow_up").notNull(),
      tentativasPersonalizado: text("tentativas_personalizado"),
      situacoesSemFollowUp: text("situacoes_sem_follow_up").notNull(),
      // Seção 5: Integrações e Técnico
      crmAtual: text("crm_atual").notNull(),
      crmOutro: text("crm_outro"),
      compliance: text("compliance").notNull(),
      complianceOutro: text("compliance_outro"),
      urgenciaImplementacao: text("urgencia_implementacao").notNull(),
      status: text("status").default("completed").notNull(),
      createdAt: timestamp("created_at").default(sql`now()`).notNull()
    });
    formularioPersonalizado = pgTable("formulario_personalizado", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      nome: text("nome").notNull(),
      email: text("email").notNull(),
      telefone: text("telefone").notNull(),
      empresa: text("empresa").notNull(),
      tamanhoEmpresa: text("tamanho_empresa").notNull(),
      receita: text("receita").notNull(),
      volumeLeads: text("volume_leads").notNull(),
      pontosDor: text("pontos_dor").notNull(),
      timeline: text("timeline").notNull(),
      interesseEspecifico: text("interesse_especifico"),
      orcamentoDisponivel: text("orcamento_disponivel"),
      decisor: text("decisor").notNull(),
      processoDecisao: text("processo_decisao"),
      solucaoAtual: text("solucao_atual"),
      principaisDesafios: text("principais_desafios"),
      score: integer("score").notNull(),
      planoRecomendado: text("plano_recomendado"),
      // starter, business, professional, enterprise
      roiData: jsonb("roi_data"),
      origem: text("origem").notNull(),
      // landing page, referral, etc
      campanha: text("campanha"),
      status: text("status").default("novo").notNull(),
      lgpdConsent: boolean("lgpd_consent").notNull(),
      lgpdConsentDate: timestamp("lgpd_consent_date").notNull(),
      createdAt: timestamp("created_at").default(sql`now()`).notNull()
    });
    reuniaoProspecto = pgTable("reuniao_prospecto", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      leadId: varchar("lead_id").references(() => leads.id),
      formularioPersonalizadoId: varchar("formulario_personalizado_id").references(() => formularioPersonalizado.id),
      tipoReuniao: text("tipo_reuniao").notNull(),
      // discovery, demo, proposal, follow-up
      dataAgendada: timestamp("data_agendada").notNull(),
      duracao: integer("duracao").default(60).notNull(),
      // em minutos
      plataforma: text("plataforma").notNull(),
      // zoom, teams, google meet, etc
      linkReuniao: text("link_reuniao"),
      // Dados do prospecto para a reunião
      nomeProspecto: text("nome_prospecto").notNull(),
      emailProspecto: text("email_prospecto").notNull(),
      telefoneProspecto: text("telefone_prospecto").notNull(),
      cargoProspecto: text("cargo_prospecto").notNull(),
      empresaProspecto: text("empresa_prospecto").notNull(),
      // Informações específicas da reunião
      objetivoReuniao: text("objetivo_reuniao").notNull(),
      pontosDiscussao: jsonb("pontos_discussao"),
      // array de tópicos
      materiaisCompartilhados: jsonb("materiais_compartilhados"),
      // links, documentos
      // Preparação e acompanhamento
      notasPreparacao: text("notas_preparacao"),
      lembreteEnviado: boolean("lembrete_enviado").default(false).notNull(),
      confirmado: boolean("confirmado").default(false).notNull(),
      // Resultado da reunião
      status: text("status").default("agendado").notNull(),
      // agendado, confirmado, realizado, cancelado, reagendado
      notasReuniao: text("notas_reuniao"),
      proximosPassos: text("proximos_passos"),
      probabilidadeConversao: integer("probabilidade_conversao"),
      // 0-100
      // Metadata
      dataRealizacao: timestamp("data_realizacao"),
      duracaoReal: integer("duracao_real"),
      // em minutos
      participantes: jsonb("participantes"),
      // lista de participantes
      createdAt: timestamp("created_at").default(sql`now()`).notNull(),
      updatedAt: timestamp("updated_at").default(sql`now()`).notNull()
    });
    pagamentoRecusado = pgTable("pagamento_recusado", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      // Dados do cliente
      nome: text("nome").notNull(),
      email: text("email").notNull(),
      telefone: text("telefone").notNull(),
      empresa: text("empresa").notNull(),
      // Dados do cartão (sem dados sensíveis)
      numeroCartaoMascara: text("numero_cartao_mascara"),
      // ex: ****-****-****-1234
      validadeCartao: text("validade_cartao"),
      // MM/AA
      // Dados do plano
      planoEscolhido: text("plano_escolhido").notNull(),
      // starter, business, professional, enterprise
      valorPlano: decimal("valor_plano", { precision: 10, scale: 2 }).notNull(),
      cicloCobranca: text("ciclo_cobranca").notNull(),
      // mensal, anual
      // Status e erro
      motivoRecusa: text("motivo_recusa"),
      // "Timeout", "Cartão recusado", "Erro de rede", etc
      tentativas: integer("tentativas").default(1).notNull(),
      // Rastreamento
      origem: text("origem").default("checkout").notNull(),
      userAgent: text("user_agent"),
      ipAddress: text("ip_address"),
      createdAt: timestamp("created_at").default(sql`now()`).notNull(),
      updatedAt: timestamp("updated_at").default(sql`now()`).notNull()
    });
    formularioCliente = pgTable("formulario_cliente", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      userId: varchar("user_id").references(() => users.id).notNull(),
      // Informações básicas do cliente
      nomeCompleto: text("nome_completo").notNull(),
      emailPrincipal: text("email_principal").notNull(),
      telefoneContato: text("telefone_contato").notNull(),
      cargoFuncao: text("cargo_funcao").notNull(),
      // Dados da empresa cliente
      nomeEmpresa: text("nome_empresa").notNull(),
      setorAtuacao: text("setor_atuacao").notNull(),
      tamanhoEquipe: text("tamanho_equipe").notNull(),
      receitaAnual: text("receita_anual").notNull(),
      principaisConcorrentes: text("principais_concorrentes"),
      // Objetivos e necessidades
      objetivosPrincipais: jsonb("objetivos_principais").notNull(),
      // array de objetivos
      metasNumericas: jsonb("metas_numericas"),
      // metas específicas
      prazoImplementacao: text("prazo_implementacao").notNull(),
      orcamentoDisponivel: text("orcamento_disponivel").notNull(),
      // Situação atual
      ferramentasAtuais: jsonb("ferramentas_atuais"),
      // CRM, marketing tools, etc
      principaisDesafios: text("principais_desafios").notNull(),
      processoAtualVendas: text("processo_atual_vendas").notNull(),
      volumeLeadsMensais: text("volume_leads_mensais").notNull(),
      taxaConversaoAtual: text("taxa_conversao_atual"),
      // Configurações técnicas
      integracoesNecessarias: jsonb("integracoes_necessarias"),
      // lista de integrações
      requisitosTecnicos: text("requisitos_tecnicos"),
      equipeResponsavel: jsonb("equipe_responsavel"),
      // quem será responsável
      nivelAutonomia: text("nivel_autonomia").notNull(),
      // baixo, médio, alto
      // Expectativas e sucesso
      expectativasResultados: text("expectativas_resultados").notNull(),
      indicadoresSuccesso: jsonb("indicadores_sucesso").notNull(),
      tempoEsperadoRoi: text("tempo_esperado_roi").notNull(),
      // Suporte e treinamento
      necessidadeTreinamento: text("necessidade_treinamento").notNull(),
      disponibilidadeTreinamento: text("disponibilidade_treinamento").notNull(),
      preferenciaSuporte: text("preferencia_suporte").notNull(),
      // chat, email, telefone
      // Status e acompanhamento
      etapaImplementacao: text("etapa_implementacao").default("planejamento").notNull(),
      prioridadeImplementacao: text("prioridade_implementacao").default("media").notNull(),
      observacoesAdicionais: text("observacoes_adicionais"),
      status: text("status").default("ativo").notNull(),
      createdAt: timestamp("created_at").default(sql`now()`).notNull(),
      updatedAt: timestamp("updated_at").default(sql`now()`).notNull()
    });
    insertUserSchema = createInsertSchema(users).pick({
      username: true,
      password: true,
      email: true
    });
    createLeadSchema = createInsertSchema(leads).pick({
      name: true,
      email: true,
      phone: true,
      company: true,
      companySize: true,
      revenue: true,
      leadsVolume: true,
      painPoint: true,
      timeline: true,
      roiData: true,
      lgpdConsent: true,
      lgpdConsentDate: true
    }).extend({
      // Enhanced email validation using RFC standard
      email: z.string().email("Email deve ter formato v\xE1lido"),
      // Brazilian phone validation (supports various formats)
      phone: z.string().regex(
        /^(?:\+55\s?)?(?:\(?[1-9]{2}\)?\s?)?(?:9\d{4}[\-\s]?\d{4}|\d{4}[\-\s]?\d{4})$/,
        "Telefone deve ter formato brasileiro v\xE1lido (ex: (11) 99999-9999)"
      ),
      // Ensure consent is always true (required for LGPD)
      lgpdConsent: z.literal(true, {
        errorMap: () => ({ message: "Consentimento LGPD \xE9 obrigat\xF3rio" })
      })
    });
    insertLeadSchema = createInsertSchema(leads);
    insertChatSessionSchema = createInsertSchema(chatSessions).pick({
      leadId: true,
      messages: true
    });
    insertDemoSchema = createInsertSchema(demos).pick({
      leadId: true,
      scheduledDate: true,
      notes: true
    }).extend({
      leadId: z.string().nullable(),
      scheduledDate: z.string().datetime().or(z.date()).transform(
        (val) => typeof val === "string" ? new Date(val) : val
      )
    });
    insertSubscriptionSchema = createInsertSchema(subscriptions).pick({
      userId: true,
      plan: true,
      status: true,
      amount: true,
      billingCycle: true
    });
    insertEmailTemplateSchema = createInsertSchema(emailTemplates).pick({
      name: true,
      subject: true,
      htmlContent: true,
      textContent: true,
      templateType: true,
      delayDays: true,
      isActive: true
    });
    insertEmailCampaignSchema = createInsertSchema(emailCampaigns).pick({
      leadId: true,
      status: true,
      totalEmails: true
    });
    insertScheduledEmailSchema = createInsertSchema(scheduledEmails).pick({
      campaignId: true,
      leadId: true,
      templateId: true,
      scheduledAt: true,
      personalizedSubject: true,
      personalizedContent: true
    });
    insertOnboardingSurveySchema = createInsertSchema(onboardingSurveys).pick({
      userId: true,
      leadId: true,
      nomeEmpresa: true,
      setor: true,
      setorOutro: true,
      telefoneWhatsApp: true,
      emailCalendar: true,
      apresentacaoWhatsApp: true,
      horarioFuncionamento: true,
      horarioPersonalizado: true,
      produtosServicos: true,
      iaInformaValores: true,
      tomComunicacao: true,
      processoQualificacao: true,
      quandoTransferir: true,
      tiposReuniao: true,
      duracaoPadrao: true,
      duracaoOutro: true,
      disponibilidadeHorarios: true,
      informacoesNecessarias: true,
      quandoFollowUp: true,
      followUpPersonalizado: true,
      tentativasFollowUp: true,
      tentativasPersonalizado: true,
      situacoesSemFollowUp: true,
      crmAtual: true,
      crmOutro: true,
      compliance: true,
      complianceOutro: true,
      urgenciaImplementacao: true
    }).extend({
      // Enhanced validations
      telefoneWhatsApp: z.string().regex(
        /^(?:\+55\s?)?(?:\(?[1-9]{2}\)?\s?)?(?:9\d{4}[\-\s]?\d{4}|\d{4}[\-\s]?\d{4})$/,
        "Telefone deve ter formato brasileiro v\xE1lido"
      ),
      emailCalendar: z.string().email("Email deve ter formato v\xE1lido")
    });
    insertFormularioPersonalizadoSchema = createInsertSchema(formularioPersonalizado).pick({
      nome: true,
      email: true,
      telefone: true,
      empresa: true,
      tamanhoEmpresa: true,
      receita: true,
      volumeLeads: true,
      pontosDor: true,
      timeline: true,
      interesseEspecifico: true,
      orcamentoDisponivel: true,
      decisor: true,
      processoDecisao: true,
      solucaoAtual: true,
      principaisDesafios: true,
      planoRecomendado: true,
      roiData: true,
      origem: true,
      campanha: true,
      lgpdConsent: true,
      lgpdConsentDate: true
    }).extend({
      email: z.string().email("Email deve ter formato v\xE1lido"),
      telefone: z.string().regex(
        /^(?:\+55\s?)?(?:\(?[1-9]{2}\)?\s?)?(?:9\d{4}[\-\s]?\d{4}|\d{4}[\-\s]?\d{4})$/,
        "Telefone deve ter formato brasileiro v\xE1lido (ex: (11) 99999-9999)"
      ),
      lgpdConsent: z.literal(true, {
        errorMap: () => ({ message: "Consentimento LGPD \xE9 obrigat\xF3rio" })
      })
    });
    insertPagamentoRecusadoSchema = createInsertSchema(pagamentoRecusado).pick({
      nome: true,
      email: true,
      telefone: true,
      empresa: true,
      numeroCartaoMascara: true,
      validadeCartao: true,
      planoEscolhido: true,
      valorPlano: true,
      cicloCobranca: true,
      motivoRecusa: true,
      tentativas: true,
      origem: true,
      userAgent: true,
      ipAddress: true
    }).extend({
      email: z.string().email("Email deve ter formato v\xE1lido"),
      telefone: z.string().regex(
        /^(?:\+55\s?)?(?:\(?[1-9]{2}\)?\s?)?(?:9\d{4}[\-\s]?\d{4}|\d{4}[\-\s]?\d{4})$/,
        "Telefone deve ter formato brasileiro v\xE1lido"
      )
    });
    insertReuniaoProspectoSchema = createInsertSchema(reuniaoProspecto).pick({
      leadId: true,
      formularioPersonalizadoId: true,
      tipoReuniao: true,
      dataAgendada: true,
      duracao: true,
      plataforma: true,
      linkReuniao: true,
      nomeProspecto: true,
      emailProspecto: true,
      telefoneProspecto: true,
      cargoProspecto: true,
      empresaProspecto: true,
      objetivoReuniao: true,
      pontosDiscussao: true,
      materiaisCompartilhados: true,
      notasPreparacao: true
    }).extend({
      leadId: z.string().nullable(),
      formularioPersonalizadoId: z.string().nullable(),
      dataAgendada: z.string().datetime().or(z.date()).transform(
        (val) => typeof val === "string" ? new Date(val) : val
      ),
      emailProspecto: z.string().email("Email deve ter formato v\xE1lido"),
      telefoneProspecto: z.string().regex(
        /^(?:\+55\s?)?(?:\(?[1-9]{2}\)?\s?)?(?:9\d{4}[\-\s]?\d{4}|\d{4}[\-\s]?\d{4})$/,
        "Telefone deve ter formato brasileiro v\xE1lido"
      )
    });
    insertFormularioClienteSchema = createInsertSchema(formularioCliente).pick({
      userId: true,
      nomeCompleto: true,
      emailPrincipal: true,
      telefoneContato: true,
      cargoFuncao: true,
      nomeEmpresa: true,
      setorAtuacao: true,
      tamanhoEquipe: true,
      receitaAnual: true,
      principaisConcorrentes: true,
      objetivosPrincipais: true,
      metasNumericas: true,
      prazoImplementacao: true,
      orcamentoDisponivel: true,
      ferramentasAtuais: true,
      principaisDesafios: true,
      processoAtualVendas: true,
      volumeLeadsMensais: true,
      taxaConversaoAtual: true,
      integracoesNecessarias: true,
      requisitosTecnicos: true,
      equipeResponsavel: true,
      nivelAutonomia: true,
      expectativasResultados: true,
      indicadoresSuccesso: true,
      tempoEsperadoRoi: true,
      necessidadeTreinamento: true,
      disponibilidadeTreinamento: true,
      preferenciaSuporte: true,
      etapaImplementacao: true,
      prioridadeImplementacao: true,
      observacoesAdicionais: true
    }).extend({
      emailPrincipal: z.string().email("Email deve ter formato v\xE1lido"),
      telefoneContato: z.string().regex(
        /^(?:\+55\s?)?(?:\(?[1-9]{2}\)?\s?)?(?:9\d{4}[\-\s]?\d{4}|\d{4}[\-\s]?\d{4})$/,
        "Telefone deve ter formato brasileiro v\xE1lido"
      )
    });
  }
});

// server/db.ts
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
var databaseUrl, pool, db;
var init_db = __esm({
  "server/db.ts"() {
    "use strict";
    init_schema();
    databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
      throw new Error(
        "Supabase DATABASE_URL not configured. Please check your environment variables."
      );
    }
    pool = new Pool({
      connectionString: databaseUrl,
      ssl: { rejectUnauthorized: false }
      // Required for Supabase connections
    });
    db = drizzle({ client: pool, schema: schema_exports });
  }
});

// server/storage.ts
import { eq, desc, gte, sql as sql2 } from "drizzle-orm";
var DatabaseStorage, storage;
var init_storage = __esm({
  "server/storage.ts"() {
    "use strict";
    init_schema();
    init_db();
    DatabaseStorage = class {
      // Users
      async getUser(id) {
        const [user] = await db.select().from(users).where(eq(users.id, id));
        return user || void 0;
      }
      async getUserByUsername(username) {
        const [user] = await db.select().from(users).where(eq(users.username, username));
        return user || void 0;
      }
      async getUserByEmail(email) {
        const [user] = await db.select().from(users).where(eq(users.email, email));
        return user || void 0;
      }
      async createUser(insertUser) {
        const [user] = await db.insert(users).values(insertUser).returning();
        return user;
      }
      async updateUserStripeInfo(userId, customerId, subscriptionId) {
        const [user] = await db.update(users).set({
          stripeCustomerId: customerId,
          stripeSubscriptionId: subscriptionId
        }).where(eq(users.id, userId)).returning();
        return user;
      }
      async updateUserPassword(userId, hashedPassword) {
        const [user] = await db.update(users).set({ password: hashedPassword }).where(eq(users.id, userId)).returning();
        return user;
      }
      // Leads
      async createLead(insertLead) {
        const [lead] = await db.insert(leads).values(insertLead).returning();
        return lead;
      }
      async getLeads() {
        return await db.select().from(leads).orderBy(desc(leads.createdAt));
      }
      async getLead(id) {
        const [lead] = await db.select().from(leads).where(eq(leads.id, id));
        return lead || void 0;
      }
      async updateLeadStatus(id, status) {
        const [lead] = await db.update(leads).set({ status }).where(eq(leads.id, id)).returning();
        return lead;
      }
      async getLeadsFromPeriod(daysBack) {
        const startDate = /* @__PURE__ */ new Date();
        startDate.setDate(startDate.getDate() - daysBack);
        return await db.select().from(leads).where(gte(leads.createdAt, startDate)).orderBy(desc(leads.createdAt));
      }
      // Chat Sessions
      async createChatSession(insertSession) {
        const [session] = await db.insert(chatSessions).values(insertSession).returning();
        return session;
      }
      async getChatSession(id) {
        const [session] = await db.select().from(chatSessions).where(eq(chatSessions.id, id));
        return session || void 0;
      }
      async updateChatMessages(id, messages) {
        const [session] = await db.update(chatSessions).set({ messages }).where(eq(chatSessions.id, id)).returning();
        return session;
      }
      async getRecentChatSessions(limit) {
        return await db.select().from(chatSessions).orderBy(desc(chatSessions.createdAt)).limit(limit);
      }
      // Demos
      async createDemo(insertDemo) {
        const [demo] = await db.insert(demos).values(insertDemo).returning();
        return demo;
      }
      async getDemos() {
        return await db.select().from(demos).orderBy(desc(demos.createdAt));
      }
      async getRecentDemos(limit) {
        return await db.select().from(demos).orderBy(desc(demos.createdAt)).limit(limit);
      }
      // Subscriptions
      async createSubscription(insertSubscription) {
        const [subscription] = await db.insert(subscriptions).values(insertSubscription).returning();
        return subscription;
      }
      async getSubscription(userId) {
        const [subscription] = await db.select().from(subscriptions).where(eq(subscriptions.userId, userId));
        return subscription || void 0;
      }
      // Email Templates
      async createEmailTemplate(insertTemplate) {
        const [template] = await db.insert(emailTemplates).values(insertTemplate).returning();
        return template;
      }
      async getEmailTemplates() {
        return await db.select().from(emailTemplates).orderBy(emailTemplates.delayDays);
      }
      async getEmailTemplate(id) {
        const [template] = await db.select().from(emailTemplates).where(eq(emailTemplates.id, id));
        return template || void 0;
      }
      async getEmailTemplateByType(type) {
        const [template] = await db.select().from(emailTemplates).where(eq(emailTemplates.templateType, type));
        return template || void 0;
      }
      // Email Campaigns
      async createEmailCampaign(insertCampaign) {
        const [campaign] = await db.insert(emailCampaigns).values(insertCampaign).returning();
        return campaign;
      }
      async getEmailCampaign(id) {
        const [campaign] = await db.select().from(emailCampaigns).where(eq(emailCampaigns.id, id));
        return campaign || void 0;
      }
      async getEmailCampaignByLead(leadId) {
        const [campaign] = await db.select().from(emailCampaigns).where(eq(emailCampaigns.leadId, leadId));
        return campaign || void 0;
      }
      async updateEmailCampaignMetrics(id, metrics) {
        const [campaign] = await db.update(emailCampaigns).set(metrics).where(eq(emailCampaigns.id, id)).returning();
        return campaign;
      }
      async getActiveEmailCampaigns() {
        return await db.select().from(emailCampaigns).where(eq(emailCampaigns.status, "active"));
      }
      // Scheduled Emails
      async createScheduledEmail(insertEmail) {
        const [email] = await db.insert(scheduledEmails).values(insertEmail).returning();
        return email;
      }
      async getScheduledEmail(id) {
        const [email] = await db.select().from(scheduledEmails).where(eq(scheduledEmails.id, id));
        return email || void 0;
      }
      async getScheduledEmailsByLead(leadId) {
        return await db.select().from(scheduledEmails).where(eq(scheduledEmails.leadId, leadId)).orderBy(scheduledEmails.scheduledAt);
      }
      async getEmailsToSend() {
        const now = /* @__PURE__ */ new Date();
        return await db.select().from(scheduledEmails).where(
          sql2`${scheduledEmails.status} = 'scheduled' AND ${scheduledEmails.scheduledAt} <= ${now}`
        ).orderBy(scheduledEmails.scheduledAt);
      }
      async updateScheduledEmailStatus(id, status, sentAt, openedAt, clickedAt) {
        const updateData = { status };
        if (sentAt) updateData.sentAt = sentAt;
        if (openedAt) updateData.openedAt = openedAt;
        if (clickedAt) updateData.clickedAt = clickedAt;
        const [email] = await db.update(scheduledEmails).set(updateData).where(eq(scheduledEmails.id, id)).returning();
        return email;
      }
      // Onboarding Surveys
      async createOnboardingSurvey(insertSurvey) {
        const [survey] = await db.insert(onboardingSurveys).values(insertSurvey).returning();
        return survey;
      }
      async getOnboardingSurvey(id) {
        const [survey] = await db.select().from(onboardingSurveys).where(eq(onboardingSurveys.id, id));
        return survey || void 0;
      }
      async getOnboardingSurveyByUser(userId) {
        const [survey] = await db.select().from(onboardingSurveys).where(eq(onboardingSurveys.userId, userId));
        return survey || void 0;
      }
      async getOnboardingSurveyByLead(leadId) {
        const [survey] = await db.select().from(onboardingSurveys).where(eq(onboardingSurveys.leadId, leadId));
        return survey || void 0;
      }
      async getEmailCampaignMetrics() {
        const campaigns = await db.select().from(emailCampaigns);
        const activeCampaigns = campaigns.filter((c) => c.status === "active");
        const totalEmailsSent = campaigns.reduce((sum, c) => sum + c.emailsSent, 0);
        const totalEmailsOpened = campaigns.reduce((sum, c) => sum + c.emailsOpened, 0);
        const totalEmailsClicked = campaigns.reduce((sum, c) => sum + c.emailsClicked, 0);
        const openRate = totalEmailsSent > 0 ? totalEmailsOpened / totalEmailsSent * 100 : 0;
        const clickRate = totalEmailsSent > 0 ? totalEmailsClicked / totalEmailsSent * 100 : 0;
        return {
          totalCampaigns: campaigns.length,
          activeCampaigns: activeCampaigns.length,
          totalEmailsSent,
          totalEmailsOpened,
          totalEmailsClicked,
          openRate: Math.round(openRate * 100) / 100,
          clickRate: Math.round(clickRate * 100) / 100
        };
      }
      // Analytics methods
      async getRecentActivities(limit) {
        const activities = [];
        const recentLeads = await db.select({
          id: leads.id,
          name: leads.name,
          createdAt: leads.createdAt,
          score: leads.score
        }).from(leads).orderBy(desc(leads.createdAt)).limit(Math.ceil(limit / 3));
        recentLeads.forEach((lead) => {
          activities.push({
            id: `lead_${lead.id}`,
            type: "lead",
            icon: "fas fa-message",
            color: "text-primary",
            bgColor: "bg-primary",
            title: "Novo lead qualificado",
            description: `${lead.name} - Score: ${lead.score}`,
            time: this.formatTimeAgo(lead.createdAt),
            timestamp: lead.createdAt
          });
        });
        const recentDemos = await db.select({
          id: demos.id,
          leadId: demos.leadId,
          scheduledDate: demos.scheduledDate,
          createdAt: demos.createdAt,
          status: demos.status
        }).from(demos).orderBy(desc(demos.createdAt)).limit(Math.ceil(limit / 3));
        for (const demo of recentDemos) {
          const [lead] = await db.select({ name: leads.name }).from(leads).where(eq(leads.id, demo.leadId));
          const leadName = lead?.name || "Cliente";
          activities.push({
            id: `demo_${demo.id}`,
            type: "agendamento",
            icon: "fas fa-calendar-plus",
            color: "text-accent",
            bgColor: "bg-accent",
            title: demo.status === "completed" ? "Demo realizada" : "Demo agendada",
            description: `${leadName} - ${this.formatDate(demo.scheduledDate)}`,
            time: this.formatTimeAgo(demo.createdAt),
            timestamp: demo.createdAt
          });
        }
        const recentChats = await db.select({
          id: chatSessions.id,
          leadId: chatSessions.leadId,
          createdAt: chatSessions.createdAt,
          messages: chatSessions.messages
        }).from(chatSessions).orderBy(desc(chatSessions.createdAt)).limit(Math.ceil(limit / 3));
        for (const chat of recentChats) {
          let leadName = "Visitante";
          if (chat.leadId) {
            const [lead] = await db.select({ name: leads.name }).from(leads).where(eq(leads.id, chat.leadId));
            leadName = lead?.name || "Cliente";
          }
          activities.push({
            id: `chat_${chat.id}`,
            type: "conversa",
            icon: "fas fa-comments",
            color: "text-blue-500",
            bgColor: "bg-blue-500",
            title: "Nova conversa iniciada",
            description: `${leadName} - Chat assistido por IA`,
            time: this.formatTimeAgo(chat.createdAt),
            timestamp: chat.createdAt
          });
        }
        return activities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, limit);
      }
      async getGrowthMetrics() {
        const now = /* @__PURE__ */ new Date();
        const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const startOfPreviousMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const endOfPreviousMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        const currentMonthLeads = await db.select().from(leads).where(gte(leads.createdAt, startOfCurrentMonth));
        const currentMonthDemos = await db.select().from(demos).where(gte(demos.createdAt, startOfCurrentMonth));
        const previousMonthLeads = await db.select().from(leads).where(
          sql2`${leads.createdAt} >= ${startOfPreviousMonth} AND ${leads.createdAt} <= ${endOfPreviousMonth}`
        );
        const previousMonthDemos = await db.select().from(demos).where(
          sql2`${demos.createdAt} >= ${startOfPreviousMonth} AND ${demos.createdAt} <= ${endOfPreviousMonth}`
        );
        const currentLeadsCount = currentMonthLeads.length;
        const currentDemosCount = currentMonthDemos.length;
        const currentConversions = currentLeadsCount > 0 ? currentDemosCount / currentLeadsCount * 100 : 0;
        const currentRevenue = this.calculateEstimatedRevenue(currentMonthLeads, currentMonthDemos);
        const previousLeadsCount = previousMonthLeads.length;
        const previousDemosCount = previousMonthDemos.length;
        const previousConversions = previousLeadsCount > 0 ? previousDemosCount / previousLeadsCount * 100 : 0;
        const previousRevenue = this.calculateEstimatedRevenue(previousMonthLeads, previousMonthDemos);
        const leadsGrowth = previousLeadsCount > 0 ? (currentLeadsCount - previousLeadsCount) / previousLeadsCount * 100 : 0;
        const demosGrowth = previousDemosCount > 0 ? (currentDemosCount - previousDemosCount) / previousDemosCount * 100 : 0;
        const conversionsGrowth = previousConversions > 0 ? (currentConversions - previousConversions) / previousConversions * 100 : 0;
        const revenueGrowth = previousRevenue > 0 ? (currentRevenue - previousRevenue) / previousRevenue * 100 : 0;
        return {
          currentMonth: {
            leads: currentLeadsCount,
            demos: currentDemosCount,
            conversions: Math.round(currentConversions * 100) / 100,
            estimatedRevenue: Math.round(currentRevenue)
          },
          previousMonth: {
            leads: previousLeadsCount,
            demos: previousDemosCount,
            conversions: Math.round(previousConversions * 100) / 100,
            estimatedRevenue: Math.round(previousRevenue)
          },
          growth: {
            leads: Math.round(leadsGrowth),
            demos: Math.round(demosGrowth),
            conversions: Math.round(conversionsGrowth),
            revenue: Math.round(revenueGrowth)
          }
        };
      }
      // Helper methods
      formatTimeAgo(date) {
        const now = /* @__PURE__ */ new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / (1e3 * 60));
        const diffHours = Math.floor(diffMs / (1e3 * 60 * 60));
        const diffDays = Math.floor(diffMs / (1e3 * 60 * 60 * 24));
        if (diffMins < 1) return "agora";
        if (diffMins < 60) return `${diffMins} min atr\xE1s`;
        if (diffHours < 24) return `${diffHours}h atr\xE1s`;
        return `${diffDays} dias atr\xE1s`;
      }
      formatDate(date) {
        return date.toLocaleDateString("pt-BR", {
          day: "2-digit",
          month: "2-digit",
          hour: "2-digit",
          minute: "2-digit"
        });
      }
      calculateEstimatedRevenue(leads2, demos2) {
        let estimatedRevenue = 0;
        for (const lead of leads2) {
          let ticketValue = 400;
          if (lead.score >= 80) ticketValue = 2e3;
          else if (lead.score >= 50) ticketValue = 800;
          let closingProbability = 0.15;
          const hasDemo = demos2.some((demo) => demo.leadId === lead.id);
          if (hasDemo) {
            closingProbability = 0.35;
          }
          estimatedRevenue += ticketValue * closingProbability;
        }
        return estimatedRevenue;
      }
      // Formulario Personalizado methods
      async createFormularioPersonalizado(insertFormulario) {
        const [formulario] = await db.insert(formularioPersonalizado).values(insertFormulario).returning();
        return formulario;
      }
      async getFormularioPersonalizado(id) {
        const [formulario] = await db.select().from(formularioPersonalizado).where(eq(formularioPersonalizado.id, id));
        return formulario || void 0;
      }
      async getFormulariosPersonalizados() {
        return await db.select().from(formularioPersonalizado).orderBy(desc(formularioPersonalizado.createdAt));
      }
      async updateFormularioPersonalizadoStatus(id, status) {
        const [formulario] = await db.update(formularioPersonalizado).set({ status }).where(eq(formularioPersonalizado.id, id)).returning();
        return formulario;
      }
      // Reuniao Prospecto methods
      async createReuniaoProspecto(insertReuniao) {
        const [reuniao] = await db.insert(reuniaoProspecto).values(insertReuniao).returning();
        return reuniao;
      }
      async getReuniaoProspecto(id) {
        const [reuniao] = await db.select().from(reuniaoProspecto).where(eq(reuniaoProspecto.id, id));
        return reuniao || void 0;
      }
      async getReuniaoProspectoByLead(leadId) {
        return await db.select().from(reuniaoProspecto).where(eq(reuniaoProspecto.leadId, leadId)).orderBy(desc(reuniaoProspecto.createdAt));
      }
      async getReuniaoProspectoByFormulario(formularioId) {
        return await db.select().from(reuniaoProspecto).where(eq(reuniaoProspecto.formularioPersonalizadoId, formularioId)).orderBy(desc(reuniaoProspecto.createdAt));
      }
      async updateReuniaoProspectoStatus(id, status) {
        const [reuniao] = await db.update(reuniaoProspecto).set({ status, updatedAt: /* @__PURE__ */ new Date() }).where(eq(reuniaoProspecto.id, id)).returning();
        return reuniao;
      }
      // Formulario Cliente methods
      async createFormularioCliente(insertFormulario) {
        const [formulario] = await db.insert(formularioCliente).values(insertFormulario).returning();
        return formulario;
      }
      async getFormularioCliente(id) {
        const [formulario] = await db.select().from(formularioCliente).where(eq(formularioCliente.id, id));
        return formulario || void 0;
      }
      async getFormularioClienteByUser(userId) {
        const [formulario] = await db.select().from(formularioCliente).where(eq(formularioCliente.userId, userId));
        return formulario || void 0;
      }
      async getFormulariosClientes() {
        return await db.select().from(formularioCliente).orderBy(desc(formularioCliente.createdAt));
      }
      // Pagamento Recusado methods
      async createPagamentoRecusado(insertPagamento) {
        const [pagamento] = await db.insert(pagamentoRecusado).values(insertPagamento).returning();
        return pagamento;
      }
      async getPagamentoRecusado(id) {
        const [pagamento] = await db.select().from(pagamentoRecusado).where(eq(pagamentoRecusado.id, id));
        return pagamento || void 0;
      }
      async getPagamentosRecusadosByEmail(email) {
        return await db.select().from(pagamentoRecusado).where(eq(pagamentoRecusado.email, email)).orderBy(desc(pagamentoRecusado.createdAt));
      }
      async updateTentativasPagamento(id, tentativas) {
        const [pagamento] = await db.update(pagamentoRecusado).set({ tentativas, updatedAt: /* @__PURE__ */ new Date() }).where(eq(pagamentoRecusado.id, id)).returning();
        return pagamento;
      }
    };
    storage = new DatabaseStorage();
  }
});

// server/auth.ts
var auth_exports = {};
__export(auth_exports, {
  authenticateUser: () => authenticateUser,
  createUserWithHashedPassword: () => createUserWithHashedPassword,
  hashPassword: () => hashPassword,
  migrateUserPassword: () => migrateUserPassword,
  verifyPassword: () => verifyPassword
});
import bcrypt from "bcrypt";
async function hashPassword(password) {
  return await bcrypt.hash(password, SALT_ROUNDS);
}
async function verifyPassword(password, hash) {
  return await bcrypt.compare(password, hash);
}
async function createUserWithHashedPassword(userData) {
  const hashedPassword = await hashPassword(userData.password);
  return await storage.createUser({
    ...userData,
    password: hashedPassword
  });
}
async function authenticateUser(username, password) {
  const user = await storage.getUserByUsername(username);
  if (!user) {
    return null;
  }
  const isValidPassword = await verifyPassword(password, user.password);
  if (!isValidPassword) {
    return null;
  }
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
}
async function migrateUserPassword(userId, newPassword) {
  const hashedPassword = await hashPassword(newPassword);
  await storage.updateUserPassword(userId, hashedPassword);
  console.log(`Password migrated successfully for user ${userId}`);
}
var SALT_ROUNDS;
var init_auth = __esm({
  "server/auth.ts"() {
    "use strict";
    init_storage();
    SALT_ROUNDS = 12;
  }
});

// server/index.ts
import express2 from "express";

// server/routes.ts
init_storage();
init_schema();
import { createServer } from "http";
import Stripe from "stripe";

// server/google-calendar.ts
import { google } from "googleapis";
var GoogleCalendarService = class {
  auth = null;
  calendar;
  isInitialized = false;
  constructor() {
    this.calendar = google.calendar({ version: "v3" });
  }
  /**
   * Create a calendar event for a demo booking
   */
  async createDemoEvent(eventData) {
    if (!this.isInitialized || !this.auth) {
      console.log("Google Calendar service not initialized, skipping calendar event creation");
      return null;
    }
    try {
      if (!eventData.summary || !eventData.startDateTime || !eventData.endDateTime) {
        console.error("Missing required fields for calendar event creation:", {
          summary: !!eventData.summary,
          startDateTime: !!eventData.startDateTime,
          endDateTime: !!eventData.endDateTime
        });
        return null;
      }
      const contact = this.extractContactFromNotes(eventData.description);
      if (!contact?.email && !eventData.attendeeEmail) {
        console.log("No valid email found in either contact parsing or eventData for calendar event creation");
        return null;
      }
      const startTime = new Date(eventData.startDateTime);
      const endTime = new Date(eventData.endDateTime);
      if (isNaN(startTime.getTime()) || isNaN(endTime.getTime())) {
        console.error("Invalid date format in calendar event data:", {
          startDateTime: eventData.startDateTime,
          endDateTime: eventData.endDateTime
        });
        return null;
      }
      const organizerEmail = eventData.organizerEmail || process.env.GOOGLE_CALENDAR_ORGANIZER_EMAIL || process.env.GOOGLE_CALENDAR_DELEGATE;
      const organizerName = eventData.organizerName || process.env.GOOGLE_CALENDAR_ORGANIZER_NAME || "Secret\xE1ria IA - Nexus Intelligence";
      const attendees = [
        {
          email: contact?.email || eventData.attendeeEmail,
          displayName: contact?.name || eventData.attendeeName,
          responseStatus: "needsAction"
        }
      ];
      if (organizerEmail && organizerEmail !== (contact?.email || eventData.attendeeEmail)) {
        attendees.push({
          email: organizerEmail,
          displayName: organizerName,
          responseStatus: "accepted",
          organizer: true
        });
      }
      const improvedSummary = this.formatEventSummary(eventData.summary, contact?.company || "");
      const improvedDescription = this.formatEventDescription(eventData, contact);
      const event = {
        summary: improvedSummary,
        description: improvedDescription,
        start: {
          dateTime: startTime.toISOString(),
          timeZone: "America/Sao_Paulo"
        },
        end: {
          dateTime: endTime.toISOString(),
          timeZone: "America/Sao_Paulo"
        },
        attendees,
        reminders: {
          useDefault: false,
          overrides: [
            { method: "email", minutes: 24 * 60 },
            // 24 hours before
            { method: "popup", minutes: 30 }
            // 30 minutes before
          ]
        },
        conferenceData: {
          createRequest: {
            requestId: `demo-${Date.now()}`,
            conferenceSolutionKey: {
              type: "hangoutsMeet"
            }
          }
        },
        // Ensure calendar shows as busy
        transparency: "opaque",
        // Set event status
        status: "confirmed"
      };
      console.log("Creating calendar event:", JSON.stringify(event, null, 2));
      const response = await this.calendar.events.insert({
        calendarId: "primary",
        resource: event,
        conferenceDataVersion: 1,
        sendUpdates: "all"
        // Send email invitations
      });
      if (response.data.id) {
        const eventId = response.data.id;
        const meetLink = response.data.conferenceData?.entryPoints?.[0]?.uri;
        const eventLink = response.data.htmlLink;
        console.log("Calendar event created successfully:", {
          eventId,
          meetLink: meetLink || "Google Meet link not created",
          eventLink,
          attendeesCount: response.data.attendees?.length || 0,
          status: response.data.status
        });
        if (!meetLink) {
          console.warn("Google Meet link was not created for event:", eventId);
        }
        return eventId;
      } else {
        console.error("Calendar event creation failed: No event ID returned");
        return null;
      }
    } catch (error) {
      console.error("Error creating calendar event:", {
        message: error.message,
        code: error.code,
        status: error.status,
        details: error.details
      });
      if (error.code === 401 || error.status === 401) {
        console.error("Authentication failed. Please check Google Calendar API credentials and permissions.");
      } else if (error.code === 403 || error.status === 403) {
        console.error("Insufficient permissions. Please ensure calendar write access is granted.");
      } else if (error.code === 400 || error.status === 400) {
        console.error("Invalid request data. Please check event details:", {
          summary: eventData.summary,
          startDateTime: eventData.startDateTime,
          endDateTime: eventData.endDateTime,
          attendeeEmail: eventData.attendeeEmail
        });
      } else if (error.code === 404 || error.status === 404) {
        console.error("Calendar not found. Please check calendar configuration.");
      } else {
        console.error("Unexpected error creating calendar event:", error);
      }
      return null;
    }
  }
  /**
   * Extract contact information from demo notes
   * Expected format: "type - Contato: Nome (email, phone) - Company | Notes"
   */
  extractContactFromNotes(notes) {
    const contactMatch = notes.match(/Contato:\s*([^(]+)\(([^,]+),?\s*([^)]*)\)\s*(?:-\s*([^|]+))?/i);
    if (!contactMatch) {
      console.log('Could not parse contact from notes format. Expected: "Contato: Nome (email, phone) - Company"');
      return null;
    }
    const [, name, email, phone, company = ""] = contactMatch;
    return {
      name: name?.trim() || "",
      email: email?.trim() || "",
      phone: phone?.trim() || "",
      company: company?.trim() || ""
    };
  }
  /**
   * Format event summary to be more professional and informative
   */
  formatEventSummary(originalSummary, company) {
    if (originalSummary.includes("Demonstra\xE7\xE3o") || originalSummary.includes("Demo")) {
      return company ? `${originalSummary} - ${company}` : originalSummary;
    }
    return company ? `Demonstra\xE7\xE3o Secret\xE1ria IA - ${company}` : "Demonstra\xE7\xE3o Secret\xE1ria IA";
  }
  /**
   * Format event description with clear contact information and meeting details
   */
  formatEventDescription(eventData, contact) {
    const lines = [];
    lines.push("\u{1F916} DEMONSTRA\xC7\xC3O SECRET\xC1RIA IA");
    lines.push("\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550");
    lines.push("");
    lines.push("\u{1F464} INFORMA\xC7\xD5ES DO CLIENTE:");
    if (contact?.name || eventData.attendeeName) {
      lines.push(`   Nome: ${contact?.name || eventData.attendeeName}`);
    }
    if (contact?.email || eventData.attendeeEmail) {
      lines.push(`   Email: ${contact?.email || eventData.attendeeEmail}`);
    }
    if (contact?.phone) {
      lines.push(`   Telefone: ${contact.phone}`);
    }
    if (contact?.company) {
      lines.push(`   Empresa: ${contact.company}`);
    }
    lines.push("");
    lines.push("\u{1F4C5} DETALHES DA REUNI\xC3O:");
    lines.push(`   Plataforma: Google Meet (link gerado automaticamente)`);
    lines.push(`   Dura\xE7\xE3o: ${this.calculateDuration(eventData.startDateTime, eventData.endDateTime)} minutos`);
    lines.push(`   Tipo: Demonstra\xE7\xE3o personalizada`);
    lines.push("");
    lines.push("\u{1F4CB} O QUE SER\xC1 APRESENTADO:");
    lines.push("   \u2022 Automa\xE7\xE3o completa do atendimento WhatsApp");
    lines.push("   \u2022 Sistema de qualifica\xE7\xE3o inteligente de leads");
    lines.push("   \u2022 Agendamento autom\xE1tico e integra\xE7\xE3o com calend\xE1rio");
    lines.push("   \u2022 Relat\xF3rios e analytics em tempo real");
    lines.push("   \u2022 ROI personalizado para seu neg\xF3cio");
    lines.push("");
    lines.push("\u{1F4DE} INSTRU\xC7\xD5ES:");
    lines.push("   \u2022 O link do Google Meet ser\xE1 enviado automaticamente");
    lines.push("   \u2022 Chegue 2-3 minutos antes do hor\xE1rio agendado");
    lines.push("   \u2022 Tenha em m\xE3os informa\xE7\xF5es sobre seu volume atual de leads");
    lines.push("   \u2022 Prepare suas d\xFAvidas sobre automa\xE7\xE3o WhatsApp");
    lines.push("");
    lines.push("\u{1F198} SUPORTE:");
    lines.push("   Em caso de problemas t\xE9cnicos, entre em contato:");
    lines.push("   \u2022 WhatsApp: (11) 9999-9999");
    lines.push("   \u2022 Email: suporte@nexusintelligence.com.br");
    lines.push("");
    const originalNotes = eventData.description;
    if (originalNotes && !originalNotes.includes("Demonstra\xE7\xE3o da Secret\xE1ria IA")) {
      lines.push("\u{1F4DD} OBSERVA\xC7\xD5ES ADICIONAIS:");
      lines.push(originalNotes);
      lines.push("");
    }
    lines.push("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500");
    lines.push("\u{1F680} Secret\xE1ria IA - Nexus Intelligence");
    lines.push("Automa\xE7\xE3o WhatsApp que converte leads em clientes");
    return lines.join("\n");
  }
  /**
   * Calculate duration between two datetime strings in minutes
   */
  calculateDuration(startDateTime, endDateTime) {
    const start = new Date(startDateTime);
    const end = new Date(endDateTime);
    return Math.round((end.getTime() - start.getTime()) / (1e3 * 60));
  }
  /**
   * Get available time slots for a given date range
   * @param startDate - Start date in YYYY-MM-DD format
   * @param endDate - End date in YYYY-MM-DD format
   * @returns Array of available time slots
   */
  async getAvailableSlots(startDate, endDate) {
    if (!this.isInitialized || !this.auth) {
      console.log("Google Calendar service not initialized, cannot check availability");
      return [];
    }
    try {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const allSlots = this.generateBusinessHourSlots(start, end);
      const existingEvents = await this.getExistingEvents(start, end);
      const availableSlots = allSlots.map((slot) => ({
        date: slot.date,
        timeSlot: slot.timeSlot,
        available: !this.hasConflict(slot, existingEvents)
      }));
      console.log(`Found ${availableSlots.filter((s) => s.available).length} available slots out of ${availableSlots.length} total slots`);
      return availableSlots;
    } catch (error) {
      console.error("Error checking calendar availability:", error.message);
      return [];
    }
  }
  /**
   * Generate all possible 30-minute slots during business hours (09:00-17:30)
   * Excludes weekends
   */
  generateBusinessHourSlots(startDate, endDate) {
    const slots = [];
    const current = new Date(startDate);
    const businessStart = 9;
    const businessEnd = 17;
    const slotDuration = 30;
    while (current <= endDate) {
      if (!this.isWeekend(current)) {
        const dateStr = current.toISOString().split("T")[0];
        for (let hour = businessStart; hour <= businessEnd; hour++) {
          for (let minute = 0; minute < 60; minute += slotDuration) {
            if (hour === businessEnd && minute > 0) {
              break;
            }
            const startTime = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
            const endMinute = minute + slotDuration;
            const endHour = endMinute >= 60 ? hour + 1 : hour;
            const finalMinute = endMinute >= 60 ? endMinute - 60 : endMinute;
            const endTime = `${endHour.toString().padStart(2, "0")}:${finalMinute.toString().padStart(2, "0")}`;
            slots.push({
              date: dateStr,
              timeSlot: `${startTime}-${endTime}`,
              available: true
              // Will be updated based on conflicts
            });
          }
        }
      }
      current.setDate(current.getDate() + 1);
    }
    return slots;
  }
  /**
   * Check if a date is weekend (Saturday or Sunday)
   */
  isWeekend(date) {
    const day = date.getDay();
    return day === 0 || day === 6;
  }
  /**
   * Get existing events from Google Calendar for the specified date range
   */
  async getExistingEvents(startDate, endDate) {
    try {
      const timeMin = startDate.toISOString();
      const timeMax = endDate.toISOString();
      const response = await this.calendar.events.list({
        calendarId: "primary",
        timeMin,
        timeMax,
        singleEvents: true,
        orderBy: "startTime"
      });
      const events = [];
      if (response.data.items) {
        for (const event of response.data.items) {
          if (event.start && event.end) {
            const startTime = event.start.dateTime ? new Date(event.start.dateTime) : /* @__PURE__ */ new Date(event.start.date + "T00:00:00");
            const endTime = event.end.dateTime ? new Date(event.end.dateTime) : /* @__PURE__ */ new Date(event.end.date + "T23:59:59");
            events.push({
              start: startTime,
              end: endTime,
              summary: event.summary
            });
          }
        }
      }
      console.log(`Found ${events.length} existing events in the specified date range`);
      return events;
    } catch (error) {
      console.error("Error fetching existing events:", error.message);
      return [];
    }
  }
  /**
   * Check if a time slot conflicts with existing events
   */
  hasConflict(slot, existingEvents) {
    const [startTime, endTime] = slot.timeSlot.split("-");
    const [startHour, startMinute] = startTime.split(":").map(Number);
    const [endHour, endMinute] = endTime.split(":").map(Number);
    const slotStart = /* @__PURE__ */ new Date(slot.date + "T" + startTime + ":00.000-03:00");
    const slotEnd = /* @__PURE__ */ new Date(slot.date + "T" + endTime + ":00.000-03:00");
    for (const event of existingEvents) {
      if (slotStart < event.end && event.start < slotEnd) {
        console.log(`Conflict found for slot ${slot.date} ${slot.timeSlot} with event: ${event.summary || "Untitled"}`);
        return true;
      }
    }
    return false;
  }
  /**
   * Initialize Google Calendar service with OAuth2 or Service Account authentication
   */
  async initialize() {
    try {
      const clientId = process.env.GOOGLE_CLIENT_ID;
      const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
      if (clientId && clientSecret) {
        console.log("Attempting to initialize Google Calendar with OAuth2 credentials...");
        const oauth2Client = new google.auth.OAuth2(
          clientId,
          clientSecret,
          "http://localhost:5000/auth/google/callback"
          // redirect URI
        );
        const refreshToken = process.env.GOOGLE_REFRESH_TOKEN;
        const accessToken = process.env.GOOGLE_ACCESS_TOKEN;
        if (refreshToken) {
          oauth2Client.setCredentials({
            refresh_token: refreshToken
          });
          try {
            const { credentials } = await oauth2Client.refreshAccessToken();
            oauth2Client.setCredentials(credentials);
            this.auth = oauth2Client;
            this.calendar = google.calendar({ version: "v3", auth: this.auth });
            this.isInitialized = true;
            console.log("Google Calendar service initialized successfully with OAuth2 (refresh token)");
            return true;
          } catch (refreshError) {
            console.log("Failed to refresh OAuth2 token:", refreshError.message);
          }
        } else if (accessToken) {
          oauth2Client.setCredentials({
            access_token: accessToken
          });
          this.auth = oauth2Client;
          this.calendar = google.calendar({ version: "v3", auth: this.auth });
          this.isInitialized = true;
          console.log("Google Calendar service initialized successfully with OAuth2 (access token)");
          return true;
        } else {
          console.log("OAuth2 credentials found but no refresh/access token. Manual authorization required.");
          console.log("Visit this URL to authorize the application:");
          const authUrl = oauth2Client.generateAuthUrl({
            access_type: "offline",
            scope: [
              "https://www.googleapis.com/auth/calendar",
              "https://www.googleapis.com/auth/calendar.events"
            ]
          });
          console.log(authUrl);
        }
      }
      const serviceAccountKey = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;
      if (serviceAccountKey) {
        console.log("Attempting to initialize Google Calendar with Service Account...");
        const key = JSON.parse(serviceAccountKey);
        this.auth = new google.auth.JWT({
          email: key.client_email,
          key: key.private_key,
          scopes: [
            "https://www.googleapis.com/auth/calendar",
            "https://www.googleapis.com/auth/calendar.events"
          ],
          // If you want to impersonate a specific user (domain-wide delegation)
          subject: process.env.GOOGLE_CALENDAR_DELEGATE
        });
        await this.auth.authorize();
        this.calendar = google.calendar({ version: "v3", auth: this.auth });
        this.isInitialized = true;
        console.log("Google Calendar service initialized successfully with Service Account");
        return true;
      }
      console.log("Google Calendar service: No valid authentication credentials found (OAuth2 or Service Account), calendar integration disabled");
      return false;
    } catch (error) {
      console.error("Failed to initialize Google Calendar service:", error.message);
      this.isInitialized = false;
      return false;
    }
  }
};
var googleCalendarService = new GoogleCalendarService();

// server/routes.ts
var rateLimitStore = /* @__PURE__ */ new Map();
var rateLimit = (maxRequests, windowMs) => {
  return (req, res, next) => {
    const clientIP = req.ip || req.connection.remoteAddress || "127.0.0.1";
    const now = Date.now();
    const key = `${clientIP}_${req.path}`;
    const current = rateLimitStore.get(key);
    if (!current || current.resetTime < now) {
      rateLimitStore.set(key, { count: 1, resetTime: now + windowMs });
      return next();
    }
    if (current.count >= maxRequests) {
      return res.status(429).json({
        message: "Muitas tentativas. Tente novamente em alguns minutos.",
        retryAfter: Math.ceil((current.resetTime - now) / 1e3)
      });
    }
    current.count++;
    rateLimitStore.set(key, current);
    next();
  };
};
var detectUserIntent = (message, conversationHistory = []) => {
  const text2 = message.toLowerCase();
  const pricingPatterns = [
    /preço|valor|custa|caro|barato|investimento|mensalidade|plano/,
    /quanto (custa|é|fica)|valor do|preço do/,
    /orçamento|cotação|proposta comercial/
  ];
  const demoPatterns = [
    /demo|demonstração|como funciona|ver funcionando|teste/,
    /mostrar|apresentar|conhecer|testar/,
    /exemplo|agendar|reunião|apresentação/
  ];
  const roiPatterns = [
    /resultado|roi|retorno|economia|economizar/,
    /quanto vou ganhar|vale a pena|compensa/,
    /case|caso de sucesso|cliente|referência/
  ];
  const businessTypes = {
    "clinica": /clínica|médico|dentista|fisioterapeuta|psicólogo|saúde/,
    "escritorio": /advogado|contabilidade|escritório|consultoria|auditoria/,
    "ecommerce": /loja|e-commerce|vendas online|marketplace|produto/,
    "imobiliaria": /imóvel|corretor|imobiliária|apartamento|casa/,
    "agencia": /agência|marketing|publicidade|design|criativo/,
    "servicos": /serviço|manutenção|reforma|instalação|técnico/,
    "educacao": /escola|curso|educação|ensino|professor|faculdade/,
    "consultoria": /consultor|consultoria|coach|mentoria|treinamento/
  };
  const objectionPatterns = {
    "price": /caro|muito dinheiro|não tenho|orçamento apertado/,
    "complexity": /complexo|difícil|complicado|não entendo/,
    "time": /não tenho tempo|corrido|ocupado/,
    "trust": /não confio|não acredito|golpe|enganação/,
    "competitors": /concorrente|outro sistema|já uso/
  };
  let businessType;
  for (const [type, pattern] of Object.entries(businessTypes)) {
    if (pattern.test(text2)) {
      businessType = type;
      break;
    }
  }
  let painPoint;
  if (/perco lead|não respondo|demora|24h|fim de semana/.test(text2)) painPoint = "response_time";
  else if (/não consigo agendar|agenda|calendário/.test(text2)) painPoint = "scheduling";
  else if (/muito manual|perco tempo|repetitivo/.test(text2)) painPoint = "automation";
  else if (/não sei qualificar|lead ruim|perco tempo/.test(text2)) painPoint = "qualification";
  if (pricingPatterns.some((p) => p.test(text2))) {
    return { category: "pricing", confidence: 0.9, entities: [], businessType, painPoint };
  }
  if (demoPatterns.some((p) => p.test(text2))) {
    return { category: "demo", confidence: 0.9, entities: [], businessType, painPoint };
  }
  if (roiPatterns.some((p) => p.test(text2))) {
    return { category: "roi", confidence: 0.9, entities: [], businessType, painPoint };
  }
  for (const [type, pattern] of Object.entries(objectionPatterns)) {
    if (pattern.test(text2)) {
      return { category: "objection", confidence: 0.8, entities: [type], businessType, painPoint };
    }
  }
  if (/olá|oi|bom dia|boa tarde|boa noite|preciso de ajuda/.test(text2)) {
    return { category: "greeting", confidence: 0.7, entities: [], businessType, painPoint };
  }
  if (businessType) {
    return { category: "business_type", confidence: 0.8, entities: [businessType], businessType, painPoint };
  }
  if (/quantos lead|volume|recebo|por mês|whatsapp/.test(text2)) {
    return { category: "qualification", confidence: 0.8, entities: [], businessType, painPoint };
  }
  return { category: "greeting", confidence: 0.5, entities: [], businessType, painPoint };
};
var generateContextualResponse = (intent, state, conversationHistory = []) => {
  const newState = { ...state };
  if (intent.businessType) newState.businessType = intent.businessType;
  if (intent.painPoint) {
    if (!newState.painPoints) newState.painPoints = [];
    if (!newState.painPoints.includes(intent.painPoint)) {
      newState.painPoints.push(intent.painPoint);
    }
  }
  newState.lastIntent = intent.category;
  let response = "";
  let quickReplies = [];
  switch (intent.category) {
    case "greeting":
      if (state.phase === "introduction") {
        response = "Ol\xE1! \u{1F44B} Sou especialista em automa\xE7\xE3o WhatsApp da Secret\xE1ria IA. Ajudo empresas a converter mais leads em clientes. \n\nQual \xE9 o seu tipo de neg\xF3cio?";
        quickReplies = ["Cl\xEDnica/Consult\xF3rio", "E-commerce", "Imobili\xE1ria", "Ag\xEAncia", "Outro"];
        newState.phase = "discovery";
      }
      break;
    case "business_type":
      const businessResponses = {
        "clinica": "Perfeito! Trabalho muito com cl\xEDnicas. Dr. Silva, por exemplo, aumentou seus agendamentos de 23 para 67 por m\xEAs com nossa automa\xE7\xE3o. \n\nQual seu maior desafio: perder leads fora do hor\xE1rio ou dificuldade para agendar?",
        "ecommerce": "\xD3timo! E-commerces que automatizam WhatsApp vendem 73% mais. A Loja do Jo\xE3o aumentou o ticket m\xE9dio em R$ 340 s\xF3 com follow-up autom\xE1tico. \n\nSeu maior problema \xE9 abandono de carrinho ou leads que n\xE3o convertem?",
        "imobiliaria": "Excelente! Imobili\xE1rias perdem 68% dos leads em 10 minutos. A Im\xF3veis Premium fechou 12 vendas extras s\xF3 no primeiro m\xEAs. \n\nO que mais te preocupa: leads frios ou dificuldade para agendar visitas?",
        "agencia": "Show! Ag\xEAncias que automatizam WhatsApp conseguem mais clientes e entregam melhor. A Ag\xEAncia Digital dobrou os leads qualificados. \n\nSeu gargalo \xE9 gera\xE7\xE3o de leads ou qualifica\xE7\xE3o dos prospects?"
      };
      response = businessResponses[intent.businessType] || "Entendi! Independente do segmento, a automa\xE7\xE3o WhatsApp pode revolucionar seus resultados. \n\nQue tipo de desafio voc\xEA enfrenta com leads hoje?";
      quickReplies = ["Perco muitos leads", "Demoro para responder", "Dif\xEDcil agendar", "Leads n\xE3o qualificados"];
      newState.phase = "qualification";
      break;
    case "pricing":
      if (!state.businessType) {
        response = "Antes de falar sobre investimento, preciso entender seu neg\xF3cio para calcular seu ROI real. \n\nQual seu tipo de empresa?";
        quickReplies = ["Cl\xEDnica", "E-commerce", "Imobili\xE1ria", "Ag\xEAncia", "Outro"];
      } else {
        response = `Nossos planos come\xE7am em R$ 297/m\xEAs, mas antes de falar sobre investimento, que tal calculamos quanto voc\xEA est\xE1 PERDENDO sem automa\xE7\xE3o? 

${state.businessType === "clinica" ? "Cl\xEDnicas" : "Empresas do seu segmento"} perdem em m\xE9dia R$ 2.847/m\xEAs sem automa\xE7\xE3o. 

Quantos leads voc\xEA recebe por WhatsApp mensalmente?`;
        quickReplies = ["10-30 leads", "30-100 leads", "100+ leads", "N\xE3o sei ao certo"];
      }
      newState.phase = "qualification";
      break;
    case "roi":
      response = "Excelente pergunta! \u{1F4CA} Nossos clientes documentam ROI m\xE9dio de 156% em 90 dias. \n\n" + (state.businessType === "clinica" ? "Dr. Silva economizou R$ 2.200/m\xEAs s\xF3 em sal\xE1rio de recepcionista e aumentou agendamentos em 187%." : "Empresas similares \xE0 sua economizam em m\xE9dia R$ 2.847/m\xEAs e aumentam convers\xF5es em 73%.") + "\n\nQuer que eu calcule seu ROI espec\xEDfico? Preciso saber quantos leads voc\xEA recebe mensalmente.";
      quickReplies = ["Calcular meu ROI", "Ver casos de sucesso", "Agendar demonstra\xE7\xE3o"];
      newState.phase = "qualification";
      break;
    case "demo":
      response = "Claro! Nossa demonstra\xE7\xE3o personalizada mostra exatamente como a automa\xE7\xE3o funcionaria no seu neg\xF3cio. \n\nEm 15 minutos voc\xEA ver\xE1: \n\u2022 Como automatizar o primeiro contato \n\u2022 Sistema de qualifica\xE7\xE3o inteligente \n\u2022 Agendamento autom\xE1tico \n\u2022 Follow-ups que convertem \n\nQual melhor hor\xE1rio para voc\xEA?";
      quickReplies = ["Manh\xE3 (9h-12h)", "Tarde (14h-17h)", "Prefiro escolher"];
      newState.phase = "demo_booking";
      break;
    case "objection":
      const objectionResponses = {
        "price": "Entendo a preocupa\xE7\xE3o com investimento. Mas veja: se voc\xEA perde apenas 5 leads por m\xEAs por demora na resposta, j\xE1 s\xE3o R$ 1.500+ de preju\xEDzo (considerando ticket m\xE9dio R$ 300). \n\nNosso sistema se paga em menos de 15 dias. Quer calcular seu ROI real?",
        "complexity": "Que bom que perguntou! Nossa solu\xE7\xE3o \xE9 plug-and-play. Em 2 horas est\xE1 funcionando. O Dr. Silva disse: 'Pensei que seria complicado, mas em 1 dia j\xE1 estava respondendo sozinho'. \n\nQuer ver como \xE9 simples na pr\xE1tica?",
        "time": "Perfeito! Justamente para pessoas ocupadas como voc\xEA que criamos a automa\xE7\xE3o. Voc\xEA ganha 40h/m\xEAs que gastava respondendo WhatsApp. \n\nImplementa\xE7\xE3o \xE9 em 2h e depois funciona sozinho. Vale a pena ver, n\xE3o acha?",
        "trust": "Compreendo totalmente! Por isso oferecemos garantia de funcionamento - cancelamento livre a qualquer momento. Mais de 300 empresas j\xE1 economizam milhares mensalmente. \n\nQue tal come\xE7ar agora? Setup em at\xE9 24h.",
        "competitors": "Interessante! Qual sistema voc\xEA usa? Posso mostrar nossa compara\xE7\xE3o. Geralmente migramos clientes de outros sistemas porque oferecemos 3x mais automa\xE7\xF5es pelo mesmo pre\xE7o. \n\nQuer ver as diferen\xE7as?"
      };
      const objectionType = intent.entities[0] || "price";
      response = objectionResponses[objectionType];
      quickReplies = ["Quero calcular ROI", "Ver demonstra\xE7\xE3o", "Come\xE7ar agora"];
      break;
    case "qualification":
      response = "Perfeito! Com essas informa\xE7\xF5es consigo calcular seu ROI personalizado. \n\nCom base no SEBRAE: 68% dos leads s\xE3o perdidos ap\xF3s 10 min sem resposta. \n\nVoc\xEA provavelmente est\xE1 perdendo R$ 1.500-3.000/m\xEAs. \n\nQuer ver o c\xE1lculo detalhado do seu caso?";
      quickReplies = ["Sim, calcular ROI", "Agendar demonstra\xE7\xE3o", "Ver casos similares"];
      newState.phase = "closing";
      break;
    default:
      response = "Sou especialista em automa\xE7\xE3o WhatsApp que pode revolucionar seus resultados. \n\nO que mais te interessa saber: pre\xE7os, demonstra\xE7\xE3o ou casos de sucesso?";
      quickReplies = ["Ver pre\xE7os", "Agendar demo", "Casos de sucesso"];
  }
  return { response, newState, quickReplies };
};
var analyzeSentiment = async (text2) => {
  const positiveWords = ["\xF3timo", "excelente", "bom", "interessante", "quero", "preciso", "sim", "perfeito"];
  const negativeWords = ["ruim", "caro", "n\xE3o", "imposs\xEDvel", "dif\xEDcil", "complicado"];
  const lowerText = text2.toLowerCase();
  const hasPositive = positiveWords.some((word) => lowerText.includes(word));
  const hasNegative = negativeWords.some((word) => lowerText.includes(word));
  let rating = 3;
  if (hasPositive && !hasNegative) rating = 4;
  if (hasPositive && hasNegative) rating = 3;
  if (!hasPositive && hasNegative) rating = 2;
  if (hasPositive && (lowerText.includes("\xF3timo") || lowerText.includes("excelente"))) rating = 5;
  return { rating, confidence: 0.8 };
};
var stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-10-16"
}) : null;
async function registerRoutes(app2) {
  app2.post("/api/leads", rateLimit(5, 3e5), async (req, res) => {
    try {
      const leadData = {
        ...req.body,
        lgpdConsentDate: /* @__PURE__ */ new Date()
        // Automatically set consent timestamp
      };
      if (!leadData.lgpdConsent) {
        return res.status(400).json({
          message: "Consentimento LGPD \xE9 obrigat\xF3rio para processar seus dados"
        });
      }
      let score = 0;
      if (leadData.companySize === "small") score += 25;
      else if (leadData.companySize === "medium") score += 35;
      else if (leadData.companySize === "large") score += 30;
      else score += 15;
      if (leadData.revenue === "medium") score += 30;
      else if (leadData.revenue === "high") score += 35;
      else if (leadData.revenue === "enterprise") score += 25;
      else score += 10;
      if (leadData.leadsVolume === "medium") score += 25;
      else if (leadData.leadsVolume === "high") score += 30;
      else if (leadData.leadsVolume === "enterprise") score += 15;
      else score += 10;
      if (leadData.timeline === "immediate") score += 20;
      else if (leadData.timeline === "month") score += 15;
      else if (leadData.timeline === "quarter") score += 10;
      else score += 5;
      const leadForInsert = {
        ...leadData,
        score,
        lgpdConsent: true,
        lgpdConsentDate: /* @__PURE__ */ new Date()
      };
      const lead = await storage.createLead(leadForInsert);
      res.json({
        id: lead.id,
        score: lead.score,
        status: lead.status,
        message: "Qualifica\xE7\xE3o enviada com sucesso! Sua proposta personalizada ser\xE1 enviada em at\xE9 2 horas."
      });
    } catch (error) {
      res.status(400).json({ message: "Error creating lead: " + error.message });
    }
  });
  app2.post("/api/create-payment-intent", async (req, res) => {
    if (!stripe) {
      return res.status(500).json({ message: "Stripe n\xE3o configurado. Configure STRIPE_SECRET_KEY." });
    }
    try {
      const { plan = "professional" } = req.body;
      const serverPlans = {
        starter: { amount: 29700, description: "Plano Starter - Secret\xE1ria IA" },
        // R$ 297,00
        professional: { amount: 59700, description: "Plano Profissional - Secret\xE1ria IA" },
        // R$ 597,00
        enterprise: { amount: 119700, description: "Plano Enterprise - Secret\xE1ria IA" }
        // R$ 1.197,00
      };
      const selectedPlan = serverPlans[plan];
      if (!selectedPlan) {
        return res.status(400).json({ message: "Plano inv\xE1lido. Use: starter, professional ou enterprise." });
      }
      const paymentIntent = await stripe.paymentIntents.create({
        amount: selectedPlan.amount,
        currency: "brl",
        description: selectedPlan.description,
        metadata: {
          source: "secretaria_ai_platform",
          plan
        }
      });
      res.json({
        clientSecret: paymentIntent.client_secret,
        amount: selectedPlan.amount,
        description: selectedPlan.description
      });
    } catch (error) {
      console.error("Stripe payment intent error:", error);
      res.status(500).json({ message: "Erro ao criar pagamento: " + error.message });
    }
  });
  app2.post("/api/create-subscription", async (req, res) => {
    if (!stripe) {
      return res.status(500).json({ message: "Stripe n\xE3o configurado. Configure STRIPE_SECRET_KEY." });
    }
    try {
      const { email, name, plan = "professional" } = req.body;
      if (!email || !name) {
        return res.status(400).json({ message: "Email e nome s\xE3o obrigat\xF3rios." });
      }
      const serverPlans = {
        starter: process.env.STRIPE_PRICE_STARTER,
        professional: process.env.STRIPE_PRICE_PROFESSIONAL,
        enterprise: process.env.STRIPE_PRICE_ENTERPRISE
      };
      const priceId = serverPlans[plan];
      if (!priceId) {
        return res.status(400).json({ message: "Plano inv\xE1lido ou n\xE3o configurado no servidor." });
      }
      const customer = await stripe.customers.create({
        email,
        name,
        metadata: {
          source: "secretaria_ai_platform",
          plan
        }
      });
      const subscription = await stripe.subscriptions.create({
        customer: customer.id,
        items: [{ price: priceId }],
        payment_behavior: "default_incomplete",
        expand: ["latest_invoice.payment_intent"],
        metadata: {
          plan
        }
      });
      const invoice = subscription.latest_invoice;
      res.json({
        subscriptionId: subscription.id,
        clientSecret: invoice.payment_intent.client_secret,
        customerId: customer.id,
        plan
      });
    } catch (error) {
      console.error("Stripe subscription error:", error);
      res.status(500).json({ message: "Erro ao criar assinatura: " + error.message });
    }
  });
  app2.post("/api/calculate-roi", async (req, res) => {
    try {
      const { leads: leads2, ticket, hours, businessType } = req.body;
      const lostLeads = Math.round(leads2 * 0.68);
      const lostRevenue = lostLeads * ticket;
      const timeCost = hours * 30 * 40;
      const totalSavings = lostRevenue + timeCost;
      const annualSavings = totalSavings * 12;
      const investment = 597 * 12;
      const roi = (annualSavings - investment) / investment * 100;
      res.json({
        lostLeads,
        lostRevenue,
        timeCost,
        totalSavings,
        annualSavings,
        roi: Math.round(roi)
      });
    } catch (error) {
      res.status(500).json({ message: "Error calculating ROI: " + error.message });
    }
  });
  app2.get("/api/availability", async (req, res) => {
    try {
      const { startDate, endDate } = req.query;
      if (!startDate || !endDate) {
        return res.status(400).json({
          message: "startDate e endDate s\xE3o obrigat\xF3rios. Formato: YYYY-MM-DD"
        });
      }
      const availableSlots = await googleCalendarService.getAvailableSlots(
        startDate,
        endDate
      );
      res.json({
        startDate,
        endDate,
        totalSlots: availableSlots.length,
        availableSlots: availableSlots.filter((slot) => slot.available).length,
        slots: availableSlots
      });
    } catch (error) {
      console.error("Error checking availability:", error);
      res.status(500).json({
        message: "Erro ao verificar disponibilidade: " + error.message
      });
    }
  });
  app2.get("/api/available-slots", async (req, res) => {
    try {
      const { startDate, endDate, duration } = req.query;
      const today = /* @__PURE__ */ new Date();
      const defaultStartDate = today.toISOString().split("T")[0];
      const thirtyDaysLater = new Date(today);
      thirtyDaysLater.setDate(today.getDate() + 30);
      const defaultEndDate = thirtyDaysLater.toISOString().split("T")[0];
      const finalStartDate = startDate || defaultStartDate;
      const finalEndDate = endDate || defaultEndDate;
      const finalDuration = parseInt(duration || "30");
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(finalStartDate) || !dateRegex.test(finalEndDate)) {
        return res.status(400).json({
          message: "Formato de data inv\xE1lido. Use YYYY-MM-DD"
        });
      }
      const startDateObj = new Date(finalStartDate);
      const endDateObj = new Date(finalEndDate);
      if (startDateObj > endDateObj) {
        return res.status(400).json({
          message: "Data de in\xEDcio deve ser anterior \xE0 data de fim"
        });
      }
      if (finalDuration < 15 || finalDuration > 120) {
        return res.status(400).json({
          message: "Dura\xE7\xE3o deve estar entre 15 e 120 minutos"
        });
      }
      const availableSlots = await googleCalendarService.getAvailableSlots(
        finalStartDate,
        finalEndDate
      );
      const groupedSlots = {};
      availableSlots.forEach((slot) => {
        if (!groupedSlots[slot.date]) {
          groupedSlots[slot.date] = [];
        }
        const startTime = slot.timeSlot.split("-")[0];
        groupedSlots[slot.date].push({
          timeSlot: startTime,
          available: slot.available
        });
      });
      const totalDays = Math.ceil((endDateObj.getTime() - startDateObj.getTime()) / (1e3 * 60 * 60 * 24)) + 1;
      const totalSlots = availableSlots.length;
      res.json({
        availableSlots: groupedSlots,
        totalDays,
        totalSlots,
        parameters: {
          startDate: finalStartDate,
          endDate: finalEndDate,
          duration: finalDuration
        }
      });
    } catch (error) {
      console.error("Error fetching available slots:", error);
      res.status(500).json({
        message: "Erro ao buscar hor\xE1rios dispon\xEDveis: " + error.message
      });
    }
  });
  app2.post("/api/chat", async (req, res) => {
    try {
      const { message, sessionId, leadId } = req.body;
      let session;
      if (sessionId) {
        session = await storage.getChatSession(sessionId);
      }
      if (!session) {
        session = await storage.createChatSession({
          leadId: leadId || null,
          messages: []
        });
      }
      const messages = session.messages || [];
      const conversationHistory = messages.slice(-6);
      let conversationState = {
        phase: "introduction",
        ...session.status ? { phase: session.status } : {}
      };
      const lastAssistantMessage = messages.filter((m) => m.role === "assistant").slice(-1)[0];
      if (lastAssistantMessage && lastAssistantMessage.conversationState) {
        conversationState = lastAssistantMessage.conversationState;
      }
      const userIntent = detectUserIntent(message, conversationHistory);
      const { response: aiResponse, newState, quickReplies } = generateContextualResponse(
        userIntent,
        conversationState,
        conversationHistory
      );
      const sentiment = await analyzeSentiment(message);
      messages.push({
        role: "user",
        content: message,
        timestamp: /* @__PURE__ */ new Date(),
        intent: userIntent
      });
      messages.push({
        role: "assistant",
        content: aiResponse,
        timestamp: /* @__PURE__ */ new Date(),
        sentiment,
        conversationState: newState,
        quickReplies,
        intent: userIntent.category
      });
      const updatedSession = await storage.updateChatMessages(session.id, messages);
      let leadScore = 0;
      if (newState.businessType) leadScore += 20;
      if (newState.painPoints && newState.painPoints.length > 0) leadScore += 30;
      if (userIntent.category === "demo" || userIntent.category === "pricing") leadScore += 25;
      if (sentiment.rating >= 4) leadScore += 25;
      newState.leadScore = leadScore;
      res.json({
        response: aiResponse,
        sessionId: session.id,
        sentiment,
        quickReplies,
        conversationState: newState,
        intent: userIntent,
        leadScore
      });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ message: "Error processing chat: " + error.message });
    }
  });
  app2.post("/api/onboarding-survey", async (req, res) => {
    try {
      const surveyData = insertOnboardingSurveySchema.parse(req.body);
      console.log("Saving onboarding survey data:", JSON.stringify(surveyData, null, 2));
      const survey = await storage.createOnboardingSurvey(surveyData);
      console.log("Onboarding survey saved successfully:", survey.id);
      res.json({
        id: survey.id,
        status: survey.status,
        message: "Question\xE1rio de onboarding enviado com sucesso! Nossa equipe entrar\xE1 em contato em at\xE9 24h para iniciar a configura\xE7\xE3o."
      });
    } catch (error) {
      console.error("Error saving onboarding survey:", error);
      res.status(400).json({ message: "Erro ao salvar question\xE1rio: " + error.message });
    }
  });
  app2.post("/api/demos", async (req, res) => {
    try {
      const demoData = insertDemoSchema.parse(req.body);
      const timeZone = req.body.timeZone || "America/Sao_Paulo";
      const demo = await storage.createDemo(demoData);
      const notes = demoData.notes || "";
      const demoTypeMatch = notes.match(/^(full|quick)/);
      const contactMatch = notes.match(/Contato: ([^(]+)\(([^,]+),\s*([^)]+)\)\s*-\s*([^|]+)/);
      const getDemoDuration = (type) => {
        switch (type) {
          case "quick":
            return 15;
          default:
            return 30;
        }
      };
      const getDemoTitle = (type) => {
        switch (type) {
          case "quick":
            return "Demo R\xE1pido - Secret\xE1ria IA";
          default:
            return "Demonstra\xE7\xE3o Completa - Secret\xE1ria IA";
        }
      };
      if (contactMatch) {
        const [, contactName, email, phone, company] = contactMatch;
        const demoType = demoTypeMatch?.[1] || "full";
        const duration = getDemoDuration(demoType);
        const startTime = new Date(demoData.scheduledDate);
        const endTime = new Date(startTime.getTime() + duration * 6e4);
        const calendarEventData = {
          summary: getDemoTitle(demoType),
          description: `
Demonstra\xE7\xE3o da Secret\xE1ria IA

Cliente: ${contactName.trim()}
Empresa: ${company.trim()}
Telefone: ${phone.trim()}
Tipo: ${getDemoTitle(demoType)}
Dura\xE7\xE3o: ${duration} minutos

${notes.split("|").slice(2).join("|").trim() || "Sem observa\xE7\xF5es adicionais"}

---
Plataforma de Automa\xE7\xE3o WhatsApp
Secret\xE1ria IA - Nexus Intelligence
          `.trim(),
          startDateTime: startTime.toISOString(),
          endDateTime: endTime.toISOString(),
          timeZone,
          attendeeEmail: email.trim(),
          attendeeName: contactName.trim()
        };
        googleCalendarService.createDemoEvent(calendarEventData).catch((error) => {
          console.error("Failed to create calendar event for demo:", demo.id, error);
        });
      } else {
        console.log("No contact information found in demo notes, skipping calendar event creation");
      }
      res.json(demo);
    } catch (error) {
      res.status(400).json({ message: "Error scheduling demo: " + error.message });
    }
  });
  const calculateScore = (data) => {
    let score = 0;
    if (data.companySize === "small" || data.tamanhoEmpresa === "small") score += 25;
    else if (data.companySize === "medium" || data.tamanhoEmpresa === "medium") score += 35;
    else if (data.companySize === "large" || data.tamanhoEmpresa === "large") score += 30;
    else score += 15;
    if (data.revenue === "medium" || data.receita === "medium") score += 30;
    else if (data.revenue === "high" || data.receita === "high") score += 35;
    else if (data.revenue === "enterprise" || data.receita === "enterprise") score += 25;
    else score += 10;
    if (data.leadsVolume === "medium" || data.volumeLeads === "medium") score += 25;
    else if (data.leadsVolume === "high" || data.volumeLeads === "high") score += 30;
    else if (data.leadsVolume === "enterprise" || data.volumeLeads === "enterprise") score += 15;
    else score += 10;
    if (data.timeline === "immediate") score += 20;
    else if (data.timeline === "month") score += 15;
    else if (data.timeline === "quarter") score += 10;
    else score += 5;
    return Math.min(score, 100);
  };
  app2.post("/api/formulario-personalizado", rateLimit(3, 3e5), async (req, res) => {
    try {
      const formularioData = req.body;
      const requiredFields = [
        "nome",
        "email",
        "telefone",
        "empresa",
        "tamanhoEmpresa",
        "receita",
        "volumeLeads",
        "pontosDor",
        "timeline",
        "decisor",
        "lgpdConsent",
        "lgpdConsentDate"
      ];
      for (const field of requiredFields) {
        if (!formularioData[field]) {
          return res.status(400).json({
            success: false,
            message: `Campo obrigat\xF3rio faltando: ${field}`
          });
        }
      }
      const score = calculateScore(formularioData);
      const calculateRecommendedPlan = (score2) => {
        if (score2 >= 90) return "enterprise";
        if (score2 >= 70) return "professional";
        if (score2 >= 50) return "business";
        return "starter";
      };
      const planoRecomendado = calculateRecommendedPlan(score);
      const dataToInsert = {
        ...formularioData,
        score,
        planoRecomendado,
        lgpdConsent: formularioData.lgpdConsent === true,
        lgpdConsentDate: formularioData.lgpdConsentDate ? new Date(formularioData.lgpdConsentDate) : /* @__PURE__ */ new Date(),
        origem: formularioData.origem || "formulario_personalizado",
        status: formularioData.status || "novo"
      };
      const formulario = await storage.createFormularioPersonalizado(dataToInsert);
      res.status(201).json({
        success: true,
        formulario,
        score,
        message: "Formul\xE1rio personalizado criado com sucesso"
      });
    } catch (error) {
      console.error("Error creating formulario personalizado:", error);
      res.status(400).json({
        success: false,
        message: error.message || "Erro ao criar formul\xE1rio personalizado"
      });
    }
  });
  app2.get("/api/formulario-personalizado/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const formulario = await storage.getFormularioPersonalizado(id);
      if (!formulario) {
        return res.status(404).json({ message: "Formul\xE1rio n\xE3o encontrado" });
      }
      res.json(formulario);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });
  const createAndSendConfirmationEmail = async (reuniao, calendarLink, scheduledDate) => {
    try {
      const dateFormatted = format(scheduledDate, "dd/MM/yyyy '\xE0s' HH:mm", { locale: ptBR });
      const emailSubject = `Confirma\xE7\xE3o de Agendamento - ${reuniao.tipoReuniao === "demo" ? "Demonstra\xE7\xE3o" : "Reuni\xE3o"} Secret\xE1ria IA`;
      const emailHtmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Confirma\xE7\xE3o de Agendamento</title>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background-color: #2563eb; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
                .content { background-color: #f8fafc; padding: 30px; border-radius: 0 0 8px 8px; }
                .meeting-details { background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #2563eb; }
                .calendar-button { display: inline-block; background-color: #16a34a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; font-weight: bold; }
                .calendar-button:hover { background-color: #15803d; }
                .footer { text-align: center; margin-top: 30px; font-size: 14px; color: #666; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>\u{1F916} Agendamento Confirmado!</h1>
                    <p>Sua ${reuniao.tipoReuniao === "demo" ? "demonstra\xE7\xE3o" : "reuni\xE3o"} com a Secret\xE1ria IA foi agendada com sucesso.</p>
                </div>
                
                <div class="content">
                    <div class="meeting-details">
                        <h2>\u{1F4C5} Detalhes do Agendamento</h2>
                        <p><strong>Data e Hora:</strong> ${dateFormatted}</p>
                        <p><strong>Dura\xE7\xE3o:</strong> ${reuniao.duracao} minutos</p>
                        <p><strong>Plataforma:</strong> ${reuniao.plataforma}</p>
                        <p><strong>Objetivo:</strong> ${reuniao.objetivoReuniao}</p>
                        
                        <h3>\u{1F464} Seus Dados</h3>
                        <p><strong>Nome:</strong> ${reuniao.nomeProspecto}</p>
                        <p><strong>Empresa:</strong> ${reuniao.empresaProspecto}</p>
                        <p><strong>Email:</strong> ${reuniao.emailProspecto}</p>
                        ${reuniao.telefoneProspecto ? `<p><strong>Telefone:</strong> ${reuniao.telefoneProspecto}</p>` : ""}
                    </div>
                    
                    ${calendarLink ? `
                        <div style="text-align: center; margin: 30px 0;">
                            <h3>\u{1F4C5} Adicionar ao seu Google Calendar</h3>
                            <p>Clique no bot\xE3o abaixo para adicionar este evento ao seu calend\xE1rio pessoal:</p>
                            <a href="${calendarLink}" target="_blank" class="calendar-button">
                                \u{1F4C5} Adicionar ao Google Calendar
                            </a>
                            <p style="font-size: 14px; color: #666; margin-top: 10px;">
                                Este link abrir\xE1 o Google Calendar com o evento pr\xE9-preenchido para voc\xEA salvar.
                            </p>
                        </div>
                    ` : ""}
                    
                    <div style="background-color: #dbeafe; padding: 15px; border-radius: 6px; margin: 20px 0;">
                        <p><strong>\u{1F4A1} O que esperar na reuni\xE3o:</strong></p>
                        <ul>
                            <li>Demonstra\xE7\xE3o personalizada da Secret\xE1ria IA</li>
                            <li>An\xE1lise do seu processo atual de atendimento</li>
                            <li>C\xE1lculo do ROI espec\xEDfico para seu neg\xF3cio</li>
                            <li>Configura\xE7\xE3o e integra\xE7\xE3o com WhatsApp Business</li>
                        </ul>
                    </div>
                    
                    <div style="background-color: #fef3c7; padding: 15px; border-radius: 6px; margin: 20px 0;">
                        <p><strong>\u26A0\uFE0F Importante:</strong></p>
                        <p>Voc\xEA receber\xE1 o link da reuni\xE3o por email 30 minutos antes do hor\xE1rio agendado. Tamb\xE9m entraremos em contato via WhatsApp para confirmar sua presen\xE7a.</p>
                    </div>
                </div>
                
                <div class="footer">
                    <p>Em caso de d\xFAvidas, entre em contato conosco:</p>
                    <p>\u{1F4E7} contato@secretariaai.com | \u{1F4F1} WhatsApp: (11) 99999-9999</p>
                    <p>Secret\xE1ria IA - Nexus Intelligence</p>
                </div>
            </div>
        </body>
        </html>
      `;
      const emailTextContent = `
Agendamento Confirmado - Secret\xE1ria IA

Ol\xE1 ${reuniao.nomeProspecto}!

Sua ${reuniao.tipoReuniao === "demo" ? "demonstra\xE7\xE3o" : "reuni\xE3o"} com a Secret\xE1ria IA foi agendada com sucesso.

DETALHES DO AGENDAMENTO:
Data e Hora: ${dateFormatted}
Dura\xE7\xE3o: ${reuniao.duracao} minutos
Plataforma: ${reuniao.plataforma}
Objetivo: ${reuniao.objetivoReuniao}

SEUS DADOS:
Nome: ${reuniao.nomeProspecto}
Empresa: ${reuniao.empresaProspecto}
Email: ${reuniao.emailProspecto}
${reuniao.telefoneProspecto ? `Telefone: ${reuniao.telefoneProspecto}` : ""}

${calendarLink ? `
ADICIONAR AO GOOGLE CALENDAR:
Use este link para adicionar o evento ao seu calend\xE1rio:
${calendarLink}
` : ""}

O que esperar na reuni\xE3o:
- Demonstra\xE7\xE3o personalizada da Secret\xE1ria IA
- An\xE1lise do seu processo atual de atendimento
- C\xE1lculo do ROI espec\xEDfico para seu neg\xF3cio
- Configura\xE7\xE3o e integra\xE7\xE3o com WhatsApp Business

IMPORTANTE:
Voc\xEA receber\xE1 o link da reuni\xE3o por email 30 minutos antes do hor\xE1rio agendado.
Tamb\xE9m entraremos em contato via WhatsApp para confirmar sua presen\xE7a.

Em caso de d\xFAvidas:
Email: contato@secretariaai.com
WhatsApp: (11) 99999-9999

Secret\xE1ria IA - Nexus Intelligence
      `.trim();
      console.log("=== CONFIRMATION EMAIL WOULD BE SENT ===");
      console.log("To:", reuniao.emailProspecto);
      console.log("Subject:", emailSubject);
      console.log("Calendar Link:", calendarLink || "Not generated");
      console.log("Email content preview:", emailHtmlContent.substring(0, 200) + "...");
      return true;
    } catch (error) {
      console.error("Error in createAndSendConfirmationEmail:", error);
      throw error;
    }
  };
  app2.post("/api/reuniao-prospecto", rateLimit(5, 3e5), async (req, res) => {
    try {
      const reuniaoData = req.body;
      const requiredFields = ["tipoReuniao", "dataAgendada", "plataforma", "nomeProspecto", "emailProspecto", "telefoneProspecto", "cargoProspecto", "empresaProspecto", "objetivoReuniao"];
      for (const field of requiredFields) {
        if (!reuniaoData[field]) {
          return res.status(400).json({
            success: false,
            message: `Campo obrigat\xF3rio faltando: ${field}`
          });
        }
      }
      const dataToInsert = {
        ...reuniaoData,
        dataAgendada: new Date(reuniaoData.dataAgendada),
        duracao: reuniaoData.duracao || 60,
        lembreteEnviado: reuniaoData.lembreteEnviado || false,
        confirmado: reuniaoData.confirmado || false,
        status: reuniaoData.status || "agendado"
      };
      const reuniao = await storage.createReuniaoProspecto(dataToInsert);
      const startTime = new Date(reuniao.dataAgendada);
      const endTime = new Date(startTime.getTime() + reuniao.duracao * 6e4);
      const getTipoReuniaoTitle = (tipo) => {
        switch (tipo) {
          case "discovery":
            return "Reuni\xE3o de Discovery - Secret\xE1ria IA";
          case "demo":
            return "Demonstra\xE7\xE3o - Secret\xE1ria IA";
          case "proposal":
            return "Apresenta\xE7\xE3o de Proposta - Secret\xE1ria IA";
          case "follow-up":
            return "Follow-up - Secret\xE1ria IA";
          default:
            return "Reuni\xE3o - Secret\xE1ria IA";
        }
      };
      const calendarEventData = {
        summary: getTipoReuniaoTitle(reuniao.tipoReuniao),
        description: `
${getTipoReuniaoTitle(reuniao.tipoReuniao)}

Cliente: ${reuniao.nomeProspecto}
Cargo: ${reuniao.cargoProspecto}
Empresa: ${reuniao.empresaProspecto}
Telefone: ${reuniao.telefoneProspecto}
Plataforma: ${reuniao.plataforma}
Dura\xE7\xE3o: ${reuniao.duracao} minutos

Objetivo: ${reuniao.objetivoReuniao}

${reuniao.pontosDiscussao ? "Pontos de Discuss\xE3o:\n" + reuniao.pontosDiscussao.map((p) => `\u2022 ${p}`).join("\n") : ""}

${reuniao.notasPreparacao ? `
Notas de Prepara\xE7\xE3o:
${reuniao.notasPreparacao}` : ""}

---
Plataforma de Automa\xE7\xE3o WhatsApp
Secret\xE1ria IA - Nexus Intelligence
        `.trim(),
        startDateTime: startTime.toISOString(),
        endDateTime: endTime.toISOString(),
        attendeeEmail: reuniao.emailProspecto,
        attendeeName: reuniao.nomeProspecto
      };
      googleCalendarService.createDemoEvent(calendarEventData).then((eventId) => {
        if (eventId) {
          console.log(`Calendar event created for meeting ${reuniao.id}: ${eventId}`);
        }
      }).catch((error) => {
        console.error("Failed to create calendar event for meeting:", reuniao.id, error);
      });
      let publicCalendarLink = null;
      try {
        const formatGoogleCalendarDate = (date) => {
          return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
        };
        const startFormatted = formatGoogleCalendarDate(startTime);
        const endFormatted = formatGoogleCalendarDate(endTime);
        const title = encodeURIComponent(getTipoReuniaoTitle(reuniao.tipoReuniao));
        const description = `
Demonstra\xE7\xE3o da Secret\xE1ria IA

Cliente: ${reuniao.nomeProspecto}
Empresa: ${reuniao.empresaProspecto}
${reuniao.telefoneProspecto ? `Telefone: ${reuniao.telefoneProspecto}` : ""}
${reuniao.emailProspecto ? `Email: ${reuniao.emailProspecto}` : ""}
Plataforma: ${reuniao.plataforma}
Dura\xE7\xE3o: ${reuniao.duracao} minutos

${reuniao.objetivoReuniao ? `Objetivo: ${reuniao.objetivoReuniao}` : ""}

Transforme seus leads em clientes com automa\xE7\xE3o WhatsApp
Secret\xE1ria IA - Nexus Intelligence
        `.trim();
        const encodedDescription = encodeURIComponent(description);
        const encodedLocation = encodeURIComponent("Reuni\xE3o Online");
        publicCalendarLink = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startFormatted}/${endFormatted}&details=${encodedDescription}&location=${encodedLocation}`;
      } catch (linkError) {
        console.error("Error generating public calendar link:", linkError);
      }
      try {
        await createAndSendConfirmationEmail(reuniao, publicCalendarLink, startTime);
      } catch (emailError) {
        console.error("Error sending confirmation email:", emailError);
      }
      res.status(201).json({
        success: true,
        reuniao,
        calendarLink: publicCalendarLink,
        message: "Reuni\xE3o agendada com sucesso"
      });
    } catch (error) {
      console.error("Error creating reuniao prospecto:", error);
      res.status(400).json({
        success: false,
        message: error.message || "Erro ao agendar reuni\xE3o"
      });
    }
  });
  app2.get("/api/reuniao-prospecto/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const reuniao = await storage.getReuniaoProspecto(id);
      if (!reuniao) {
        return res.status(404).json({ message: "Reuni\xE3o n\xE3o encontrada" });
      }
      res.json(reuniao);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });
  app2.post("/api/generate-calendar-link", rateLimit(10, 6e4), async (req, res) => {
    try {
      const {
        tipoReuniao,
        dataAgendada,
        duracao = 30,
        nomeProspecto,
        emailProspecto,
        telefoneProspecto,
        empresaProspecto,
        objetivoReuniao,
        plataforma = "Google Meet"
      } = req.body;
      const requiredFields = ["tipoReuniao", "dataAgendada", "nomeProspecto", "emailProspecto", "empresaProspecto"];
      for (const field of requiredFields) {
        if (!req.body[field]) {
          return res.status(400).json({
            success: false,
            message: `Campo obrigat\xF3rio faltando: ${field}`
          });
        }
      }
      const startTime = new Date(dataAgendada);
      const endTime = new Date(startTime.getTime() + duracao * 6e4);
      if (isNaN(startTime.getTime())) {
        return res.status(400).json({
          success: false,
          message: "Data e hora inv\xE1lidas"
        });
      }
      const getTipoReuniaoTitle = (tipo) => {
        switch (tipo) {
          case "discovery":
            return "Reuni\xE3o de Discovery - Secret\xE1ria IA";
          case "demo":
            return "Demonstra\xE7\xE3o - Secret\xE1ria IA";
          case "proposal":
            return "Apresenta\xE7\xE3o de Proposta - Secret\xE1ria IA";
          case "follow-up":
            return "Follow-up - Secret\xE1ria IA";
          default:
            return "Reuni\xE3o - Secret\xE1ria IA";
        }
      };
      const formatGoogleCalendarDate = (date) => {
        return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
      };
      const startFormatted = formatGoogleCalendarDate(startTime);
      const endFormatted = formatGoogleCalendarDate(endTime);
      const title = encodeURIComponent(getTipoReuniaoTitle(tipoReuniao));
      const description = `
Demonstra\xE7\xE3o da Secret\xE1ria IA

Cliente: ${nomeProspecto}
Empresa: ${empresaProspecto}
${telefoneProspecto ? `Telefone: ${telefoneProspecto}` : ""}
${emailProspecto ? `Email: ${emailProspecto}` : ""}
Plataforma: ${plataforma}
Dura\xE7\xE3o: ${duracao} minutos

${objetivoReuniao ? `Objetivo: ${objetivoReuniao}` : ""}

Transforme seus leads em clientes com automa\xE7\xE3o WhatsApp
Secret\xE1ria IA - Nexus Intelligence
      `.trim();
      const encodedDescription = encodeURIComponent(description);
      const encodedLocation = encodeURIComponent("Reuni\xE3o Online");
      const calendarLink = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startFormatted}/${endFormatted}&details=${encodedDescription}&location=${encodedLocation}`;
      res.json({
        success: true,
        calendarLink,
        eventDetails: {
          title: getTipoReuniaoTitle(tipoReuniao),
          startTime: startTime.toISOString(),
          endTime: endTime.toISOString(),
          duration: duracao,
          description
        }
      });
    } catch (error) {
      console.error("Error generating calendar link:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Erro ao gerar link do calend\xE1rio"
      });
    }
  });
  app2.post("/api/formulario-cliente", rateLimit(3, 3e5), async (req, res) => {
    try {
      const formularioData = req.body;
      let userId = formularioData.userId;
      if (!userId || userId === "temp-user-id") {
        const guestIdentifier = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        let existingUser;
        try {
          existingUser = await storage.getUserByEmail(formularioData.emailPrincipal);
        } catch (error) {
        }
        if (existingUser) {
          userId = existingUser.id;
        } else {
          const { createUserWithHashedPassword: createUserWithHashedPassword2 } = await Promise.resolve().then(() => (init_auth(), auth_exports));
          const serviceUser = await createUserWithHashedPassword2({
            username: guestIdentifier,
            email: formularioData.emailPrincipal,
            password: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
            // Random password
          });
          userId = serviceUser.id;
        }
      }
      formularioData.userId = userId;
      const requiredFields = [
        "nomeCompleto",
        "emailPrincipal",
        "telefoneContato",
        "cargoFuncao",
        "nomeEmpresa",
        "setorAtuacao",
        "tamanhoEquipe",
        "receitaAnual",
        "objetivosPrincipais",
        "prazoImplementacao",
        "orcamentoDisponivel",
        "principaisDesafios",
        "processoAtualVendas",
        "volumeLeadsMensais",
        "nivelAutonomia",
        "expectativasResultados",
        "indicadoresSuccesso",
        "tempoEsperadoRoi",
        "necessidadeTreinamento",
        "disponibilidadeTreinamento",
        "preferenciaSuporte"
      ];
      for (const field of requiredFields) {
        if (!formularioData[field]) {
          return res.status(400).json({
            success: false,
            message: `Campo obrigat\xF3rio faltando: ${field}`
          });
        }
      }
      if (!Array.isArray(formularioData.objetivosPrincipais)) {
        formularioData.objetivosPrincipais = [formularioData.objetivosPrincipais];
      }
      if (!Array.isArray(formularioData.indicadoresSuccesso)) {
        formularioData.indicadoresSuccesso = [formularioData.indicadoresSuccesso];
      }
      const formulario = await storage.createFormularioCliente(formularioData);
      res.status(201).json({
        success: true,
        formulario,
        message: "Formul\xE1rio de cliente criado com sucesso"
      });
    } catch (error) {
      console.error("Error creating formulario cliente:", error);
      res.status(400).json({
        success: false,
        message: error.message || "Erro ao criar formul\xE1rio de cliente"
      });
    }
  });
  app2.get("/api/formulario-cliente/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const formulario = await storage.getFormularioCliente(id);
      if (!formulario) {
        return res.status(404).json({ message: "Formul\xE1rio n\xE3o encontrado" });
      }
      res.json(formulario);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });
  app2.post("/api/pagamento-recusado", rateLimit(5, 3e5), async (req, res) => {
    try {
      const validateData = insertPagamentoRecusadoSchema.parse(req.body);
      const pagamento = await storage.createPagamentoRecusado(validateData);
      res.status(201).json({
        success: true,
        pagamento,
        message: "Pagamento recusado registrado com sucesso"
      });
    } catch (error) {
      console.error("Error creating pagamento recusado:", error);
      res.status(400).json({
        success: false,
        message: error.message || "Erro ao registrar pagamento recusado"
      });
    }
  });
  app2.get("/api/pagamento-recusado/:email", async (req, res) => {
    try {
      const { email } = req.params;
      const pagamentos = await storage.getPagamentosRecusadosByEmail(email);
      res.json({ success: true, pagamentos });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  });
  app2.patch("/api/pagamento-recusado/:id/tentativas", async (req, res) => {
    try {
      const { id } = req.params;
      const { tentativas } = req.body;
      const pagamento = await storage.updateTentativasPagamento(id, tentativas);
      res.json({ success: true, pagamento });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  });
  app2.get("/api/analytics", async (req, res) => {
    try {
      const growthMetrics = await storage.getGrowthMetrics();
      const recentActivities = await storage.getRecentActivities(10);
      const current = growthMetrics.currentMonth;
      const growth = growthMetrics.growth;
      const monthlyInvestment = 597;
      const roi = current.estimatedRevenue > 0 ? (current.estimatedRevenue - monthlyInvestment) / monthlyInvestment * 100 : 0;
      const analyticsData = {
        // Main KPI metrics
        conversas: current.leads,
        agendamentos: current.demos,
        conversaoRate: current.conversions,
        receitaGerada: current.estimatedRevenue,
        // Growth percentages
        crescimentoConversas: growth.leads,
        crescimentoAgendamentos: growth.demos,
        crescimentoConversao: growth.conversions,
        crescimentoReceita: growth.revenue,
        // Additional analytics for compatibility
        totalLeads: current.leads,
        qualifiedLeads: Math.round(current.leads * 0.6),
        // Estimate 60% qualification rate
        demos: current.demos,
        conversionRate: current.conversions,
        averageScore: 75,
        // Reasonable average for qualified leads
        // Recent activities
        recentActivities,
        // ROI calculation
        roi: {
          monthlyInvestment,
          estimatedRevenue: current.estimatedRevenue,
          roiPercentage: Math.round(roi)
        }
      };
      res.json(analyticsData);
    } catch (error) {
      res.status(500).json({ message: "Error fetching analytics: " + error.message });
    }
  });
  app2.post("/api/formulario-personalizado", rateLimit(3, 3e5), async (req, res) => {
    try {
      const formularioData = {
        ...req.body,
        lgpdConsentDate: /* @__PURE__ */ new Date(),
        origem: req.body.origem || "website_form"
      };
      if (!formularioData.lgpdConsent) {
        return res.status(400).json({
          message: "Consentimento LGPD \xE9 obrigat\xF3rio para processar seus dados"
        });
      }
      let score = 0;
      if (formularioData.tamanhoEmpresa === "pequena") score += 25;
      else if (formularioData.tamanhoEmpresa === "media") score += 35;
      else if (formularioData.tamanhoEmpresa === "grande") score += 30;
      else score += 15;
      if (formularioData.receita === "media") score += 30;
      else if (formularioData.receita === "alta") score += 35;
      else if (formularioData.receita === "enterprise") score += 25;
      else score += 10;
      if (formularioData.volumeLeads === "medio") score += 25;
      else if (formularioData.volumeLeads === "alto") score += 30;
      else if (formularioData.volumeLeads === "enterprise") score += 15;
      else score += 10;
      if (formularioData.timeline === "imediato") score += 20;
      else if (formularioData.timeline === "mes") score += 15;
      else if (formularioData.timeline === "trimestre") score += 10;
      else score += 5;
      let planoRecomendado = "starter";
      if (score >= 80) planoRecomendado = "enterprise";
      else if (score >= 60) planoRecomendado = "professional";
      else if (score >= 50) planoRecomendado = "business";
      const formularioForInsert = {
        ...formularioData,
        score,
        planoRecomendado,
        lgpdConsent: true,
        lgpdConsentDate: /* @__PURE__ */ new Date()
      };
      const formulario = await storage.createFormularioPersonalizado(formularioForInsert);
      res.json({
        id: formulario.id,
        score: formulario.score,
        planoRecomendado: formulario.planoRecomendado,
        status: formulario.status,
        message: "Formul\xE1rio enviado com sucesso! Sua proposta personalizada ser\xE1 enviada em at\xE9 2 horas."
      });
    } catch (error) {
      res.status(400).json({ message: "Erro ao processar formul\xE1rio: " + error.message });
    }
  });
  app2.post("/api/pagamento-recusado", rateLimit(5, 3e5), async (req, res) => {
    try {
      const pagamentoData = {
        ...req.body,
        tentativas: req.body.tentativas || 1,
        origem: req.body.origem || "checkout",
        createdAt: /* @__PURE__ */ new Date(),
        updatedAt: /* @__PURE__ */ new Date()
      };
      const pagamento = await storage.createPagamentoRecusado(pagamentoData);
      res.json({
        id: pagamento.id,
        status: "recorded",
        message: "Informa\xE7\xF5es do pagamento recusado foram registradas para an\xE1lise."
      });
    } catch (error) {
      res.status(400).json({ message: "Erro ao registrar pagamento recusado: " + error.message });
    }
  });
  app2.post("/api/reuniao-prospecto", rateLimit(5, 3e5), async (req, res) => {
    try {
      const reuniaoData = {
        ...req.body,
        dataAgendada: new Date(req.body.dataAgendada),
        duracao: req.body.duracao || 60,
        plataforma: req.body.plataforma || "google-meet",
        status: "agendado"
      };
      const reuniao = await storage.createReuniaoProspecto(reuniaoData);
      let calendarEventId = null;
      try {
        const calendarEventData = {
          summary: `Demonstra\xE7\xE3o - Secret\xE1ria IA`,
          description: `Demonstra\xE7\xE3o da Secret\xE1ria IA
          
Contato: ${reuniaoData.nomeProspecto} (${reuniaoData.emailProspecto}, ${reuniaoData.telefoneProspecto}) - ${reuniaoData.empresaProspecto}

Objetivo: ${reuniaoData.objetivoReuniao}

Notas de prepara\xE7\xE3o: ${reuniaoData.notasPreparacao || "Nenhuma"}`,
          startDateTime: reuniaoData.dataAgendada.toISOString(),
          endDateTime: new Date(reuniaoData.dataAgendada.getTime() + reuniaoData.duracao * 6e4).toISOString(),
          attendeeEmail: reuniaoData.emailProspecto,
          attendeeName: reuniaoData.nomeProspecto,
          organizerEmail: process.env.GOOGLE_CALENDAR_ORGANIZER_EMAIL,
          organizerName: "Secret\xE1ria IA - Nexus Intelligence"
        };
        calendarEventId = await googleCalendarService.createDemoEvent(calendarEventData);
        if (calendarEventId) {
          console.log(`Calendar event created with ID: ${calendarEventId}`);
        }
      } catch (calendarError) {
        console.error("Error creating calendar event:", calendarError.message);
      }
      res.json({
        id: reuniao.id,
        status: reuniao.status,
        dataAgendada: reuniao.dataAgendada,
        calendarEventId,
        message: calendarEventId ? "Reuni\xE3o agendada com sucesso! Convite do Google Calendar foi enviado." : "Reuni\xE3o agendada com sucesso! Voc\xEA receber\xE1 um email de confirma\xE7\xE3o em breve."
      });
    } catch (error) {
      res.status(400).json({ message: "Erro ao agendar reuni\xE3o: " + error.message });
    }
  });
  app2.post("/api/formulario-cliente", rateLimit(3, 3e5), async (req, res) => {
    try {
      const formularioData = {
        ...req.body,
        etapaImplementacao: "planejamento",
        prioridadeImplementacao: "media",
        status: "ativo",
        createdAt: /* @__PURE__ */ new Date(),
        updatedAt: /* @__PURE__ */ new Date()
      };
      if (!formularioData.userId) {
        return res.status(400).json({
          message: "ID do usu\xE1rio \xE9 obrigat\xF3rio"
        });
      }
      if (!formularioData.lgpdConsent) {
        return res.status(400).json({
          message: "Consentimento LGPD \xE9 obrigat\xF3rio para processar dados do cliente"
        });
      }
      const formulario = await storage.createFormularioCliente(formularioData);
      res.json({
        id: formulario.id,
        status: formulario.status,
        etapaImplementacao: formulario.etapaImplementacao,
        message: "Formul\xE1rio de cliente enviado com sucesso! Sua implementa\xE7\xE3o ser\xE1 iniciada em breve."
      });
    } catch (error) {
      res.status(400).json({ message: "Erro ao processar formul\xE1rio de cliente: " + error.message });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "node:fs";
import path2 from "node:path";
import { fileURLToPath as fileURLToPath2 } from "node:url";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "node:url";
var vite_config_default = defineConfig({
  plugins: [react()],
  root: "client",
  build: {
    outDir: "../dist/public",
    emptyOutDir: true,
    sourcemap: true,
    rollupOptions: {
      input: {
        main: path.resolve(path.dirname(fileURLToPath(import.meta.url)), "client/index.html")
      }
    }
  },
  server: {
    host: "0.0.0.0",
    port: 5e3,
    strictPort: true,
    hmr: {
      port: 5e3,
      host: "0.0.0.0"
    }
  },
  resolve: {
    alias: {
      "@": path.resolve(path.dirname(fileURLToPath(import.meta.url)), "./client/src"),
      "@assets": path.resolve(path.dirname(fileURLToPath(import.meta.url)), "./attached_assets")
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var __dirname = path2.dirname(fileURLToPath2(import.meta.url));
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        __dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(__dirname, "..", "dist", "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (app.get("env") === "development" && capturedJsonResponse) {
        const safeResponse = { ...capturedJsonResponse };
        delete safeResponse.email;
        delete safeResponse.phone;
        delete safeResponse.name;
        delete safeResponse.company;
        delete safeResponse.contactEmail;
        delete safeResponse.contactPhone;
        delete safeResponse.contactName;
        delete safeResponse.companyName;
        delete safeResponse.primaryContact;
        delete safeResponse.businessSegment;
        delete safeResponse.employeeCount;
        delete safeResponse.currentSolutions;
        delete safeResponse.mainChallenges;
        delete safeResponse.automationGoals;
        delete safeResponse.timeline;
        delete safeResponse.budget;
        delete safeResponse.decisionMakers;
        delete safeResponse.additionalInfo;
        delete safeResponse.notes;
        delete safeResponse.attendeeName;
        delete safeResponse.attendeeEmail;
        const metadataResponse = {
          id: safeResponse.id,
          status: safeResponse.status,
          createdAt: safeResponse.createdAt,
          type: safeResponse.type,
          leadId: safeResponse.leadId,
          scheduledDate: safeResponse.scheduledDate,
          message: safeResponse.message
        };
        logLine += ` :: ${JSON.stringify(metadataResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  await googleCalendarService.initialize();
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    log(`Error ${status}: ${message}`);
    if (app.get("env") === "development") {
      console.error(err);
    }
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
