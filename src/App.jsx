import React, { useState, useEffect } from 'react';
import { Building2, Users, DollarSign, Wrench, FileText, BarChart3, Bell, Settings, Plus, Search, Filter, Calendar, TrendingUp, Home, LogOut, Menu, X, ChevronRight, ChevronDown, Mail, Phone, MapPin, Download, Upload, Eye, Edit, Trash2, AlertCircle, CheckCircle, Clock, ArrowUpRight, Globe, Euro, FileCheck, Scale, Receipt, Save } from 'lucide-react';

/**
 * PLATAFORMA DE GESTÃO DE IMÓVEIS - VERSÃO FUNCIONAL
 * Fully functional property management platform
 */

// ============================================
// TRANSLATIONS
// ============================================

const translations = {
  pt: {
    // Navigation
    dashboard: 'Painel',
    properties: 'Imóveis',
    tenants: 'Inquilinos',
    income: 'Receitas',
    expenses: 'Despesas',
    maintenance: 'Manutenção',
    reports: 'Relatórios',
    documents: 'Documentos',
    settings: 'Definições',
    logout: 'Sair',
    
    // Common
    add: 'Adicionar',
    edit: 'Editar',
    delete: 'Eliminar',
    save: 'Guardar',
    cancel: 'Cancelar',
    search: 'Pesquisar',
    filter: 'Filtrar',
    
    // Dashboard
    welcomeBack: 'Bem-vindo de volta! Aqui está a visão geral da sua carteira',
    totalProperties: 'Total de Imóveis',
    occupiedUnits: 'Unidades Ocupadas',
    monthlyRevenue: 'Receita Mensal',
    portfolioValue: 'Valor da Carteira',
    
    // Properties
    managePortfolio: 'Gerir a sua carteira',
    addProperty: 'Adicionar Imóvel',
    editProperty: 'Editar Imóvel',
    deleteProperty: 'Eliminar Imóvel',
    propertyDetails: 'Detalhes do Imóvel',
    propertyName: 'Nome do Imóvel',
    address: 'Morada',
    city: 'Cidade',
    postalCode: 'Código Postal',
    freguesia: 'Freguesia',
    concelho: 'Concelho',
    propertyType: 'Tipo de Imóvel',
    bedrooms: 'Quartos',
    bathrooms: 'Casas de Banho',
    sqMeters: 'Metros Quadrados',
    purchasePrice: 'Preço de Compra',
    currentValue: 'Valor Atual',
    status: 'Estado',
    energyCertificate: 'Certificado Energético',
    energyCertExpiry: 'Validade do Certificado',
    imiValue: 'Valor IMI Anual',
    
    // Tenants
    manageTenants: 'Gerir inquilinos',
    addTenant: 'Adicionar Inquilino',
    editTenant: 'Editar Inquilino',
    deleteTenant: 'Eliminar Inquilino',
    tenantDetails: 'Detalhes do Inquilino',
    tenantName: 'Nome Completo',
    email: 'Email',
    phone: 'Telefone',
    nif: 'NIF',
    property: 'Imóvel',
    leaseStart: 'Início do Contrato',
    leaseEnd: 'Fim do Contrato',
    monthlyRent: 'Renda Mensal',
    deposit: 'Caução',
    paymentDay: 'Dia de Pagamento',
    contractType: 'Tipo de Contrato',
    emergencyContact: 'Contacto de Emergência',
    iban: 'IBAN',
    notes: 'Notas',
    leasePeriod: 'Período do Contrato',
    rent: 'Renda',
    activeTenants: 'Inquilinos Ativos',
    
    // Contract Types
    residential: 'Residencial',
    commercial: 'Comercial',
    
    // Tenant Status
    active: 'Ativo',
    notice: 'Aviso Prévio',
    movedOut: 'Saiu',
    
    // Income
    manageIncome: 'Gerir receitas',
    addIncome: 'Adicionar Receita',
    editIncome: 'Editar Receita',
    deleteIncome: 'Eliminar Receita',
    incomeDetails: 'Detalhes da Receita',
    date: 'Data',
    type: 'Tipo',
    amount: 'Valor',
    paymentMethod: 'Método de Pagamento',
    reference: 'Referência',
    totalIncome: 'Receita Total',
    thisMonth: 'Este Mês',
    thisYear: 'Este Ano',
    
    // Income Types
    monthlyRent: 'Renda Mensal',
    securityDeposit: 'Caução',
    lateFee: 'Taxa de Atraso',
    utilityReimbursement: 'Reembolso de Utilidades',
    other: 'Outro',
    
    // Payment Methods
    bankTransfer: 'Transferência Bancária',
    mbWay: 'MB Way',
    multibanco: 'Multibanco',
    cash: 'Dinheiro',
    check: 'Cheque',
    directDebit: 'Débito Direto',
    
    // Expenses
    manageExpenses: 'Gerir despesas',
    addExpense: 'Adicionar Despesa',
    editExpense: 'Editar Despesa',
    deleteExpense: 'Eliminar Despesa',
    expenseDetails: 'Detalhes da Despesa',
    category: 'Categoria',
    vendor: 'Fornecedor',
    vendorNIF: 'NIF do Fornecedor',
    description: 'Descrição',
    hasVAT: 'Tem IVA?',
    vatAmount: 'Valor do IVA',
    totalExpenses: 'Despesas Totais',
    
    // Expense Categories (Portuguese specific)
    imi: 'IMI (Imposto Municipal)',
    condominium: 'Condomínio',
    insurance: 'Seguro',
    energyCert: 'Certificado Energético',
    maintenance: 'Manutenção',
    repairs: 'Reparações',
    utilities: 'Utilidades',
    propertyManagement: 'Gestão de Imóveis',
    legal: 'Serviços Jurídicos',
    accounting: 'Contabilidade',
    mortgage: 'Crédito Habitação',
    
    // Maintenance
    manageMaintenance: 'Gerir manutenção',
    addMaintenance: 'Nova Solicitação',
    editMaintenance: 'Editar Solicitação',
    deleteMaintenance: 'Eliminar Solicitação',
    maintenanceDetails: 'Detalhes da Manutenção',
    requestDate: 'Data da Solicitação',
    scheduledDate: 'Data Agendada',
    completedDate: 'Data de Conclusão',
    priority: 'Prioridade',
    cost: 'Custo',
    reportedBy: 'Reportado por',
    vendorPhone: 'Telefone do Fornecedor',
    totalMaintenanceCost: 'Custo Total de Manutenção',
    activeRequests: 'Solicitações Ativas',
    completedRequests: 'Concluídas',
    
    // Priorities
    urgent: 'Urgente',
    high: 'Alta',
    medium: 'Média',
    low: 'Baixa',
    
    // Maintenance Status
    pending: 'Pendente',
    scheduled: 'Agendado',
    inProgress: 'Em Progresso',
    completed: 'Concluído',
    cancelled: 'Cancelado',
    
    // Maintenance Categories
    plumbing: 'Canalização',
    electricity: 'Eletricidade',
    hvac: 'AVAC',
    painting: 'Pintura',
    locks: 'Fechaduras',
    appliances: 'Eletrodomésticos',
    windows: 'Janelas',
    general: 'Geral',
    
    // Documents
    manageDocuments: 'Gerir documentos',
    addDocument: 'Carregar Documento',
    editDocument: 'Editar Documento',
    deleteDocument: 'Eliminar Documento',
    documentDetails: 'Detalhes do Documento',
    documentType: 'Tipo de Documento',
    documentName: 'Nome do Documento',
    uploadDate: 'Data de Carregamento',
    expirationDate: 'Data de Validade',
    fileSize: 'Tamanho',
    tags: 'Etiquetas',
    totalDocuments: 'Total de Documentos',
    expiringDocuments: 'A Expirar',
    recentUploads: 'Carregamentos Recentes',
    downloadDocument: 'Descarregar',
    viewDocument: 'Ver Documento',
    
    // Document Types (Portuguese specific)
    rentalContract: 'Contrato de Arrendamento',
    energyCertDoc: 'Certificado Energético',
    insurancePolicy: 'Apólice de Seguro',
    propertyDeed: 'Escritura',
    imiReceipt: 'Recibo IMI',
    condoFees: 'Despesas Condomínio',
    inspectionReport: 'Relatório de Inspeção',
    taxDocument: 'Documento Fiscal',
    receipt: 'Recibo',
    invoice: 'Fatura',
    photo: 'Fotografia',
    floorPlan: 'Planta',
    
    // Reports
    reportsAnalytics: 'Relatórios e Análises',
    financialSummary: 'Resumo Financeiro',
    taxReport: 'Relatório Fiscal (IRS)',
    performanceByProperty: 'Desempenho por Imóvel',
    monthlyReport: 'Relatório Mensal',
    annualReport: 'Relatório Anual',
    exportReport: 'Exportar Relatório',
    generateReport: 'Gerar Relatório',
    selectPeriod: 'Selecionar Período',
    selectYear: 'Selecionar Ano',
    netIncome: 'Receita Líquida',
    grossIncome: 'Receita Bruta',
    occupancyRate: 'Taxa de Ocupação',
    averageRent: 'Renda Média',
    roi: 'ROI (Retorno)',
    categoryBreakdown: 'Repartição por Categoria',
    incomeVsExpenses: 'Receitas vs Despesas',
    propertyPerformance: 'Desempenho dos Imóveis',
    yearToDate: 'Acumulado do Ano',
    lastYear: 'Ano Passado',
    comparison: 'Comparação',
    
    // Property Types
    apartment: 'Apartamento',
    house: 'Moradia',
    commercial: 'Comercial',
    land: 'Terreno',
    
    // Status
    rented: 'Arrendado',
    vacant: 'Vago',
    underRenovation: 'Em Renovação',
    
    // Actions
    viewDetails: 'Ver Detalhes',
    confirmDelete: 'Tem a certeza que deseja eliminar este imóvel?',
    deleteWarning: 'Esta ação não pode ser revertida.',
    
    // Settings
    profile: 'Perfil',
    account: 'Conta',
    notifications: 'Notificações',
    preferences: 'Preferências',
    security: 'Segurança',
    billing: 'Faturação',
    about: 'Sobre',
    fullName: 'Nome Completo',
    companyName: 'Nome da Empresa',
    profilePhoto: 'Foto de Perfil',
    uploadPhoto: 'Carregar Foto',
    changePassword: 'Alterar Palavra-passe',
    currentPassword: 'Palavra-passe Atual',
    newPassword: 'Nova Palavra-passe',
    confirmPassword: 'Confirmar Palavra-passe',
    emailNotifications: 'Notificações por Email',
    pushNotifications: 'Notificações Push',
    smsNotifications: 'Notificações SMS',
    language: 'Idioma',
    currency: 'Moeda',
    timezone: 'Fuso Horário',
    dateFormat: 'Formato de Data',
    theme: 'Tema',
    twoFactorAuth: 'Autenticação de Dois Fatores (2FA)',
    enable: 'Ativar',
    disable: 'Desativar',
    enabled: 'Ativado',
    disabled: 'Desativado',
    version: 'Versão',
    
    // Notification Types
    rentDueReminder: 'Lembrete de Renda',
    maintenanceAlert: 'Alerta de Manutenção',
    documentExpiry: 'Expiração de Documento',
    contractExpiry: 'Fim de Contrato',
    paymentReceived: 'Pagamento Recebido',
    newExpense: 'Nova Despesa',
    lowBalance: 'Saldo Baixo',
    
    // Notification Settings
    notifyRentDue: 'Lembrar rendas a vencer',
    notifyMaintenance: 'Alertas de manutenção',
    notifyDocExpiry: 'Documentos a expirar',
    notifyContractEnd: 'Fim de contratos',
    notifyPayments: 'Pagamentos recebidos',
    notifyExpenses: 'Novas despesas',
    daysBeforeRent: 'Dias antes da renda',
    daysBeforeExpiry: 'Dias antes da expiração',
    
    // Notifications Panel
    allNotifications: 'Todas as Notificações',
    unreadNotifications: 'Não Lidas',
    markAsRead: 'Marcar como lida',
    markAllAsRead: 'Marcar todas como lidas',
    deleteNotification: 'Eliminar notificação',
    clearAll: 'Limpar todas',
    noNotifications: 'Sem notificações',
    today: 'Hoje',
    yesterday: 'Ontem',
    thisWeek: 'Esta Semana',
    older: 'Mais Antigas',
    
    // Theme Options
    lightMode: 'Modo Claro',
    darkMode: 'Modo Escuro',
    autoMode: 'Automático',
    
    // Messages
    propertySaved: 'Imóvel guardado com sucesso!',
    propertyDeleted: 'Imóvel eliminado com sucesso!',
    settingsSaved: 'Definições guardadas com sucesso!',
    passwordChanged: 'Palavra-passe alterada com sucesso!',
    notificationDismissed: 'Notificação eliminada',
    profileUpdated: 'Perfil atualizado com sucesso!',
    fillRequired: 'Por favor preencha todos os campos obrigatórios',
    
    // Other
    perMonth: '/mês',
    size: 'Tamanho',
    value: 'Valor',
  },
  en: {
    // Navigation
    dashboard: 'Dashboard',
    properties: 'Properties',
    tenants: 'Tenants',
    income: 'Income',
    expenses: 'Expenses',
    maintenance: 'Maintenance',
    reports: 'Reports',
    documents: 'Documents',
    settings: 'Settings',
    logout: 'Logout',
    
    // Common
    add: 'Add',
    edit: 'Edit',
    delete: 'Delete',
    save: 'Save',
    cancel: 'Cancel',
    search: 'Search',
    filter: 'Filter',
    
    // Dashboard
    welcomeBack: 'Welcome back! Here\'s your portfolio overview',
    totalProperties: 'Total Properties',
    occupiedUnits: 'Occupied Units',
    monthlyRevenue: 'Monthly Revenue',
    portfolioValue: 'Portfolio Value',
    
    // Properties
    managePortfolio: 'Manage your portfolio',
    addProperty: 'Add Property',
    editProperty: 'Edit Property',
    deleteProperty: 'Delete Property',
    propertyDetails: 'Property Details',
    propertyName: 'Property Name',
    address: 'Address',
    city: 'City',
    postalCode: 'Postal Code',
    freguesia: 'Parish',
    concelho: 'Municipality',
    propertyType: 'Property Type',
    bedrooms: 'Bedrooms',
    bathrooms: 'Bathrooms',
    sqMeters: 'Square Meters',
    purchasePrice: 'Purchase Price',
    currentValue: 'Current Value',
    status: 'Status',
    energyCertificate: 'Energy Certificate',
    energyCertExpiry: 'Certificate Expiry',
    imiValue: 'Annual IMI Value',
    
    // Tenants
    manageTenants: 'Manage tenants',
    addTenant: 'Add Tenant',
    editTenant: 'Edit Tenant',
    deleteTenant: 'Delete Tenant',
    tenantDetails: 'Tenant Details',
    tenantName: 'Full Name',
    email: 'Email',
    phone: 'Phone',
    nif: 'NIF (Tax ID)',
    property: 'Property',
    leaseStart: 'Lease Start',
    leaseEnd: 'Lease End',
    monthlyRent: 'Monthly Rent',
    deposit: 'Security Deposit',
    paymentDay: 'Payment Day',
    contractType: 'Contract Type',
    emergencyContact: 'Emergency Contact',
    iban: 'IBAN',
    notes: 'Notes',
    leasePeriod: 'Lease Period',
    rent: 'Rent',
    activeTenants: 'Active Tenants',
    
    // Contract Types
    residential: 'Residential',
    commercial: 'Commercial',
    
    // Tenant Status
    active: 'Active',
    notice: 'Notice Given',
    movedOut: 'Moved Out',
    
    // Income
    manageIncome: 'Manage income',
    addIncome: 'Add Income',
    editIncome: 'Edit Income',
    deleteIncome: 'Delete Income',
    incomeDetails: 'Income Details',
    date: 'Date',
    type: 'Type',
    amount: 'Amount',
    paymentMethod: 'Payment Method',
    reference: 'Reference',
    totalIncome: 'Total Income',
    thisMonth: 'This Month',
    thisYear: 'This Year',
    
    // Income Types
    monthlyRent: 'Monthly Rent',
    securityDeposit: 'Security Deposit',
    lateFee: 'Late Fee',
    utilityReimbursement: 'Utility Reimbursement',
    other: 'Other',
    
    // Payment Methods
    bankTransfer: 'Bank Transfer',
    mbWay: 'MB Way',
    multibanco: 'Multibanco',
    cash: 'Cash',
    check: 'Check',
    directDebit: 'Direct Debit',
    
    // Expenses
    manageExpenses: 'Manage expenses',
    addExpense: 'Add Expense',
    editExpense: 'Edit Expense',
    deleteExpense: 'Delete Expense',
    expenseDetails: 'Expense Details',
    category: 'Category',
    vendor: 'Vendor',
    vendorNIF: 'Vendor NIF',
    description: 'Description',
    hasVAT: 'Has VAT?',
    vatAmount: 'VAT Amount',
    totalExpenses: 'Total Expenses',
    
    // Expense Categories
    imi: 'IMI (Property Tax)',
    condominium: 'Condominium',
    insurance: 'Insurance',
    energyCert: 'Energy Certificate',
    maintenance: 'Maintenance',
    repairs: 'Repairs',
    utilities: 'Utilities',
    propertyManagement: 'Property Management',
    legal: 'Legal Services',
    accounting: 'Accounting',
    mortgage: 'Mortgage',
    
    // Maintenance
    manageMaintenance: 'Manage maintenance',
    addMaintenance: 'New Request',
    editMaintenance: 'Edit Request',
    deleteMaintenance: 'Delete Request',
    maintenanceDetails: 'Maintenance Details',
    requestDate: 'Request Date',
    scheduledDate: 'Scheduled Date',
    completedDate: 'Completion Date',
    priority: 'Priority',
    cost: 'Cost',
    reportedBy: 'Reported by',
    vendorPhone: 'Vendor Phone',
    totalMaintenanceCost: 'Total Maintenance Cost',
    activeRequests: 'Active Requests',
    completedRequests: 'Completed',
    
    // Priorities
    urgent: 'Urgent',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    
    // Maintenance Status
    pending: 'Pending',
    scheduled: 'Scheduled',
    inProgress: 'In Progress',
    completed: 'Completed',
    cancelled: 'Cancelled',
    
    // Maintenance Categories
    plumbing: 'Plumbing',
    electricity: 'Electricity',
    hvac: 'HVAC',
    painting: 'Painting',
    locks: 'Locks',
    appliances: 'Appliances',
    windows: 'Windows',
    general: 'General',
    
    // Documents
    manageDocuments: 'Manage documents',
    addDocument: 'Upload Document',
    editDocument: 'Edit Document',
    deleteDocument: 'Delete Document',
    documentDetails: 'Document Details',
    documentType: 'Document Type',
    documentName: 'Document Name',
    uploadDate: 'Upload Date',
    expirationDate: 'Expiration Date',
    fileSize: 'File Size',
    tags: 'Tags',
    totalDocuments: 'Total Documents',
    expiringDocuments: 'Expiring Soon',
    recentUploads: 'Recent Uploads',
    downloadDocument: 'Download',
    viewDocument: 'View Document',
    
    // Document Types
    rentalContract: 'Rental Contract',
    energyCertDoc: 'Energy Certificate',
    insurancePolicy: 'Insurance Policy',
    propertyDeed: 'Property Deed',
    imiReceipt: 'IMI Receipt',
    condoFees: 'Condo Fees',
    inspectionReport: 'Inspection Report',
    taxDocument: 'Tax Document',
    receipt: 'Receipt',
    invoice: 'Invoice',
    photo: 'Photo',
    floorPlan: 'Floor Plan',
    
    // Reports
    reportsAnalytics: 'Reports & Analytics',
    financialSummary: 'Financial Summary',
    taxReport: 'Tax Report (IRS)',
    performanceByProperty: 'Performance by Property',
    monthlyReport: 'Monthly Report',
    annualReport: 'Annual Report',
    exportReport: 'Export Report',
    generateReport: 'Generate Report',
    selectPeriod: 'Select Period',
    selectYear: 'Select Year',
    netIncome: 'Net Income',
    grossIncome: 'Gross Income',
    occupancyRate: 'Occupancy Rate',
    averageRent: 'Average Rent',
    roi: 'ROI (Return)',
    categoryBreakdown: 'Category Breakdown',
    incomeVsExpenses: 'Income vs Expenses',
    propertyPerformance: 'Property Performance',
    yearToDate: 'Year to Date',
    lastYear: 'Last Year',
    comparison: 'Comparison',
    
    // Property Types
    apartment: 'Apartment',
    house: 'House',
    commercial: 'Commercial',
    land: 'Land',
    
    // Status
    rented: 'Rented',
    vacant: 'Vacant',
    underRenovation: 'Under Renovation',
    
    // Actions
    viewDetails: 'View Details',
    confirmDelete: 'Are you sure you want to delete this property?',
    deleteWarning: 'This action cannot be undone.',
    
    // Messages
    propertySaved: 'Property saved successfully!',
    propertyDeleted: 'Property deleted successfully!',
    fillRequired: 'Please fill all required fields',
    
    // Other
    perMonth: '/month',
    size: 'Size',
    value: 'Value',
  }
};

// ============================================
// INITIAL DATA
// ============================================

const INITIAL_USER = {
  id: 'user_1',
  name: 'Maria Silva',
  email: 'maria.silva@email.pt',
  company: 'Silva Investimentos Imobiliários',
  phone: '+351 912 345 678',
  nif: '123456789',
};

const INITIAL_TENANTS = [
  {
    id: 'tenant_1',
    propertyId: 'prop_1',
    name: 'João Santos',
    email: 'joao.santos@email.pt',
    phone: '+351 917 654 321',
    nif: '234567890',
    leaseStart: '2023-09-01',
    leaseEnd: '2025-08-31',
    monthlyRent: 1200,
    deposit: 2400,
    paymentDay: 5,
    status: 'Ativo',
    contractType: 'Residencial',
    emergencyContact: 'Ana Santos - +351 918 765 432',
    iban: 'PT50 0000 0000 0000 0000 0000 0',
    notes: 'Inquilino de confiança, sempre paga a tempo'
  },
  {
    id: 'tenant_2',
    propertyId: 'prop_2',
    name: 'Carlos Oliveira',
    email: 'carlos.oliveira@email.pt',
    phone: '+351 934 567 890',
    nif: '345678901',
    leaseStart: '2024-02-01',
    leaseEnd: '2026-01-31',
    monthlyRent: 850,
    deposit: 1700,
    paymentDay: 1,
    status: 'Ativo',
    contractType: 'Residencial',
    emergencyContact: 'Rita Oliveira - +351 935 678 901',
    iban: 'PT50 1111 1111 1111 1111 1111 1',
    notes: ''
  }
];

const INITIAL_INCOME = [
  {
    id: 'inc_1',
    date: '2024-02-05',
    propertyId: 'prop_1',
    tenantId: 'tenant_1',
    tenantName: 'João Santos',
    type: 'Renda Mensal',
    amount: 1200,
    paymentMethod: 'Transferência Bancária',
    reference: 'MB-2024-0205',
    notes: 'Pagamento pontual'
  },
  {
    id: 'inc_2',
    date: '2024-02-01',
    propertyId: 'prop_2',
    tenantId: 'tenant_2',
    tenantName: 'Carlos Oliveira',
    type: 'Renda Mensal',
    amount: 850,
    paymentMethod: 'MB Way',
    reference: 'MBW-2024-0201',
    notes: ''
  },
  {
    id: 'inc_3',
    date: '2024-01-05',
    propertyId: 'prop_1',
    tenantId: 'tenant_1',
    tenantName: 'João Santos',
    type: 'Renda Mensal',
    amount: 1200,
    paymentMethod: 'Transferência Bancária',
    reference: 'MB-2024-0105',
    notes: ''
  },
  {
    id: 'inc_4',
    date: '2024-01-01',
    propertyId: 'prop_2',
    tenantId: 'tenant_2',
    tenantName: 'Carlos Oliveira',
    type: 'Renda Mensal',
    amount: 850,
    paymentMethod: 'MB Way',
    reference: 'MBW-2024-0101',
    notes: ''
  },
  {
    id: 'inc_5',
    date: '2023-09-01',
    propertyId: 'prop_1',
    tenantId: 'tenant_1',
    tenantName: 'João Santos',
    type: 'Caução',
    amount: 2400,
    paymentMethod: 'Transferência Bancária',
    reference: 'DEP-2023-0901',
    notes: 'Caução inicial - 2 meses de renda'
  }
];

const INITIAL_EXPENSES = [
  {
    id: 'exp_1',
    date: '2024-02-10',
    propertyId: 'prop_1',
    category: 'Condomínio',
    vendor: 'Condomínio Rua Augusta',
    vendorNIF: '500000000',
    description: 'Taxa mensal de condomínio',
    amount: 85,
    paymentMethod: 'Transferência Bancária',
    hasVAT: true,
    vatAmount: 19.55,
    reference: 'COND-0224',
    notes: ''
  },
  {
    id: 'exp_2',
    date: '2024-02-01',
    propertyId: 'prop_1',
    category: 'IMI',
    vendor: 'Autoridade Tributária',
    vendorNIF: '500000001',
    description: 'IMI 1º trimestre 2024',
    amount: 300,
    paymentMethod: 'Multibanco',
    hasVAT: false,
    vatAmount: 0,
    reference: 'IMI-2024-Q1',
    notes: 'Pagamento trimestral'
  },
  {
    id: 'exp_3',
    date: '2024-01-15',
    propertyId: 'prop_2',
    category: 'Seguro',
    vendor: 'Seguros Portugal SA',
    vendorNIF: '500000002',
    description: 'Seguro anual do imóvel',
    amount: 320,
    paymentMethod: 'Débito Direto',
    hasVAT: true,
    vatAmount: 73.60,
    reference: 'SEG-2024-001',
    notes: 'Seguro multirriscos'
  },
  {
    id: 'exp_4',
    date: '2024-01-20',
    propertyId: 'prop_1',
    category: 'Manutenção',
    vendor: 'Canalização Silva',
    vendorNIF: '200000000',
    description: 'Reparação torneira cozinha',
    amount: 65,
    paymentMethod: 'Dinheiro',
    hasVAT: true,
    vatAmount: 14.95,
    reference: '',
    notes: 'Reparação urgente'
  },
  {
    id: 'exp_5',
    date: '2024-02-05',
    propertyId: 'prop_3',
    category: 'Certificado Energético',
    vendor: 'EnerCert Lda',
    vendorNIF: '200000001',
    description: 'Renovação certificado energético',
    amount: 150,
    paymentMethod: 'Transferência Bancária',
    hasVAT: true,
    vatAmount: 34.50,
    reference: 'CERT-2024-034',
    notes: 'Válido por 10 anos'
  },
  {
    id: 'exp_6',
    date: '2024-01-10',
    propertyId: 'prop_2',
    category: 'Contabilidade',
    vendor: 'Contabilistas Porto',
    vendorNIF: '200000002',
    description: 'Serviços contabilidade anual',
    amount: 450,
    paymentMethod: 'Transferência Bancária',
    hasVAT: true,
    vatAmount: 103.50,
    reference: 'CONT-2024',
    notes: 'Declaração IRS incluída'
  }
];

const INITIAL_MAINTENANCE = [
  {
    id: 'maint_1',
    propertyId: 'prop_1',
    requestDate: '2024-01-20',
    category: 'Canalização',
    description: 'Torneira da cozinha com fuga de água',
    priority: 'Média',
    status: 'Concluído',
    scheduledDate: '2024-01-22',
    completedDate: '2024-01-22',
    vendor: 'Canalização Silva',
    vendorNIF: '200000000',
    vendorPhone: '+351 912 345 678',
    cost: 65,
    reportedBy: 'João Santos (Inquilino)',
    notes: 'Reparação rápida e eficiente'
  },
  {
    id: 'maint_2',
    propertyId: 'prop_2',
    requestDate: '2024-02-08',
    category: 'Eletricidade',
    description: 'Disjuntor dispara frequentemente',
    priority: 'Alta',
    status: 'Agendado',
    scheduledDate: '2024-02-12',
    completedDate: null,
    vendor: 'Electricidade Porto',
    vendorNIF: '200000001',
    vendorPhone: '+351 223 456 789',
    cost: null,
    reportedBy: 'Carlos Oliveira (Inquilino)',
    notes: 'Pode ser problema no quadro elétrico'
  },
  {
    id: 'maint_3',
    propertyId: 'prop_1',
    requestDate: '2024-02-09',
    category: 'Pintura',
    description: 'Parede da sala com humidade e bolor',
    priority: 'Média',
    status: 'Pendente',
    scheduledDate: null,
    completedDate: null,
    vendor: null,
    vendorNIF: null,
    vendorPhone: null,
    cost: null,
    reportedBy: 'João Santos (Inquilino)',
    notes: 'Verificar origem da humidade antes de pintar'
  },
  {
    id: 'maint_4',
    propertyId: 'prop_3',
    requestDate: '2024-02-10',
    category: 'AVAC',
    description: 'Ar condicionado não arrefece',
    priority: 'Urgente',
    status: 'Em Progresso',
    scheduledDate: '2024-02-11',
    completedDate: null,
    vendor: 'Climatização Cascais',
    vendorNIF: '200000002',
    vendorPhone: '+351 214 567 890',
    cost: 120,
    reportedBy: 'Proprietário',
    notes: 'Recarga de gás necessária'
  },
  {
    id: 'maint_5',
    propertyId: 'prop_2',
    requestDate: '2024-01-15',
    category: 'Fechaduras',
    description: 'Porta de entrada com fechadura emperrada',
    priority: 'Baixa',
    status: 'Cancelado',
    scheduledDate: '2024-01-18',
    completedDate: null,
    vendor: null,
    vendorNIF: null,
    vendorPhone: null,
    cost: 0,
    reportedBy: 'Carlos Oliveira (Inquilino)',
    notes: 'Inquilino resolveu o problema sozinho'
  }
];

const INITIAL_DOCUMENTS = [
  {
    id: 'doc_1',
    propertyId: 'prop_1',
    tenantId: 'tenant_1',
    type: 'Contrato de Arrendamento',
    name: 'Contrato João Santos 2023-2025',
    uploadDate: '2023-09-01',
    expirationDate: '2025-08-31',
    fileUrl: '#',
    fileSize: '245 KB',
    tags: 'contrato, residencial, joão santos',
    notes: 'Contrato inicial com duração de 2 anos'
  },
  {
    id: 'doc_2',
    propertyId: 'prop_1',
    tenantId: null,
    type: 'Certificado Energético',
    name: 'CE Rua Augusta 125 - Classe B',
    uploadDate: '2024-01-15',
    expirationDate: '2026-06-30',
    fileUrl: '#',
    fileSize: '1.2 MB',
    tags: 'certificado, energia, classe B',
    notes: 'Válido por 10 anos'
  },
  {
    id: 'doc_3',
    propertyId: 'prop_1',
    tenantId: null,
    type: 'Recibo IMI',
    name: 'IMI 2023 - Rua Augusta',
    uploadDate: '2023-12-01',
    expirationDate: null,
    fileUrl: '#',
    fileSize: '180 KB',
    tags: 'imi, 2023, finanças',
    notes: 'Pagamento anual IMI'
  },
  {
    id: 'doc_4',
    propertyId: 'prop_2',
    tenantId: 'tenant_2',
    type: 'Contrato de Arrendamento',
    name: 'Contrato Carlos Oliveira 2024-2026',
    uploadDate: '2024-02-01',
    expirationDate: '2026-01-31',
    fileUrl: '#',
    fileSize: '320 KB',
    tags: 'contrato, residencial, carlos oliveira',
    notes: 'Renovação automática após 2 anos'
  },
  {
    id: 'doc_5',
    propertyId: 'prop_2',
    tenantId: null,
    type: 'Apólice de Seguro',
    name: 'Seguro Multirriscos 2024',
    uploadDate: '2024-01-10',
    expirationDate: '2025-01-10',
    fileUrl: '#',
    fileSize: '890 KB',
    tags: 'seguro, multirriscos, 2024',
    notes: 'Seguro com cobertura total'
  },
  {
    id: 'doc_6',
    propertyId: 'prop_1',
    tenantId: null,
    type: 'Escritura',
    name: 'Escritura Pública - Rua Augusta',
    uploadDate: '2020-05-15',
    expirationDate: null,
    fileUrl: '#',
    fileSize: '3.4 MB',
    tags: 'escritura, compra, propriedade',
    notes: 'Documento de propriedade original'
  },
  {
    id: 'doc_7',
    propertyId: 'prop_1',
    tenantId: null,
    type: 'Despesas Condomínio',
    name: 'Condomínio Jan-Dez 2023',
    uploadDate: '2024-01-05',
    expirationDate: null,
    fileUrl: '#',
    fileSize: '425 KB',
    tags: 'condomínio, 2023, despesas',
    notes: 'Resumo anual de despesas'
  },
  {
    id: 'doc_8',
    propertyId: 'prop_3',
    tenantId: null,
    type: 'Relatório de Inspeção',
    name: 'Inspeção Técnica Moradia Cascais',
    uploadDate: '2023-11-20',
    expirationDate: null,
    fileUrl: '#',
    fileSize: '2.1 MB',
    tags: 'inspeção, técnica, estrutura',
    notes: 'Inspeção antes da compra - tudo OK'
  }
];

const INITIAL_PROPERTIES = [
  {
    id: 'prop_1',
    name: 'Apartamento Centro Lisboa',
    address: 'Rua Augusta, 125 - 2º Esq',
    city: 'Lisboa',
    postalCode: '1100-048',
    freguesia: 'Santa Maria Maior',
    concelho: 'Lisboa',
    type: 'Apartamento',
    bedrooms: 2,
    bathrooms: 1,
    sqMeters: 85,
    purchasePrice: 280000,
    currentValue: 320000,
    status: 'Arrendado',
    energyCertificate: 'B',
    energyCertExpiry: '2026-06-30',
    imiValue: 1200,
  },
  {
    id: 'prop_2',
    name: 'T1 Baixa Porto',
    address: 'Rua das Flores, 87',
    city: 'Porto',
    postalCode: '4050-262',
    freguesia: 'Cedofeita',
    concelho: 'Porto',
    type: 'Apartamento',
    bedrooms: 1,
    bathrooms: 1,
    sqMeters: 55,
    purchasePrice: 150000,
    currentValue: 175000,
    status: 'Arrendado',
    energyCertificate: 'C',
    energyCertExpiry: '2025-12-15',
    imiValue: 680,
  },
  {
    id: 'prop_3',
    name: 'Moradia Cascais',
    address: 'Avenida Marginal, 234',
    city: 'Cascais',
    postalCode: '2750-374',
    freguesia: 'Cascais e Estoril',
    concelho: 'Cascais',
    type: 'Moradia',
    bedrooms: 4,
    bathrooms: 3,
    sqMeters: 180,
    purchasePrice: 650000,
    currentValue: 720000,
    status: 'Vago',
    energyCertificate: 'A',
    energyCertExpiry: '2027-03-20',
    imiValue: 3200,
  }
];

// ============================================
// MAIN APP
// ============================================

export default function PropertyManagementApp() {
  const [user] = useState(INITIAL_USER);
  const [language, setLanguage] = useState('pt');
  const [currentView, setCurrentView] = useState('properties');
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [tenants, setTenants] = useState(INITIAL_TENANTS);
  const [income, setIncome] = useState(INITIAL_INCOME);
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [maintenance, setMaintenance] = useState(INITIAL_MAINTENANCE);
  const [documents, setDocuments] = useState(INITIAL_DOCUMENTS);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Notification and Settings States
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'rentDueReminder',
      title: 'Renda a vencer em 3 dias',
      message: 'Renda do apartamento T2 Lisboa - João Silva',
      property: 'Apartamento T2 Lisboa',
      date: new Date().toISOString(),
      read: false,
      priority: 'high'
    },
    {
      id: 2,
      type: 'documentExpiry',
      title: 'Certificado Energético a expirar',
      message: 'O certificado energético da Moradia Porto expira em 15 dias',
      property: 'Moradia Porto',
      date: new Date(Date.now() - 86400000).toISOString(),
      read: false,
      priority: 'medium'
    },
    {
      id: 3,
      type: 'maintenanceAlert',
      title: 'Manutenção agendada',
      message: 'Reparação de canalização agendada para amanhã',
      property: 'Apartamento T1 Cascais',
      date: new Date(Date.now() - 172800000).toISOString(),
      read: true,
      priority: 'medium'
    },
    {
      id: 4,
      type: 'paymentReceived',
      title: 'Pagamento recebido',
      message: 'Renda de €850 recebida de Maria Costa',
      property: 'Apartamento T2 Lisboa',
      date: new Date(Date.now() - 259200000).toISOString(),
      read: true,
      priority: 'low'
    },
    {
      id: 5,
      type: 'contractExpiry',
      title: 'Contrato a terminar',
      message: 'O contrato de Pedro Alves termina em 60 dias',
      property: 'Loja Comercial Centro',
      date: new Date(Date.now() - 432000000).toISOString(),
      read: false,
      priority: 'high'
    }
  ]);
  
  const [userSettings, setUserSettings] = useState({
    profile: {
      fullName: 'António Silva',
      email: 'antonio.silva@email.com',
      phone: '+351 912 345 678',
      company: 'Silva Imobiliária',
      nif: '123456789',
      photo: null
    },
    notifications: {
      email: true,
      push: true,
      sms: false,
      rentDue: true,
      maintenance: true,
      docExpiry: true,
      contractEnd: true,
      payments: true,
      expenses: true,
      daysBeforeRent: 3,
      daysBeforeExpiry: 15
    },
    preferences: {
      language: 'pt',
      currency: 'EUR',
      timezone: 'Europe/Lisbon',
      dateFormat: 'DD/MM/YYYY',
      theme: 'light'
    },
    security: {
      twoFactor: false,
      lastPasswordChange: '2024-01-15'
    }
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAsRead = (id) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleDeleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleClearAllNotifications = () => {
    setNotifications([]);
    setShowNotifications(false);
  };

  const t = translations[language];

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'pt' ? 'en' : 'pt');
  };

  const stats = {
    totalProperties: properties.length,
    occupiedUnits: properties.filter(p => p.status === 'Arrendado' || p.status === 'Rented').length,
    monthlyRevenue: tenants.filter(t => t.status === 'Ativo' || t.status === 'Active').reduce((sum, t) => sum + t.monthlyRent, 0),
    portfolioValue: properties.reduce((sum, p) => sum + p.currentValue, 0)
  };

  return (
    <div className="app-container">
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        user={user}
        t={t}
      />

      <div className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <TopBar 
          user={user} 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          language={language}
          toggleLanguage={toggleLanguage}
          notificationCount={unreadCount}
          onNotificationClick={() => setShowNotifications(!showNotifications)}
        />

        <div className="content-area">
          {currentView === 'dashboard' && (
            <DashboardView stats={stats} t={t} onNavigate={setCurrentView} />
          )}
          {currentView === 'properties' && (
            <PropertiesView 
              properties={properties}
              setProperties={setProperties}
              t={t}
              language={language}
            />
          )}
          {currentView === 'tenants' && (
            <TenantsView 
              tenants={tenants}
              setTenants={setTenants}
              properties={properties}
              t={t}
              language={language}
            />
          )}
          {currentView === 'income' && (
            <IncomeView 
              income={income}
              setIncome={setIncome}
              properties={properties}
              tenants={tenants}
              t={t}
              language={language}
            />
          )}
          {currentView === 'expenses' && (
            <ExpensesView 
              expenses={expenses}
              setExpenses={setExpenses}
              properties={properties}
              t={t}
              language={language}
            />
          )}
          {currentView === 'maintenance' && (
            <MaintenanceView 
              maintenance={maintenance}
              setMaintenance={setMaintenance}
              properties={properties}
              t={t}
              language={language}
            />
          )}
          {currentView === 'documents' && (
            <DocumentsView 
              documents={documents}
              setDocuments={setDocuments}
              properties={properties}
              tenants={tenants}
              t={t}
              language={language}
            />
          )}
          {currentView === 'reports' && (
            <ReportsView 
              income={income}
              expenses={expenses}
              properties={properties}
              tenants={tenants}
              t={t}
              language={language}
            />
          )}
          {currentView === 'settings' && (
            <SettingsView 
              userSettings={userSettings}
              setUserSettings={setUserSettings}
              t={t}
              language={language}
            />
          )}
        </div>
        
        {showNotifications && (
          <NotificationsPanel
            notifications={notifications}
            onClose={() => setShowNotifications(false)}
            onMarkAsRead={handleMarkAsRead}
            onMarkAllAsRead={handleMarkAllAsRead}
            onDelete={handleDeleteNotification}
            onClearAll={handleClearAllNotifications}
            t={t}
          />
        )}
      </div>

      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .app-container {
          display: flex;
          min-height: 100vh;
          background: linear-gradient(135deg, #1a365d 0%, #2d3748 50%, #1a202c 100%);
          font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
          color: #1a1a2e;
        }

        .main-content {
          flex: 1;
          transition: margin-left 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .main-content.sidebar-open {
          margin-left: 280px;
        }

        .main-content.sidebar-closed {
          margin-left: 0;
        }

        .content-area {
          flex: 1;
          padding: 32px;
          overflow-y: auto;
        }

        @media (max-width: 768px) {
          .main-content.sidebar-open {
            margin-left: 0;
          }
          .content-area {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// SIDEBAR
// ============================================

function Sidebar({ currentView, setCurrentView, isOpen, setIsOpen, user, t }) {
  const menuItems = [
    { id: 'dashboard', label: t.dashboard, icon: Home },
    { id: 'properties', label: t.properties, icon: Building2 },
    { id: 'tenants', label: t.tenants, icon: Users },
    { id: 'income', label: t.income, icon: TrendingUp },
    { id: 'expenses', label: t.expenses, icon: DollarSign },
    { id: 'maintenance', label: t.maintenance, icon: Wrench },
    { id: 'documents', label: t.documents, icon: FileText },
    { id: 'reports', label: t.reports, icon: BarChart3 }
  ];

  return (
    <>
      <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <Building2 size={32} strokeWidth={2.5} />
            <span className="logo-text">ImoGest</span>
          </div>
        </div>

        <div className="sidebar-user">
          <div className="user-avatar">{user.name.charAt(0)}</div>
          <div className="user-info">
            <div className="user-name">{user.name}</div>
            <div className="user-email">{user.company}</div>
            <div className="user-nif">NIF: {user.nif}</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${currentView === item.id ? 'active' : ''}`}
                onClick={() => setCurrentView(item.id)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item">
            <Settings size={20} />
            <span>{t.settings}</span>
          </button>
          <button className="nav-item">
            <LogOut size={20} />
            <span>{t.logout}</span>
          </button>
        </div>
      </div>

      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />}

      <style jsx>{`
        .sidebar {
          position: fixed;
          left: 0;
          top: 0;
          height: 100vh;
          width: 280px;
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(20px);
          border-right: 1px solid rgba(0, 0, 0, 0.08);
          display: flex;
          flex-direction: column;
          z-index: 1000;
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 4px 0 24px rgba(0, 0, 0, 0.12);
        }

        .sidebar.closed {
          transform: translateX(-100%);
        }

        .sidebar-header {
          padding: 28px 24px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.06);
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 14px;
          color: #1a365d;
          font-weight: 800;
          font-size: 24px;
        }

        .logo svg {
          color: #2b6cb0;
        }

        .sidebar-user {
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 14px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.06);
          background: linear-gradient(135deg, rgba(43, 108, 176, 0.08), rgba(49, 130, 206, 0.08));
        }

        .user-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 18px;
        }

        .user-info {
          flex: 1;
          min-width: 0;
        }

        .user-name {
          font-weight: 600;
          font-size: 15px;
          color: #1a1a2e;
        }

        .user-email {
          font-size: 12px;
          color: #64748b;
          margin-top: 2px;
        }

        .user-nif {
          font-size: 11px;
          color: #94a3b8;
          font-family: 'Courier New', monospace;
          margin-top: 2px;
        }

        .sidebar-nav {
          flex: 1;
          padding: 16px 12px;
          overflow-y: auto;
        }

        .nav-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 16px;
          border: none;
          background: transparent;
          color: #475569;
          font-size: 15px;
          font-weight: 500;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-bottom: 4px;
          font-family: inherit;
        }

        .nav-item:hover {
          background: rgba(43, 108, 176, 0.08);
          color: #2b6cb0;
          transform: translateX(2px);
        }

        .nav-item.active {
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          box-shadow: 0 4px 12px rgba(43, 108, 176, 0.3);
        }

        .sidebar-footer {
          padding: 16px 12px;
          border-top: 1px solid rgba(0, 0, 0, 0.06);
        }

        .sidebar-overlay {
          display: none;
        }

        @media (max-width: 768px) {
          .sidebar-overlay {
            display: block;
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.5);
            z-index: 999;
          }
        }
      `}</style>
    </>
  );
}

// ============================================
// TOP BAR
// ============================================

function TopBar({ onMenuClick, language, toggleLanguage, notificationCount = 0, onNotificationClick }) {
  return (
    <div className="topbar">
      <button className="menu-button" onClick={onMenuClick}>
        <Menu size={24} />
      </button>

      <div className="topbar-right">
        <button className="lang-button" onClick={toggleLanguage}>
          <Globe size={18} />
          <span>{language === 'pt' ? 'PT' : 'EN'}</span>
        </button>
        <button className="icon-button" onClick={onNotificationClick}>
          <Bell size={24} />
          {notificationCount > 0 && (
            <span className="notification-badge">{notificationCount}</span>
          )}
        </button>
      </div>

      <style jsx>{`
        .topbar {
          height: 72px;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .menu-button {
          display: none;
          padding: 10px;
          border: none;
          background: transparent;
          cursor: pointer;
          color: #1a1a2e;
          border-radius: 8px;
        }

        .topbar-right {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-left: auto;
        }

        .lang-button {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 10px 16px;
          border: 1px solid rgba(43, 108, 176, 0.2);
          background: white;
          border-radius: 10px;
          color: #2b6cb0;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .icon-button {
          position: relative;
          width: 48px;
          height: 48px;
          border: none;
          background: rgba(43, 108, 176, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #2b6cb0;
          transition: all 0.2s;
        }
        
        .icon-button:hover {
          background: rgba(43, 108, 176, 0.15);
          transform: scale(1.05);
        }

        .notification-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          background: #ef4444;
          color: white;
          font-size: 11px;
          font-weight: 600;
          padding: 2px 6px;
          border-radius: 10px;
        }

        @media (max-width: 768px) {
          .menu-button {
            display: flex;
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// DASHBOARD VIEW
// ============================================

function DashboardView({ stats, t, onNavigate }) {
  const statCards = [
    { label: t.totalProperties, value: stats.totalProperties, icon: Building2, color: '#2b6cb0' },
    { label: t.occupiedUnits, value: stats.occupiedUnits, icon: Users, color: '#10b981' },
    { label: t.monthlyRevenue, value: `€${stats.monthlyRevenue}`, icon: Euro, color: '#8b5cf6' },
    { label: t.portfolioValue, value: `€${(stats.portfolioValue / 1000).toFixed(0)}K`, icon: BarChart3, color: '#f59e0b' }
  ];

  return (
    <div className="view">
      <h1 className="page-title">{t.dashboard}</h1>
      <p className="page-subtitle">{t.welcomeBack}</p>

      <div className="stats-grid">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="stat-card">
              <div className="stat-icon" style={{ background: `${stat.color}20`, color: stat.color }}>
                <Icon size={24} />
              </div>
              <div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-value">{stat.value}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="quick-action">
        <button className="primary-button" onClick={() => onNavigate('properties')}>
          <Building2 size={20} />
          {t.properties}
        </button>
      </div>

      <style jsx>{`
        .view {
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .page-title {
          font-size: 36px;
          font-weight: 800;
          color: white;
          margin-bottom: 8px;
        }

        .page-subtitle {
          color: rgba(255, 255, 255, 0.7);
          font-size: 16px;
          margin-bottom: 32px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }

        .stat-card {
          background: white;
          padding: 24px;
          border-radius: 16px;
          display: flex;
          gap: 16px;
          align-items: center;
        }

        .stat-icon {
          width: 56px;
          height: 56px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-label {
          color: #64748b;
          font-size: 14px;
          margin-bottom: 4px;
        }

        .stat-value {
          font-size: 28px;
          font-weight: 700;
          color: #1a1a2e;
        }

        .quick-action {
          display: flex;
          gap: 12px;
        }

        .primary-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 14px 24px;
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }
      `}</style>
    </div>
  );
}

// ============================================
// PROPERTIES VIEW (FULLY FUNCTIONAL)
// ============================================

function PropertiesView({ properties, setProperties, t, language }) {
  const [showModal, setShowModal] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAdd = () => {
    setEditingProperty(null);
    setShowModal(true);
  };

  const handleEdit = (property) => {
    setEditingProperty(property);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm(t.confirmDelete)) {
      setProperties(properties.filter(p => p.id !== id));
    }
  };

  const handleSave = (property) => {
    if (editingProperty) {
      setProperties(properties.map(p => p.id === editingProperty.id ? property : p));
    } else {
      setProperties([...properties, { ...property, id: `prop_${Date.now()}` }]);
    }
    setShowModal(false);
  };

  const filteredProperties = properties.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="view">
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.properties}</h1>
          <p className="page-subtitle">{t.managePortfolio}</p>
        </div>
        <button className="primary-button" onClick={handleAdd}>
          <Plus size={20} />
          {t.addProperty}
        </button>
      </div>

      <div className="search-bar">
        <Search size={20} />
        <input
          type="text"
          placeholder={t.search}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="properties-grid">
        {filteredProperties.map(property => (
          <PropertyCard
            key={property.id}
            property={property}
            onEdit={handleEdit}
            onDelete={handleDelete}
            t={t}
            language={language}
          />
        ))}
      </div>

      {showModal && (
        <PropertyModal
          property={editingProperty}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
          t={t}
        />
      )}

      <style jsx>{`
        .view {
          animation: fadeIn 0.3s ease;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
        }

        .page-title {
          font-size: 36px;
          font-weight: 800;
          color: white;
          margin-bottom: 8px;
        }

        .page-subtitle {
          color: rgba(255, 255, 255, 0.7);
          font-size: 16px;
        }

        .primary-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 14px 24px;
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .search-bar {
          display: flex;
          align-items: center;
          gap: 12px;
          background: white;
          padding: 12px 20px;
          border-radius: 12px;
          margin-bottom: 24px;
        }

        .search-bar input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 15px;
          font-family: inherit;
        }

        .properties-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 24px;
        }

        @media (max-width: 768px) {
          .page-header {
            flex-direction: column;
            gap: 16px;
          }
          .properties-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// PROPERTY CARD
// ============================================

function PropertyCard({ property, onEdit, onDelete, t, language }) {
  const statusClass = property.status === 'Arrendado' || property.status === 'Rented' ? 'rented' : 'vacant';

  return (
    <div className="property-card">
      <div className="property-image">
        <div className="property-image-placeholder">
          <Building2 size={48} />
        </div>
        <div className={`property-status ${statusClass}`}>
          {property.status}
        </div>
      </div>
      <div className="property-content">
        <h3 className="property-name">{property.name}</h3>
        <div className="property-address">
          <MapPin size={14} />
          {property.address}, {property.city}
        </div>
        <div className="property-details">
          <div className="property-detail">
            <span className="detail-label">{t.propertyType}</span>
            <span className="detail-value">{property.type}</span>
          </div>
          <div className="property-detail">
            <span className="detail-label">{t.size}</span>
            <span className="detail-value">{property.sqMeters}m²</span>
          </div>
          <div className="property-detail">
            <span className="detail-label">{t.value}</span>
            <span className="detail-value">€{(property.currentValue / 1000).toFixed(0)}K</span>
          </div>
        </div>
        <div className="property-energy">
          <FileCheck size={16} />
          {language === 'pt' ? 'Cert. Energético' : 'Energy Cert'}: <strong>{property.energyCertificate}</strong>
        </div>
        <div className="property-actions">
          <button className="icon-btn" onClick={() => onEdit(property)}>
            <Edit size={18} />
          </button>
          <button className="icon-btn danger" onClick={() => onDelete(property.id)}>
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <style jsx>{`
        .property-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 4px 24px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease;
        }

        .property-card:hover {
          transform: translateY(-8px);
        }

        .property-image {
          position: relative;
          height: 200px;
          background: linear-gradient(135deg, #2b6cb0 0%, #3182ce 100%);
        }

        .property-image-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255, 255, 255, 0.6);
        }

        .property-status {
          position: absolute;
          top: 16px;
          right: 16px;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .property-status.rented {
          background: rgba(16, 185, 129, 0.9);
          color: white;
        }

        .property-status.vacant {
          background: rgba(239, 68, 68, 0.9);
          color: white;
        }

        .property-content {
          padding: 24px;
        }

        .property-name {
          font-size: 22px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 8px;
        }

        .property-address {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #64748b;
          font-size: 14px;
          margin-bottom: 20px;
        }

        .property-details {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          padding: 16px 0;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          margin-bottom: 16px;
        }

        .property-detail {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .detail-label {
          font-size: 12px;
          color: #64748b;
        }

        .detail-value {
          font-size: 15px;
          font-weight: 700;
          color: #1a1a2e;
        }

        .property-energy {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 12px;
          background: rgba(16, 185, 129, 0.08);
          border-radius: 10px;
          color: #059669;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 16px;
        }

        .property-actions {
          display: flex;
          gap: 8px;
        }

        .icon-btn {
          flex: 1;
          padding: 10px;
          border: 1px solid rgba(0, 0, 0, 0.1);
          background: white;
          border-radius: 10px;
          cursor: pointer;
          color: #64748b;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-btn:hover {
          background: rgba(43, 108, 176, 0.05);
          color: #2b6cb0;
          border-color: #2b6cb0;
        }

        .icon-btn.danger:hover {
          background: rgba(239, 68, 68, 0.05);
          color: #ef4444;
          border-color: #ef4444;
        }
      `}</style>
    </div>
  );
}

// ============================================
// PROPERTY MODAL (ADD/EDIT)
// ============================================

function PropertyModal({ property, onSave, onClose, t }) {
  const [formData, setFormData] = useState(property || {
    name: '',
    address: '',
    city: '',
    postalCode: '',
    freguesia: '',
    concelho: '',
    type: 'Apartamento',
    bedrooms: 1,
    bathrooms: 1,
    sqMeters: 0,
    purchasePrice: 0,
    currentValue: 0,
    status: 'Vago',
    energyCertificate: 'B',
    energyCertExpiry: '',
    imiValue: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.city) {
      alert(t.fillRequired);
      return;
    }
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{property ? t.editProperty : t.addProperty}</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>{t.propertyName} *</label>
              <input name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t.propertyType}</label>
              <select name="type" value={formData.type} onChange={handleChange}>
                <option value="Apartamento">{t.apartment}</option>
                <option value="Moradia">{t.house}</option>
                <option value="Comercial">{t.commercial}</option>
                <option value="Terreno">{t.land}</option>
              </select>
            </div>
            <div className="form-group full-width">
              <label>{t.address}</label>
              <input name="address" value={formData.address} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>{t.city} *</label>
              <input name="city" value={formData.city} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t.postalCode}</label>
              <input name="postalCode" value={formData.postalCode} onChange={handleChange} placeholder="1100-048" />
            </div>
            <div className="form-group">
              <label>{t.freguesia}</label>
              <input name="freguesia" value={formData.freguesia} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>{t.concelho}</label>
              <input name="concelho" value={formData.concelho} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>{t.bedrooms}</label>
              <input name="bedrooms" type="number" value={formData.bedrooms} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>{t.bathrooms}</label>
              <input name="bathrooms" type="number" value={formData.bathrooms} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>{t.sqMeters}</label>
              <input name="sqMeters" type="number" value={formData.sqMeters} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>{t.purchasePrice} (€)</label>
              <input name="purchasePrice" type="number" value={formData.purchasePrice} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>{t.currentValue} (€)</label>
              <input name="currentValue" type="number" value={formData.currentValue} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>{t.status}</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="Vago">{t.vacant}</option>
                <option value="Arrendado">{t.rented}</option>
                <option value="Em Renovação">{t.underRenovation}</option>
              </select>
            </div>
            <div className="form-group">
              <label>{t.energyCertificate}</label>
              <select name="energyCertificate" value={formData.energyCertificate} onChange={handleChange}>
                <option value="A+">A+</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
                <option value="E">E</option>
                <option value="F">F</option>
                <option value="G">G</option>
              </select>
            </div>
            <div className="form-group">
              <label>{t.energyCertExpiry}</label>
              <input name="energyCertExpiry" type="date" value={formData.energyCertExpiry} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>{t.imiValue} (€/ano)</label>
              <input name="imiValue" type="number" value={formData.imiValue} onChange={handleChange} />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="secondary-button" onClick={onClose}>
              {t.cancel}
            </button>
            <button type="submit" className="primary-button">
              <Save size={20} />
              {t.save}
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          animation: fadeIn 0.2s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .modal {
          background: white;
          border-radius: 24px;
          max-width: 800px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: slideUp 0.3s ease;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .modal-header {
          padding: 32px 32px 24px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-header h2 {
          font-size: 24px;
          font-weight: 700;
          color: #1a1a2e;
        }

        .close-btn {
          width: 40px;
          height: 40px;
          border: none;
          background: rgba(0, 0, 0, 0.05);
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748b;
        }

        .modal-body {
          padding: 24px 32px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 24px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group.full-width {
          grid-column: span 2;
        }

        .form-group label {
          font-size: 14px;
          font-weight: 600;
          color: #475569;
        }

        .form-group input,
        .form-group select {
          padding: 12px 16px;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 10px;
          font-size: 15px;
          font-family: inherit;
          outline: none;
        }

        .form-group input:focus,
        .form-group select:focus {
          border-color: #2b6cb0;
          box-shadow: 0 0 0 3px rgba(43, 108, 176, 0.1);
        }

        .modal-footer {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          padding-top: 24px;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
        }

        .primary-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .secondary-button {
          padding: 12px 24px;
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          .form-group.full-width {
            grid-column: span 1;
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// REPORTS VIEW (FULLY FUNCTIONAL)
// ============================================

function ReportsView({ income, expenses, properties, tenants, t, language }) {
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedPeriod, setSelectedPeriod] = useState('year');

  // Calculate financial data
  const calculateFinancials = () => {
    const currentDate = new Date();
    
    // Filter by selected period
    const filterByPeriod = (items) => {
      return items.filter(item => {
        const itemDate = new Date(item.date);
        if (selectedPeriod === 'year') {
          return itemDate.getFullYear() === selectedYear;
        } else if (selectedPeriod === 'month') {
          return itemDate.getFullYear() === currentDate.getFullYear() &&
                 itemDate.getMonth() === currentDate.getMonth();
        }
        return true;
      });
    };

    const filteredIncome = filterByPeriod(income);
    const filteredExpenses = filterByPeriod(expenses);

    const totalIncome = filteredIncome.reduce((sum, i) => sum + parseFloat(i.amount || 0), 0);
    const totalExpenses = filteredExpenses.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);
    const netIncome = totalIncome - totalExpenses;

    // Income by month
    const incomeByMonth = {};
    const expensesByMonth = {};
    for (let i = 0; i < 12; i++) {
      const monthName = new Date(selectedYear, i, 1).toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-US', { month: 'short' });
      incomeByMonth[monthName] = 0;
      expensesByMonth[monthName] = 0;
    }

    filteredIncome.forEach(item => {
      const month = new Date(item.date).toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-US', { month: 'short' });
      incomeByMonth[month] = (incomeByMonth[month] || 0) + parseFloat(item.amount);
    });

    filteredExpenses.forEach(item => {
      const month = new Date(item.date).toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-US', { month: 'short' });
      expensesByMonth[month] = (expensesByMonth[month] || 0) + parseFloat(item.amount);
    });

    // Expenses by category
    const expensesByCategory = {};
    filteredExpenses.forEach(exp => {
      expensesByCategory[exp.category] = (expensesByCategory[exp.category] || 0) + parseFloat(exp.amount);
    });

    // Performance by property
    const performanceByProperty = properties.map(property => {
      const propIncome = filteredIncome
        .filter(i => i.propertyId === property.id)
        .reduce((sum, i) => sum + parseFloat(i.amount), 0);
      
      const propExpenses = filteredExpenses
        .filter(e => e.propertyId === property.id)
        .reduce((sum, e) => sum + parseFloat(e.amount), 0);
      
      const propNet = propIncome - propExpenses;
      const roi = property.currentValue > 0 ? (propNet / property.currentValue) * 100 : 0;

      return {
        name: property.name,
        income: propIncome,
        expenses: propExpenses,
        net: propNet,
        roi: roi
      };
    });

    // Calculate occupancy rate
    const occupiedCount = tenants.filter(t => t.status === 'Ativo' || t.status === 'Active').length;
    const occupancyRate = properties.length > 0 ? (occupiedCount / properties.length) * 100 : 0;

    // Calculate average rent
    const activeTenants = tenants.filter(t => t.status === 'Ativo' || t.status === 'Active');
    const averageRent = activeTenants.length > 0 
      ? activeTenants.reduce((sum, t) => sum + t.monthlyRent, 0) / activeTenants.length
      : 0;

    // Calculate portfolio ROI
    const totalValue = properties.reduce((sum, p) => sum + p.currentValue, 0);
    const portfolioROI = totalValue > 0 ? (netIncome / totalValue) * 100 : 0;

    return {
      totalIncome,
      totalExpenses,
      netIncome,
      incomeByMonth,
      expensesByMonth,
      expensesByCategory,
      performanceByProperty,
      occupancyRate,
      averageRent,
      portfolioROI
    };
  };

  const financials = calculateFinancials();

  const availableYears = [2024, 2023, 2022];

  return (
    <div className="view">
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.reports}</h1>
          <p className="page-subtitle">{t.reportsAnalytics}</p>
        </div>
        <div className="header-controls">
          <select value={selectedPeriod} onChange={(e) => setSelectedPeriod(e.target.value)}>
            <option value="month">{language === 'pt' ? 'Este Mês' : 'This Month'}</option>
            <option value="year">{language === 'pt' ? 'Ano' : 'Year'}</option>
          </select>
          {selectedPeriod === 'year' && (
            <select value={selectedYear} onChange={(e) => setSelectedYear(parseInt(e.target.value))}>
              {availableYears.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          )}
          <button className="export-button">
            <Download size={20} />
            {t.exportReport}
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid">
        <div className="metric-card income">
          <div className="metric-header">
            <TrendingUp size={24} />
            <span>{t.totalIncome}</span>
          </div>
          <div className="metric-value">€{financials.totalIncome.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</div>
        </div>
        <div className="metric-card expense">
          <div className="metric-header">
            <DollarSign size={24} />
            <span>{t.totalExpenses}</span>
          </div>
          <div className="metric-value">€{financials.totalExpenses.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</div>
        </div>
        <div className="metric-card net">
          <div className="metric-header">
            <Euro size={24} />
            <span>{t.netIncome}</span>
          </div>
          <div className="metric-value">€{financials.netIncome.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</div>
        </div>
        <div className="metric-card roi">
          <div className="metric-header">
            <BarChart3 size={24} />
            <span>{t.roi}</span>
          </div>
          <div className="metric-value">{financials.portfolioROI.toFixed(2)}%</div>
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="additional-metrics">
        <div className="mini-metric">
          <div className="mini-label">{t.occupancyRate}</div>
          <div className="mini-value">{financials.occupancyRate.toFixed(0)}%</div>
          <div className="mini-bar">
            <div className="mini-bar-fill" style={{ width: `${financials.occupancyRate}%` }}></div>
          </div>
        </div>
        <div className="mini-metric">
          <div className="mini-label">{t.averageRent}</div>
          <div className="mini-value">€{financials.averageRent.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</div>
        </div>
        <div className="mini-metric">
          <div className="mini-label">{t.totalProperties}</div>
          <div className="mini-value">{properties.length}</div>
        </div>
        <div className="mini-metric">
          <div className="mini-label">{t.activeTenants}</div>
          <div className="mini-value">{tenants.filter(t => t.status === 'Ativo' || t.status === 'Active').length}</div>
        </div>
      </div>

      {/* Income vs Expenses Chart */}
      <div className="chart-section">
        <h3 className="section-title">{t.incomeVsExpenses}</h3>
        <div className="bar-chart">
          {Object.keys(financials.incomeByMonth).map((month, idx) => {
            const incomeAmount = financials.incomeByMonth[month] || 0;
            const expenseAmount = financials.expensesByMonth[month] || 0;
            const maxAmount = Math.max(...Object.values(financials.incomeByMonth), ...Object.values(financials.expensesByMonth));
            
            return (
              <div key={idx} className="bar-group">
                <div className="bars">
                  <div 
                    className="bar income-bar" 
                    style={{ height: `${maxAmount > 0 ? (incomeAmount / maxAmount) * 200 : 0}px` }}
                    title={`€${incomeAmount.toFixed(2)}`}
                  >
                    <span className="bar-label">€{incomeAmount > 0 ? (incomeAmount / 1000).toFixed(1) + 'K' : '0'}</span>
                  </div>
                  <div 
                    className="bar expense-bar" 
                    style={{ height: `${maxAmount > 0 ? (expenseAmount / maxAmount) * 200 : 0}px` }}
                    title={`€${expenseAmount.toFixed(2)}`}
                  >
                    <span className="bar-label">€{expenseAmount > 0 ? (expenseAmount / 1000).toFixed(1) + 'K' : '0'}</span>
                  </div>
                </div>
                <div className="bar-month">{month}</div>
              </div>
            );
          })}
        </div>
        <div className="chart-legend">
          <div className="legend-item">
            <div className="legend-color income"></div>
            <span>{t.income}</span>
          </div>
          <div className="legend-item">
            <div className="legend-color expense"></div>
            <span>{t.expenses}</span>
          </div>
        </div>
      </div>

      {/* Expense Breakdown */}
      {Object.keys(financials.expensesByCategory).length > 0 && (
        <div className="chart-section">
          <h3 className="section-title">{t.categoryBreakdown} - {t.expenses}</h3>
          <div className="category-bars">
            {Object.entries(financials.expensesByCategory)
              .sort((a, b) => b[1] - a[1])
              .map(([category, amount]) => {
                const percentage = (amount / financials.totalExpenses) * 100;
                return (
                  <div key={category} className="category-bar-item">
                    <div className="category-info">
                      <span className="category-name">{category}</span>
                      <span className="category-amount">€{amount.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="category-percentage">{percentage.toFixed(1)}%</span>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* Property Performance */}
      <div className="chart-section">
        <h3 className="section-title">{t.performanceByProperty}</h3>
        <div className="property-performance">
          {financials.performanceByProperty.map((prop, idx) => (
            <div key={idx} className="property-perf-card">
              <h4>{prop.name}</h4>
              <div className="perf-metrics">
                <div className="perf-metric">
                  <span className="perf-label">{t.income}</span>
                  <span className="perf-value income">€{prop.income.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="perf-metric">
                  <span className="perf-label">{t.expenses}</span>
                  <span className="perf-value expense">€{prop.expenses.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="perf-metric">
                  <span className="perf-label">{t.netIncome}</span>
                  <span className="perf-value net">€{prop.net.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="perf-metric">
                  <span className="perf-label">{t.roi}</span>
                  <span className="perf-value roi">{prop.roi.toFixed(2)}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tax Report Summary */}
      <div className="tax-report">
        <h3 className="section-title">{t.taxReport}</h3>
        <div className="tax-summary">
          <div className="tax-info">
            <AlertCircle size={20} />
            <p>
              {language === 'pt' 
                ? 'Este relatório contém os dados necessários para a declaração de IRS (Categoria F - Rendimentos Prediais). Exporte e entregue ao seu contabilista.'
                : 'This report contains the necessary data for IRS declaration (Category F - Property Income). Export and deliver to your accountant.'}
            </p>
          </div>
          <div className="tax-details">
            <div className="tax-item">
              <span>{language === 'pt' ? 'Rendimentos Brutos' : 'Gross Income'}:</span>
              <strong>€{financials.totalIncome.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</strong>
            </div>
            <div className="tax-item">
              <span>{language === 'pt' ? 'Despesas Dedutíveis' : 'Deductible Expenses'}:</span>
              <strong>€{financials.totalExpenses.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</strong>
            </div>
            <div className="tax-item highlight">
              <span>{language === 'pt' ? 'Rendimento Líquido (Categoria F)' : 'Net Income (Category F)'}:</span>
              <strong>€{financials.netIncome.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</strong>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .view {
          animation: fadeIn 0.3s ease;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .page-title {
          font-size: 36px;
          font-weight: 800;
          color: white;
          margin-bottom: 8px;
        }

        .page-subtitle {
          color: rgba(255, 255, 255, 0.7);
          font-size: 16px;
        }

        .header-controls {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .header-controls select {
          padding: 10px 16px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.95);
          border-radius: 10px;
          font-size: 14px;
          font-family: inherit;
          cursor: pointer;
        }

        .export-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: rgba(16, 185, 129, 0.2);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.3);
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.2s ease;
        }

        .export-button:hover {
          background: rgba(16, 185, 129, 0.3);
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin-bottom: 24px;
        }

        .metric-card {
          background: white;
          padding: 24px;
          border-radius: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .metric-card.income { border-left: 4px solid #10b981; }
        .metric-card.expense { border-left: 4px solid #ef4444; }
        .metric-card.net { border-left: 4px solid #6366f1; }
        .metric-card.roi { border-left: 4px solid #f59e0b; }

        .metric-header {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #64748b;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 12px;
        }

        .metric-value {
          font-size: 32px;
          font-weight: 800;
          color: #1a1a2e;
        }

        .additional-metrics {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
          margin-bottom: 32px;
        }

        .mini-metric {
          background: white;
          padding: 16px;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .mini-label {
          font-size: 13px;
          color: #64748b;
          margin-bottom: 6px;
        }

        .mini-value {
          font-size: 22px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 8px;
        }

        .mini-bar {
          height: 6px;
          background: rgba(0, 0, 0, 0.08);
          border-radius: 3px;
          overflow: hidden;
        }

        .mini-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #10b981, #059669);
          border-radius: 3px;
        }

        .chart-section {
          background: white;
          padding: 28px;
          border-radius: 16px;
          margin-bottom: 24px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .section-title {
          font-size: 20px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 24px;
        }

        .bar-chart {
          display: flex;
          justify-content: space-around;
          align-items: flex-end;
          height: 250px;
          padding: 20px 0;
          gap: 8px;
        }

        .bar-group {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .bars {
          display: flex;
          gap: 4px;
          align-items: flex-end;
          height: 200px;
        }

        .bar {
          width: 20px;
          border-radius: 4px 4px 0 0;
          position: relative;
          transition: all 0.3s ease;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 4px;
        }

        .bar:hover {
          opacity: 0.8;
        }

        .income-bar {
          background: linear-gradient(180deg, #10b981, #059669);
        }

        .expense-bar {
          background: linear-gradient(180deg, #ef4444, #dc2626);
        }

        .bar-label {
          font-size: 10px;
          font-weight: 700;
          color: white;
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }

        .bar-month {
          font-size: 12px;
          color: #64748b;
          font-weight: 600;
        }

        .chart-legend {
          display: flex;
          justify-content: center;
          gap: 24px;
          margin-top: 20px;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .legend-color {
          width: 20px;
          height: 12px;
          border-radius: 3px;
        }

        .legend-color.income {
          background: #10b981;
        }

        .legend-color.expense {
          background: #ef4444;
        }

        .category-bars {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .category-bar-item {
          display: grid;
          grid-template-columns: 2fr 3fr auto;
          gap: 16px;
          align-items: center;
        }

        .category-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .category-name {
          font-weight: 600;
          color: #475569;
        }

        .category-amount {
          font-weight: 700;
          color: #1a1a2e;
        }

        .progress-bar {
          height: 24px;
          background: rgba(0, 0, 0, 0.06);
          border-radius: 12px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #ef4444, #dc2626);
          border-radius: 12px;
          transition: width 0.3s ease;
        }

        .category-percentage {
          font-weight: 700;
          color: #64748b;
          min-width: 50px;
          text-align: right;
        }

        .property-performance {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }

        .property-perf-card {
          background: rgba(0, 0, 0, 0.02);
          padding: 20px;
          border-radius: 12px;
          border: 1px solid rgba(0, 0, 0, 0.06);
        }

        .property-perf-card h4 {
          font-size: 16px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 16px;
        }

        .perf-metrics {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .perf-metric {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .perf-label {
          font-size: 14px;
          color: #64748b;
        }

        .perf-value {
          font-weight: 700;
          font-size: 16px;
        }

        .perf-value.income { color: #10b981; }
        .perf-value.expense { color: #ef4444; }
        .perf-value.net { color: #6366f1; }
        .perf-value.roi { color: #f59e0b; }

        .tax-report {
          background: white;
          padding: 28px;
          border-radius: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .tax-summary {
          background: rgba(99, 102, 241, 0.05);
          padding: 24px;
          border-radius: 12px;
          border: 1px solid rgba(99, 102, 241, 0.2);
        }

        .tax-info {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
          color: #6366f1;
        }

        .tax-info p {
          line-height: 1.6;
          color: #475569;
        }

        .tax-details {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .tax-item {
          display: flex;
          justify-content: space-between;
          padding: 12px;
          background: white;
          border-radius: 8px;
        }

        .tax-item.highlight {
          background: rgba(99, 102, 241, 0.1);
          border: 1px solid rgba(99, 102, 241, 0.3);
        }

        .tax-item strong {
          color: #1a1a2e;
          font-size: 18px;
        }

        @media (max-width: 768px) {
          .bar-chart {
            overflow-x: auto;
          }

          .property-performance {
            grid-template-columns: 1fr;
          }

          .category-bar-item {
            grid-template-columns: 1fr;
            gap: 8px;
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// DOCUMENTS VIEW (FULLY FUNCTIONAL)
// ============================================

function DocumentsView({ documents, setDocuments, properties, tenants, t, language }) {
  const [showModal, setShowModal] = useState(false);
  const [editingDocument, setEditingDocument] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterProperty, setFilterProperty] = useState('all');

  const handleAdd = () => {
    setEditingDocument(null);
    setShowModal(true);
  };

  const handleEdit = (document) => {
    setEditingDocument(document);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm(t.confirmDelete || 'Tem a certeza que deseja eliminar este documento?')) {
      setDocuments(documents.filter(d => d.id !== id));
    }
  };

  const handleSave = (document) => {
    if (editingDocument) {
      setDocuments(documents.map(d => d.id === editingDocument.id ? document : d));
    } else {
      setDocuments([...documents, { ...document, id: `doc_${Date.now()}` }]);
    }
    setShowModal(false);
  };

  // Filter documents
  const filteredDocuments = documents.filter(doc => {
    const searchMatch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       doc.tags.toLowerCase().includes(searchTerm.toLowerCase());
    const typeMatch = filterType === 'all' || doc.type === filterType;
    const propertyMatch = filterProperty === 'all' || doc.propertyId === filterProperty;
    return searchMatch && typeMatch && propertyMatch;
  });

  // Calculate stats
  const totalDocuments = documents.length;
  const recentUploads = documents.filter(doc => {
    const uploadDate = new Date(doc.uploadDate);
    const daysSinceUpload = (new Date() - uploadDate) / (1000 * 60 * 60 * 24);
    return daysSinceUpload <= 30;
  }).length;

  const expiringDocuments = documents.filter(doc => {
    if (!doc.expirationDate) return false;
    const expiryDate = new Date(doc.expirationDate);
    const daysUntilExpiry = (expiryDate - new Date()) / (1000 * 60 * 60 * 24);
    return daysUntilExpiry > 0 && daysUntilExpiry <= 60;
  }).length;

  // Group by type
  const documentsByType = {};
  documents.forEach(doc => {
    if (!documentsByType[doc.type]) {
      documentsByType[doc.type] = 0;
    }
    documentsByType[doc.type]++;
  });

  return (
    <div className="view">
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.documents}</h1>
          <p className="page-subtitle">{t.manageDocuments}</p>
        </div>
        <button className="primary-button" onClick={handleAdd}>
          <Upload size={20} />
          {t.addDocument}
        </button>
      </div>

      {/* Summary Cards */}
      <div className="documents-summary">
        <div className="summary-card">
          <div className="summary-icon">
            <FileText size={24} />
          </div>
          <div>
            <div className="summary-label">{t.totalDocuments}</div>
            <div className="summary-value">{totalDocuments}</div>
          </div>
        </div>
        <div className="summary-card recent">
          <div className="summary-icon">
            <Upload size={24} />
          </div>
          <div>
            <div className="summary-label">{t.recentUploads}</div>
            <div className="summary-value">{recentUploads}</div>
          </div>
        </div>
        <div className="summary-card expiring">
          <div className="summary-icon">
            <AlertCircle size={24} />
          </div>
          <div>
            <div className="summary-label">{t.expiringDocuments}</div>
            <div className="summary-value">{expiringDocuments}</div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="search-filters">
        <div className="search-bar-docs">
          <Search size={20} />
          <input
            type="text"
            placeholder={t.search}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="all">{language === 'pt' ? 'Todos os tipos' : 'All types'}</option>
          <option value="Contrato de Arrendamento">{t.rentalContract}</option>
          <option value="Certificado Energético">{t.energyCertDoc}</option>
          <option value="Apólice de Seguro">{t.insurancePolicy}</option>
          <option value="Escritura">{t.propertyDeed}</option>
          <option value="Recibo IMI">{t.imiReceipt}</option>
          <option value="Despesas Condomínio">{t.condoFees}</option>
          <option value="Relatório de Inspeção">{t.inspectionReport}</option>
          <option value="Documento Fiscal">{t.taxDocument}</option>
          <option value="Recibo">{t.receipt}</option>
          <option value="Fatura">{t.invoice}</option>
          <option value="Fotografia">{t.photo}</option>
          <option value="Planta">{t.floorPlan}</option>
        </select>
        <select value={filterProperty} onChange={(e) => setFilterProperty(e.target.value)}>
          <option value="all">{language === 'pt' ? 'Todos os imóveis' : 'All properties'}</option>
          {properties.map(prop => (
            <option key={prop.id} value={prop.id}>{prop.name}</option>
          ))}
        </select>
      </div>

      {/* Documents Grid */}
      <div className="documents-grid">
        {filteredDocuments.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate)).map(doc => (
          <DocumentCard
            key={doc.id}
            document={doc}
            properties={properties}
            tenants={tenants}
            onEdit={handleEdit}
            onDelete={handleDelete}
            t={t}
            language={language}
          />
        ))}
      </div>

      {filteredDocuments.length === 0 && (
        <div className="empty-state">
          <FileText size={48} />
          <p>{language === 'pt' ? 'Nenhum documento encontrado' : 'No documents found'}</p>
        </div>
      )}

      {showModal && (
        <DocumentModal
          document={editingDocument}
          properties={properties}
          tenants={tenants}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
          t={t}
          language={language}
        />
      )}

      <style jsx>{`
        .view {
          animation: fadeIn 0.3s ease;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
        }

        .page-title {
          font-size: 36px;
          font-weight: 800;
          color: white;
          margin-bottom: 8px;
        }

        .page-subtitle {
          color: rgba(255, 255, 255, 0.7);
          font-size: 16px;
        }

        .primary-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 14px 24px;
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .documents-summary {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin-bottom: 24px;
        }

        .summary-card {
          background: white;
          padding: 24px;
          border-radius: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          display: flex;
          align-items: center;
          gap: 16px;
          border-left: 4px solid #6366f1;
        }

        .summary-card.recent {
          border-left-color: #10b981;
        }

        .summary-card.expiring {
          border-left-color: #f59e0b;
        }

        .summary-icon {
          width: 56px;
          height: 56px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          background: rgba(99, 102, 241, 0.1);
          color: #6366f1;
        }

        .summary-card.recent .summary-icon {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
        }

        .summary-card.expiring .summary-icon {
          background: rgba(245, 158, 11, 0.1);
          color: #f59e0b;
        }

        .summary-label {
          color: #64748b;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 4px;
        }

        .summary-value {
          color: #1a1a2e;
          font-size: 28px;
          font-weight: 700;
        }

        .search-filters {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }

        .search-bar-docs {
          flex: 1;
          min-width: 250px;
          display: flex;
          align-items: center;
          gap: 12px;
          background: white;
          padding: 12px 20px;
          border-radius: 12px;
        }

        .search-bar-docs input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 15px;
          font-family: inherit;
        }

        .search-filters select {
          padding: 10px 16px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.95);
          border-radius: 10px;
          font-size: 14px;
          font-family: inherit;
          cursor: pointer;
        }

        .documents-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 20px;
        }

        .empty-state {
          background: white;
          padding: 60px;
          border-radius: 16px;
          text-align: center;
          color: #64748b;
        }

        .empty-state svg {
          margin-bottom: 16px;
          opacity: 0.5;
        }

        @media (max-width: 768px) {
          .page-header {
            flex-direction: column;
            gap: 16px;
          }

          .documents-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// DOCUMENT CARD
// ============================================

function DocumentCard({ document, properties, tenants, onEdit, onDelete, t, language }) {
  const property = properties.find(p => p.id === document.propertyId);
  const tenant = tenants.find(t => t.id === document.tenantId);

  // Check if expiring soon
  const isExpiringSoon = document.expirationDate && (() => {
    const expiryDate = new Date(document.expirationDate);
    const daysUntilExpiry = (expiryDate - new Date()) / (1000 * 60 * 60 * 24);
    return daysUntilExpiry > 0 && daysUntilExpiry <= 60;
  })();

  const documentTypeIcons = {
    'Contrato de Arrendamento': FileText,
    'Rental Contract': FileText,
    'Certificado Energético': FileCheck,
    'Energy Certificate': FileCheck,
    'Apólice de Seguro': Scale,
    'Insurance Policy': Scale,
    'Escritura': FileText,
    'Property Deed': FileText,
    'Recibo IMI': Receipt,
    'IMI Receipt': Receipt,
    'Despesas Condomínio': Receipt,
    'Condo Fees': Receipt,
    'Relatório de Inspeção': FileText,
    'Inspection Report': FileText,
    'Documento Fiscal': FileText,
    'Tax Document': FileText,
    'Recibo': Receipt,
    'Receipt': Receipt,
    'Fatura': Receipt,
    'Invoice': Receipt
  };

  const DocIcon = documentTypeIcons[document.type] || FileText;

  return (
    <div className="document-card">
      <div className="doc-header">
        <div className="doc-icon">
          <DocIcon size={32} />
        </div>
        {isExpiringSoon && (
          <div className="expiry-warning">
            <AlertCircle size={14} />
            {language === 'pt' ? 'Expira em breve' : 'Expiring soon'}
          </div>
        )}
      </div>

      <div className="doc-content">
        <div className="doc-type">{document.type}</div>
        <h3 className="doc-name">{document.name}</h3>
        
        <div className="doc-details">
          <div className="doc-detail">
            <Building2 size={14} />
            <span>{property?.name || 'N/A'}</span>
          </div>
          {tenant && (
            <div className="doc-detail">
              <Users size={14} />
              <span>{tenant.name}</span>
            </div>
          )}
          <div className="doc-detail">
            <Calendar size={14} />
            <span>
              {language === 'pt' ? 'Carregado' : 'Uploaded'}: {new Date(document.uploadDate).toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-US')}
            </span>
          </div>
          {document.expirationDate && (
            <div className={`doc-detail ${isExpiringSoon ? 'expiring' : ''}`}>
              <Clock size={14} />
              <span>
                {language === 'pt' ? 'Expira' : 'Expires'}: {new Date(document.expirationDate).toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-US')}
              </span>
            </div>
          )}
        </div>

        <div className="doc-meta">
          <span className="file-size">{document.fileSize}</span>
          {document.tags && (
            <div className="doc-tags">
              {document.tags.split(',').slice(0, 2).map((tag, idx) => (
                <span key={idx} className="tag">{tag.trim()}</span>
              ))}
            </div>
          )}
        </div>

        {document.notes && (
          <div className="doc-notes">
            {document.notes}
          </div>
        )}
      </div>

      <div className="doc-actions">
        <button className="action-btn view">
          <Eye size={18} />
          {t.viewDocument}
        </button>
        <button className="action-btn download">
          <Download size={18} />
        </button>
        <button className="action-btn edit" onClick={() => onEdit(document)}>
          <Edit size={18} />
        </button>
        <button className="action-btn delete" onClick={() => onDelete(document.id)}>
          <Trash2 size={18} />
        </button>
      </div>

      <style jsx>{`
        .document-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .document-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        }

        .doc-header {
          padding: 20px;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1));
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .doc-icon {
          width: 64px;
          height: 64px;
          border-radius: 12px;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6366f1;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .expiry-warning {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          background: rgba(245, 158, 11, 0.15);
          color: #d97706;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 700;
        }

        .doc-content {
          padding: 20px;
        }

        .doc-type {
          font-size: 12px;
          font-weight: 700;
          color: #6366f1;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
        }

        .doc-name {
          font-size: 18px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 16px;
          line-height: 1.4;
        }

        .doc-details {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 16px;
        }

        .doc-detail {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #64748b;
          font-size: 13px;
        }

        .doc-detail.expiring {
          color: #d97706;
          font-weight: 600;
        }

        .doc-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px;
          background: rgba(0, 0, 0, 0.02);
          border-radius: 8px;
          margin-bottom: 12px;
        }

        .file-size {
          font-size: 13px;
          color: #64748b;
          font-weight: 600;
        }

        .doc-tags {
          display: flex;
          gap: 6px;
        }

        .tag {
          padding: 4px 8px;
          background: rgba(99, 102, 241, 0.1);
          color: #6366f1;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 600;
        }

        .doc-notes {
          padding: 12px;
          background: rgba(99, 102, 241, 0.05);
          border-radius: 8px;
          font-size: 13px;
          color: #475569;
          line-height: 1.5;
        }

        .doc-actions {
          padding: 16px;
          background: rgba(0, 0, 0, 0.02);
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 8px;
          border-top: 1px solid rgba(0, 0, 0, 0.06);
        }

        .action-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 10px;
          border: 1px solid rgba(0, 0, 0, 0.1);
          background: white;
          border-radius: 8px;
          font-weight: 600;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: inherit;
        }

        .action-btn.view {
          color: #6366f1;
        }

        .action-btn.view:hover {
          background: rgba(99, 102, 241, 0.05);
          border-color: #6366f1;
        }

        .action-btn.download {
          color: #10b981;
        }

        .action-btn.download:hover {
          background: rgba(16, 185, 129, 0.05);
          border-color: #10b981;
        }

        .action-btn.edit {
          color: #2b6cb0;
        }

        .action-btn.edit:hover {
          background: rgba(43, 108, 176, 0.05);
          border-color: #2b6cb0;
        }

        .action-btn.delete {
          color: #ef4444;
        }

        .action-btn.delete:hover {
          background: rgba(239, 68, 68, 0.05);
          border-color: #ef4444;
        }
      `}</style>
    </div>
  );
}

// ============================================
// DOCUMENT MODAL (ADD/EDIT)
// ============================================

function DocumentModal({ document, properties, tenants, onSave, onClose, t, language }) {
  const [formData, setFormData] = useState(document || {
    propertyId: '',
    tenantId: '',
    type: 'Contrato de Arrendamento',
    name: '',
    uploadDate: new Date().toISOString().split('T')[0],
    expirationDate: '',
    fileUrl: '#',
    fileSize: '0 KB',
    tags: '',
    notes: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.propertyId || !formData.name || !formData.type) {
      alert(t.fillRequired || 'Por favor preencha todos os campos obrigatórios');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{document ? t.editDocument : t.addDocument}</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>{t.property} *</label>
              <select name="propertyId" value={formData.propertyId} onChange={handleChange} required>
                <option value="">{t.property}</option>
                {properties.map(prop => (
                  <option key={prop.id} value={prop.id}>
                    {prop.name} - {prop.city}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>{t.tenants}</label>
              <select name="tenantId" value={formData.tenantId} onChange={handleChange}>
                <option value="">{language === 'pt' ? 'Nenhum' : 'None'}</option>
                {tenants.map(tenant => (
                  <option key={tenant.id} value={tenant.id}>
                    {tenant.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group full-width">
              <label>{t.documentType} *</label>
              <select name="type" value={formData.type} onChange={handleChange} required>
                <option value="Contrato de Arrendamento">{t.rentalContract}</option>
                <option value="Certificado Energético">{t.energyCertDoc}</option>
                <option value="Apólice de Seguro">{t.insurancePolicy}</option>
                <option value="Escritura">{t.propertyDeed}</option>
                <option value="Recibo IMI">{t.imiReceipt}</option>
                <option value="Despesas Condomínio">{t.condoFees}</option>
                <option value="Relatório de Inspeção">{t.inspectionReport}</option>
                <option value="Documento Fiscal">{t.taxDocument}</option>
                <option value="Recibo">{t.receipt}</option>
                <option value="Fatura">{t.invoice}</option>
                <option value="Fotografia">{t.photo}</option>
                <option value="Planta">{t.floorPlan}</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label>{t.documentName} *</label>
              <input name="name" value={formData.name} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>{t.uploadDate}</label>
              <input name="uploadDate" type="date" value={formData.uploadDate} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>{t.expirationDate}</label>
              <input name="expirationDate" type="date" value={formData.expirationDate} onChange={handleChange} />
            </div>

            <div className="form-group full-width">
              <label>{t.tags}</label>
              <input 
                name="tags" 
                value={formData.tags} 
                onChange={handleChange}
                placeholder={language === 'pt' ? 'contrato, 2024, residencial' : 'contract, 2024, residential'}
              />
            </div>

            <div className="form-group full-width">
              <label>{t.notes}</label>
              <textarea name="notes" value={formData.notes} onChange={handleChange} rows="3" />
            </div>

            <div className="upload-note full-width">
              <Upload size={16} />
              {language === 'pt' 
                ? 'Nota: O carregamento real de ficheiros será implementado na versão com backend.'
                : 'Note: Actual file upload will be implemented in the backend version.'}
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="secondary-button" onClick={onClose}>
              {t.cancel}
            </button>
            <button type="submit" className="primary-button">
              <Save size={20} />
              {t.save}
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          animation: fadeIn 0.2s ease;
        }

        .modal {
          background: white;
          border-radius: 24px;
          max-width: 700px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: slideUp 0.3s ease;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .modal-header {
          padding: 32px 32px 24px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-header h2 {
          font-size: 24px;
          font-weight: 700;
          color: #1a1a2e;
        }

        .close-btn {
          width: 40px;
          height: 40px;
          border: none;
          background: rgba(0, 0, 0, 0.05);
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748b;
        }

        .modal-body {
          padding: 24px 32px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 24px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group.full-width {
          grid-column: span 2;
        }

        .form-group label {
          font-size: 14px;
          font-weight: 600;
          color: #475569;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          padding: 12px 16px;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 10px;
          font-size: 15px;
          font-family: inherit;
          outline: none;
        }

        .form-group textarea {
          resize: vertical;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: #2b6cb0;
          box-shadow: 0 0 0 3px rgba(43, 108, 176, 0.1);
        }

        .upload-note {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 16px;
          background: rgba(99, 102, 241, 0.05);
          border-radius: 10px;
          color: #6366f1;
          font-size: 13px;
        }

        .modal-footer {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          padding-top: 24px;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
        }

        .primary-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .secondary-button {
          padding: 12px 24px;
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          .form-group.full-width {
            grid-column: span 1;
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// MAINTENANCE VIEW (FULLY FUNCTIONAL)
// ============================================

function MaintenanceView({ maintenance, setMaintenance, properties, t, language }) {
  const [showModal, setShowModal] = useState(false);
  const [editingMaintenance, setEditingMaintenance] = useState(null);
  const [filterStatus, setFilterStatus] = useState('active');
  const [filterPriority, setFilterPriority] = useState('all');

  const handleAdd = () => {
    setEditingMaintenance(null);
    setShowModal(true);
  };

  const handleEdit = (maintenanceItem) => {
    setEditingMaintenance(maintenanceItem);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm(t.confirmDelete || 'Tem a certeza que deseja eliminar esta solicitação?')) {
      setMaintenance(maintenance.filter(m => m.id !== id));
    }
  };

  const handleSave = (maintenanceItem) => {
    if (editingMaintenance) {
      setMaintenance(maintenance.map(m => m.id === editingMaintenance.id ? maintenanceItem : m));
    } else {
      setMaintenance([...maintenance, { ...maintenanceItem, id: `maint_${Date.now()}` }]);
    }
    setShowModal(false);
  };

  // Filter maintenance
  const filteredMaintenance = maintenance.filter(item => {
    const statusMatch = filterStatus === 'all' || 
      (filterStatus === 'active' && (item.status === 'Pendente' || item.status === 'Agendado' || item.status === 'Em Progresso' ||
                                      item.status === 'Pending' || item.status === 'Scheduled' || item.status === 'In Progress')) ||
      (filterStatus === 'completed' && (item.status === 'Concluído' || item.status === 'Completed')) ||
      (filterStatus === 'cancelled' && (item.status === 'Cancelado' || item.status === 'Cancelled'));
    
    const priorityMatch = filterPriority === 'all' || item.priority === filterPriority;
    return statusMatch && priorityMatch;
  });

  // Calculate stats
  const activeCount = maintenance.filter(m => 
    m.status === 'Pendente' || m.status === 'Agendado' || m.status === 'Em Progresso' ||
    m.status === 'Pending' || m.status === 'Scheduled' || m.status === 'In Progress'
  ).length;
  
  const completedCount = maintenance.filter(m => m.status === 'Concluído' || m.status === 'Completed').length;
  
  const urgentCount = maintenance.filter(m => 
    m.priority === 'Urgente' && 
    (m.status === 'Pendente' || m.status === 'Agendado' || m.status === 'Em Progresso' ||
     m.status === 'Pending' || m.status === 'Scheduled' || m.status === 'In Progress')
  ).length;
  
  const totalCost = maintenance
    .filter(m => m.status === 'Concluído' || m.status === 'Completed')
    .reduce((sum, m) => sum + (parseFloat(m.cost) || 0), 0);

  return (
    <div className="view">
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.maintenance}</h1>
          <p className="page-subtitle">{t.manageMaintenance}</p>
        </div>
        <button className="primary-button" onClick={handleAdd}>
          <Plus size={20} />
          {t.addMaintenance}
        </button>
      </div>

      {/* Summary Cards */}
      <div className="maintenance-summary">
        <div className="summary-card active">
          <div className="summary-icon">
            <Wrench size={24} />
          </div>
          <div>
            <div className="summary-label">{t.activeRequests}</div>
            <div className="summary-value">{activeCount}</div>
          </div>
        </div>
        <div className="summary-card urgent">
          <div className="summary-icon">
            <AlertCircle size={24} />
          </div>
          <div>
            <div className="summary-label">{t.urgent}</div>
            <div className="summary-value">{urgentCount}</div>
          </div>
        </div>
        <div className="summary-card completed">
          <div className="summary-icon">
            <CheckCircle size={24} />
          </div>
          <div>
            <div className="summary-label">{t.completedRequests}</div>
            <div className="summary-value">{completedCount}</div>
          </div>
        </div>
        <div className="summary-card cost">
          <div className="summary-icon">
            <Euro size={24} />
          </div>
          <div>
            <div className="summary-label">{t.totalMaintenanceCost}</div>
            <div className="summary-value">€{totalCost.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="all">{language === 'pt' ? 'Todos os estados' : 'All statuses'}</option>
          <option value="active">{language === 'pt' ? 'Ativos' : 'Active'}</option>
          <option value="completed">{language === 'pt' ? 'Concluídos' : 'Completed'}</option>
          <option value="cancelled">{language === 'pt' ? 'Cancelados' : 'Cancelled'}</option>
        </select>
        <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
          <option value="all">{language === 'pt' ? 'Todas as prioridades' : 'All priorities'}</option>
          <option value="Urgente">{t.urgent}</option>
          <option value="Alta">{t.high}</option>
          <option value="Média">{t.medium}</option>
          <option value="Baixa">{t.low}</option>
        </select>
      </div>

      {/* Maintenance Cards Grid */}
      <div className="maintenance-grid">
        {filteredMaintenance.sort((a, b) => {
          // Sort by priority first (Urgente > Alta > Média > Baixa)
          const priorityOrder = { 'Urgente': 0, 'Urgent': 0, 'Alta': 1, 'High': 1, 'Média': 2, 'Medium': 2, 'Baixa': 3, 'Low': 3 };
          const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];
          if (priorityDiff !== 0) return priorityDiff;
          // Then by date (newest first)
          return new Date(b.requestDate) - new Date(a.requestDate);
        }).map(item => (
          <MaintenanceCard
            key={item.id}
            maintenanceItem={item}
            properties={properties}
            onEdit={handleEdit}
            onDelete={handleDelete}
            t={t}
            language={language}
          />
        ))}
      </div>

      {filteredMaintenance.length === 0 && (
        <div className="empty-state">
          <Wrench size={48} />
          <p>{language === 'pt' ? 'Nenhuma solicitação encontrada' : 'No requests found'}</p>
        </div>
      )}

      {showModal && (
        <MaintenanceModal
          maintenanceItem={editingMaintenance}
          properties={properties}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
          t={t}
          language={language}
        />
      )}

      <style jsx>{`
        .view {
          animation: fadeIn 0.3s ease;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
        }

        .page-title {
          font-size: 36px;
          font-weight: 800;
          color: white;
          margin-bottom: 8px;
        }

        .page-subtitle {
          color: rgba(255, 255, 255, 0.7);
          font-size: 16px;
        }

        .primary-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 14px 24px;
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .maintenance-summary {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 24px;
        }

        .summary-card {
          background: white;
          padding: 24px;
          border-radius: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .summary-card.active {
          border-left: 4px solid #3b82f6;
        }

        .summary-card.urgent {
          border-left: 4px solid #ef4444;
        }

        .summary-card.completed {
          border-left: 4px solid #10b981;
        }

        .summary-card.cost {
          border-left: 4px solid #8b5cf6;
        }

        .summary-icon {
          width: 56px;
          height: 56px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .summary-card.active .summary-icon {
          background: rgba(59, 130, 246, 0.1);
          color: #3b82f6;
        }

        .summary-card.urgent .summary-icon {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
        }

        .summary-card.completed .summary-icon {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
        }

        .summary-card.cost .summary-icon {
          background: rgba(139, 92, 246, 0.1);
          color: #8b5cf6;
        }

        .summary-label {
          color: #64748b;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 4px;
        }

        .summary-value {
          color: #1a1a2e;
          font-size: 28px;
          font-weight: 700;
        }

        .filters-bar {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
        }

        .filters-bar select {
          padding: 10px 16px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.95);
          border-radius: 10px;
          font-size: 14px;
          font-family: inherit;
          cursor: pointer;
        }

        .maintenance-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
          gap: 20px;
        }

        .empty-state {
          background: white;
          padding: 60px;
          border-radius: 16px;
          text-align: center;
          color: #64748b;
        }

        .empty-state svg {
          margin-bottom: 16px;
          opacity: 0.5;
        }

        @media (max-width: 768px) {
          .page-header {
            flex-direction: column;
            gap: 16px;
          }

          .maintenance-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// MAINTENANCE CARD
// ============================================

function MaintenanceCard({ maintenanceItem, properties, onEdit, onDelete, t, language }) {
  const property = properties.find(p => p.id === maintenanceItem.propertyId);
  
  const priorityColors = {
    'Urgente': { bg: 'rgba(239, 68, 68, 0.15)', color: '#dc2626', icon: AlertCircle },
    'Urgent': { bg: 'rgba(239, 68, 68, 0.15)', color: '#dc2626', icon: AlertCircle },
    'Alta': { bg: 'rgba(245, 158, 11, 0.15)', color: '#d97706', icon: AlertCircle },
    'High': { bg: 'rgba(245, 158, 11, 0.15)', color: '#d97706', icon: AlertCircle },
    'Média': { bg: 'rgba(59, 130, 246, 0.15)', color: '#2563eb', icon: Clock },
    'Medium': { bg: 'rgba(59, 130, 246, 0.15)', color: '#2563eb', icon: Clock },
    'Baixa': { bg: 'rgba(100, 116, 139, 0.15)', color: '#475569', icon: Clock },
    'Low': { bg: 'rgba(100, 116, 139, 0.15)', color: '#475569', icon: Clock }
  };

  const statusColors = {
    'Pendente': { bg: 'rgba(100, 116, 139, 0.15)', color: '#475569' },
    'Pending': { bg: 'rgba(100, 116, 139, 0.15)', color: '#475569' },
    'Agendado': { bg: 'rgba(59, 130, 246, 0.15)', color: '#2563eb' },
    'Scheduled': { bg: 'rgba(59, 130, 246, 0.15)', color: '#2563eb' },
    'Em Progresso': { bg: 'rgba(245, 158, 11, 0.15)', color: '#d97706' },
    'In Progress': { bg: 'rgba(245, 158, 11, 0.15)', color: '#d97706' },
    'Concluído': { bg: 'rgba(16, 185, 129, 0.15)', color: '#059669' },
    'Completed': { bg: 'rgba(16, 185, 129, 0.15)', color: '#059669' },
    'Cancelado': { bg: 'rgba(239, 68, 68, 0.15)', color: '#dc2626' },
    'Cancelled': { bg: 'rgba(239, 68, 68, 0.15)', color: '#dc2626' }
  };

  const priorityStyle = priorityColors[maintenanceItem.priority] || priorityColors['Média'];
  const statusStyle = statusColors[maintenanceItem.status] || statusColors['Pendente'];
  const PriorityIcon = priorityStyle.icon;

  return (
    <div className="maintenance-card">
      <div className="card-header">
        <div className="priority-badge" style={{ background: priorityStyle.bg, color: priorityStyle.color }}>
          <PriorityIcon size={14} />
          {maintenanceItem.priority}
        </div>
        <div className="status-badge" style={{ background: statusStyle.bg, color: statusStyle.color }}>
          {maintenanceItem.status}
        </div>
      </div>

      <div className="card-content">
        <h3 className="card-title">{maintenanceItem.description}</h3>
        
        <div className="card-details">
          <div className="detail-row">
            <Building2 size={16} />
            <span>{property?.name || 'N/A'}</span>
          </div>
          <div className="detail-row">
            <Wrench size={16} />
            <span>{maintenanceItem.category}</span>
          </div>
          <div className="detail-row">
            <Calendar size={16} />
            <span>
              {language === 'pt' ? 'Solicitado' : 'Requested'}: {new Date(maintenanceItem.requestDate).toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-US')}
            </span>
          </div>
          {maintenanceItem.scheduledDate && (
            <div className="detail-row highlight">
              <Clock size={16} />
              <span>
                {language === 'pt' ? 'Agendado' : 'Scheduled'}: {new Date(maintenanceItem.scheduledDate).toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-US')}
              </span>
            </div>
          )}
        </div>

        {maintenanceItem.vendor && (
          <div className="vendor-info">
            <strong>{maintenanceItem.vendor}</strong>
            {maintenanceItem.vendorPhone && (
              <div className="vendor-contact">
                <Phone size={14} />
                {maintenanceItem.vendorPhone}
              </div>
            )}
          </div>
        )}

        {maintenanceItem.cost > 0 && (
          <div className="cost-info">
            <Euro size={16} />
            <strong>€{parseFloat(maintenanceItem.cost).toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</strong>
          </div>
        )}

        <div className="reported-by">
          {language === 'pt' ? 'Reportado por' : 'Reported by'}: {maintenanceItem.reportedBy}
        </div>

        {maintenanceItem.notes && (
          <div className="notes">
            <strong>{t.notes}:</strong> {maintenanceItem.notes}
          </div>
        )}
      </div>

      <div className="card-actions">
        <button className="action-btn edit" onClick={() => onEdit(maintenanceItem)}>
          <Edit size={18} />
          {t.edit}
        </button>
        <button className="action-btn delete" onClick={() => onDelete(maintenanceItem.id)}>
          <Trash2 size={18} />
          {t.delete}
        </button>
      </div>

      <style jsx>{`
        .maintenance-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .maintenance-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        }

        .card-header {
          padding: 16px;
          background: rgba(0, 0, 0, 0.02);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.06);
        }

        .priority-badge, .status-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .card-content {
          padding: 20px;
        }

        .card-title {
          font-size: 18px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 16px;
          line-height: 1.4;
        }

        .card-details {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 16px;
        }

        .detail-row {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #64748b;
          font-size: 14px;
        }

        .detail-row.highlight {
          color: #2563eb;
          font-weight: 600;
        }

        .vendor-info {
          padding: 12px;
          background: rgba(43, 108, 176, 0.05);
          border-radius: 8px;
          margin-bottom: 12px;
        }

        .vendor-info strong {
          color: #1a1a2e;
          display: block;
          margin-bottom: 4px;
        }

        .vendor-contact {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #64748b;
          font-size: 13px;
        }

        .cost-info {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px;
          background: rgba(139, 92, 246, 0.05);
          border-radius: 8px;
          margin-bottom: 12px;
        }

        .cost-info strong {
          color: #8b5cf6;
          font-size: 18px;
        }

        .reported-by {
          font-size: 13px;
          color: #94a3b8;
          margin-bottom: 8px;
        }

        .notes {
          padding: 12px;
          background: rgba(99, 102, 241, 0.05);
          border-radius: 8px;
          font-size: 14px;
          color: #475569;
          line-height: 1.5;
        }

        .notes strong {
          display: block;
          margin-bottom: 4px;
          color: #1a1a2e;
        }

        .card-actions {
          padding: 16px;
          background: rgba(0, 0, 0, 0.02);
          display: flex;
          gap: 12px;
          border-top: 1px solid rgba(0, 0, 0, 0.06);
        }

        .action-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 16px;
          border: 1px solid rgba(0, 0, 0, 0.1);
          background: white;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: inherit;
        }

        .action-btn.edit {
          color: #2b6cb0;
        }

        .action-btn.edit:hover {
          background: rgba(43, 108, 176, 0.05);
          border-color: #2b6cb0;
        }

        .action-btn.delete {
          color: #ef4444;
        }

        .action-btn.delete:hover {
          background: rgba(239, 68, 68, 0.05);
          border-color: #ef4444;
        }
      `}</style>
    </div>
  );
}

// ============================================
// MAINTENANCE MODAL (ADD/EDIT)
// ============================================

function MaintenanceModal({ maintenanceItem, properties, onSave, onClose, t, language }) {
  const [formData, setFormData] = useState(maintenanceItem || {
    propertyId: '',
    requestDate: new Date().toISOString().split('T')[0],
    category: 'Canalização',
    description: '',
    priority: 'Média',
    status: 'Pendente',
    scheduledDate: '',
    completedDate: '',
    vendor: '',
    vendorNIF: '',
    vendorPhone: '',
    cost: '',
    reportedBy: 'Proprietário',
    notes: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.propertyId || !formData.description) {
      alert(t.fillRequired || 'Por favor preencha todos os campos obrigatórios');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{maintenanceItem ? t.editMaintenance : t.addMaintenance}</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group full-width">
              <label>{t.property} *</label>
              <select name="propertyId" value={formData.propertyId} onChange={handleChange} required>
                <option value="">{t.property}</option>
                {properties.map(prop => (
                  <option key={prop.id} value={prop.id}>
                    {prop.name} - {prop.city}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group full-width">
              <label>{t.description} *</label>
              <textarea name="description" value={formData.description} onChange={handleChange} required rows="3" />
            </div>

            <div className="form-group">
              <label>{t.category}</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                <option value="Canalização">{t.plumbing}</option>
                <option value="Eletricidade">{t.electricity}</option>
                <option value="AVAC">{t.hvac}</option>
                <option value="Pintura">{t.painting}</option>
                <option value="Fechaduras">{t.locks}</option>
                <option value="Eletrodomésticos">{t.appliances}</option>
                <option value="Janelas">{t.windows}</option>
                <option value="Geral">{t.general}</option>
              </select>
            </div>

            <div className="form-group">
              <label>{t.priority}</label>
              <select name="priority" value={formData.priority} onChange={handleChange}>
                <option value="Urgente">{t.urgent}</option>
                <option value="Alta">{t.high}</option>
                <option value="Média">{t.medium}</option>
                <option value="Baixa">{t.low}</option>
              </select>
            </div>

            <div className="form-group">
              <label>{t.status}</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="Pendente">{t.pending}</option>
                <option value="Agendado">{t.scheduled}</option>
                <option value="Em Progresso">{t.inProgress}</option>
                <option value="Concluído">{t.completed}</option>
                <option value="Cancelado">{t.cancelled}</option>
              </select>
            </div>

            <div className="form-group">
              <label>{t.requestDate}</label>
              <input name="requestDate" type="date" value={formData.requestDate} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>{t.scheduledDate}</label>
              <input name="scheduledDate" type="date" value={formData.scheduledDate} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>{t.completedDate}</label>
              <input name="completedDate" type="date" value={formData.completedDate} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>{t.vendor}</label>
              <input name="vendor" value={formData.vendor} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>{t.vendorNIF}</label>
              <input name="vendorNIF" value={formData.vendorNIF} onChange={handleChange} placeholder="123456789" />
            </div>

            <div className="form-group">
              <label>{t.vendorPhone}</label>
              <input name="vendorPhone" value={formData.vendorPhone} onChange={handleChange} placeholder="+351 912 345 678" />
            </div>

            <div className="form-group">
              <label>{t.cost} (€)</label>
              <input name="cost" type="number" step="0.01" value={formData.cost} onChange={handleChange} />
            </div>

            <div className="form-group full-width">
              <label>{t.reportedBy}</label>
              <input name="reportedBy" value={formData.reportedBy} onChange={handleChange} />
            </div>

            <div className="form-group full-width">
              <label>{t.notes}</label>
              <textarea name="notes" value={formData.notes} onChange={handleChange} rows="3" />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="secondary-button" onClick={onClose}>
              {t.cancel}
            </button>
            <button type="submit" className="primary-button">
              <Save size={20} />
              {t.save}
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          animation: fadeIn 0.2s ease;
        }

        .modal {
          background: white;
          border-radius: 24px;
          max-width: 800px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: slideUp 0.3s ease;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .modal-header {
          padding: 32px 32px 24px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-header h2 {
          font-size: 24px;
          font-weight: 700;
          color: #1a1a2e;
        }

        .close-btn {
          width: 40px;
          height: 40px;
          border: none;
          background: rgba(0, 0, 0, 0.05);
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748b;
        }

        .modal-body {
          padding: 24px 32px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 24px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group.full-width {
          grid-column: span 2;
        }

        .form-group label {
          font-size: 14px;
          font-weight: 600;
          color: #475569;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          padding: 12px 16px;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 10px;
          font-size: 15px;
          font-family: inherit;
          outline: none;
        }

        .form-group textarea {
          resize: vertical;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: #2b6cb0;
          box-shadow: 0 0 0 3px rgba(43, 108, 176, 0.1);
        }

        .modal-footer {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          padding-top: 24px;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
        }

        .primary-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .secondary-button {
          padding: 12px 24px;
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          .form-group.full-width {
            grid-column: span 1;
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// EXPENSES VIEW (FULLY FUNCTIONAL)
// ============================================

function ExpensesView({ expenses, setExpenses, properties, t, language }) {
  const [showModal, setShowModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [filterMonth, setFilterMonth] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');

  const handleAdd = () => {
    setEditingExpense(null);
    setShowModal(true);
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm(t.confirmDelete || 'Tem a certeza que deseja eliminar esta despesa?')) {
      setExpenses(expenses.filter(e => e.id !== id));
    }
  };

  const handleSave = (expense) => {
    if (editingExpense) {
      setExpenses(expenses.map(e => e.id === editingExpense.id ? expense : e));
    } else {
      setExpenses([...expenses, { ...expense, id: `exp_${Date.now()}` }]);
    }
    setShowModal(false);
  };

  // Filter expenses
  const filteredExpenses = expenses.filter(item => {
    const itemDate = new Date(item.date);
    const monthMatch = filterMonth === 'all' || 
      (itemDate.getMonth() === new Date().getMonth() && filterMonth === 'current') ||
      (itemDate.getFullYear() === new Date().getFullYear() && filterMonth === 'year');
    const categoryMatch = filterCategory === 'all' || item.category === filterCategory;
    return monthMatch && categoryMatch;
  });

  // Calculate totals
  const totalAmount = filteredExpenses.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);
  const totalVAT = filteredExpenses.reduce((sum, item) => sum + parseFloat(item.vatAmount || 0), 0);
  const thisMonthAmount = expenses
    .filter(item => {
      const d = new Date(item.date);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);
  const thisYearAmount = expenses
    .filter(item => new Date(item.date).getFullYear() === new Date().getFullYear())
    .reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);

  // Group by category
  const expensesByCategory = {};
  filteredExpenses.forEach(exp => {
    if (!expensesByCategory[exp.category]) {
      expensesByCategory[exp.category] = 0;
    }
    expensesByCategory[exp.category] += parseFloat(exp.amount);
  });

  return (
    <div className="view">
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.expenses}</h1>
          <p className="page-subtitle">{t.manageExpenses}</p>
        </div>
        <button className="primary-button" onClick={handleAdd}>
          <Plus size={20} />
          {t.addExpense}
        </button>
      </div>

      {/* Summary Cards */}
      <div className="expense-summary">
        <div className="summary-card expense">
          <div className="summary-label">{t.totalExpenses}</div>
          <div className="summary-value expense">€{totalAmount.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</div>
        </div>
        <div className="summary-card">
          <div className="summary-label">{t.thisMonth}</div>
          <div className="summary-value expense">€{thisMonthAmount.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</div>
        </div>
        <div className="summary-card">
          <div className="summary-label">{t.thisYear}</div>
          <div className="summary-value expense">€{thisYearAmount.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</div>
        </div>
        <div className="summary-card vat">
          <div className="summary-label">{t.vatAmount} ({language === 'pt' ? 'Total' : 'Total'})</div>
          <div className="summary-value">€{totalVAT.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</div>
        </div>
      </div>

      {/* Category Breakdown */}
      {Object.keys(expensesByCategory).length > 0 && (
        <div className="category-breakdown">
          <h3>{language === 'pt' ? 'Por Categoria' : 'By Category'}</h3>
          <div className="category-grid">
            {Object.entries(expensesByCategory).map(([category, amount]) => (
              <div key={category} className="category-item">
                <div className="category-name">{category}</div>
                <div className="category-amount">€{amount.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</div>
                <div className="category-bar">
                  <div 
                    className="category-bar-fill" 
                    style={{ width: `${(amount / totalAmount) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="filters-bar">
        <select value={filterMonth} onChange={(e) => setFilterMonth(e.target.value)}>
          <option value="all">{language === 'pt' ? 'Todos os períodos' : 'All periods'}</option>
          <option value="current">{language === 'pt' ? 'Mês atual' : 'Current month'}</option>
          <option value="year">{language === 'pt' ? 'Este ano' : 'This year'}</option>
        </select>
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="all">{language === 'pt' ? 'Todas as categorias' : 'All categories'}</option>
          <option value="IMI">{t.imi}</option>
          <option value="Condomínio">{t.condominium}</option>
          <option value="Seguro">{t.insurance}</option>
          <option value="Certificado Energético">{t.energyCert}</option>
          <option value="Manutenção">{t.maintenance}</option>
          <option value="Reparações">{t.repairs}</option>
          <option value="Utilidades">{t.utilities}</option>
          <option value="Gestão de Imóveis">{t.propertyManagement}</option>
          <option value="Serviços Jurídicos">{t.legal}</option>
          <option value="Contabilidade">{t.accounting}</option>
          <option value="Crédito Habitação">{t.mortgage}</option>
          <option value="Outro">{t.other}</option>
        </select>
      </div>

      {/* Expenses Table */}
      <div className="expense-table-container">
        <table className="expense-table">
          <thead>
            <tr>
              <th>{t.date}</th>
              <th>{t.property}</th>
              <th>{t.category}</th>
              <th>{t.vendor}</th>
              <th>{t.vendorNIF}</th>
              <th>{t.description}</th>
              <th>{t.amount}</th>
              <th>IVA</th>
              <th>{t.actions}</th>
            </tr>
          </thead>
          <tbody>
            {filteredExpenses.sort((a, b) => new Date(b.date) - new Date(a.date)).map(item => {
              const property = properties.find(p => p.id === item.propertyId);
              return (
                <tr key={item.id}>
                  <td>{new Date(item.date).toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-US')}</td>
                  <td>
                    <div className="table-property">
                      <Building2 size={14} />
                      {property?.name || 'N/A'}
                    </div>
                  </td>
                  <td>
                    <span className="category-badge">{item.category}</span>
                  </td>
                  <td>{item.vendor}</td>
                  <td className="nif-cell">{item.vendorNIF}</td>
                  <td>{item.description}</td>
                  <td className="amount-cell expense">€{parseFloat(item.amount).toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</td>
                  <td>
                    {item.hasVAT ? (
                      <span className="vat-badge">€{parseFloat(item.vatAmount).toFixed(2)}</span>
                    ) : (
                      <span className="no-vat">-</span>
                    )}
                  </td>
                  <td>
                    <div className="table-actions">
                      <button className="icon-btn-sm" onClick={() => handleEdit(item)}>
                        <Edit size={16} />
                      </button>
                      <button className="icon-btn-sm danger" onClick={() => handleDelete(item.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showModal && (
        <ExpenseModal
          expense={editingExpense}
          properties={properties}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
          t={t}
          language={language}
        />
      )}

      <style jsx>{`
        .view {
          animation: fadeIn 0.3s ease;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
        }

        .page-title {
          font-size: 36px;
          font-weight: 800;
          color: white;
          margin-bottom: 8px;
        }

        .page-subtitle {
          color: rgba(255, 255, 255, 0.7);
          font-size: 16px;
        }

        .primary-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 14px 24px;
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .expense-summary {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-bottom: 24px;
        }

        .summary-card {
          background: white;
          padding: 24px;
          border-radius: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .summary-card.expense {
          border-left: 4px solid #ef4444;
        }

        .summary-card.vat {
          border-left: 4px solid #f59e0b;
        }

        .summary-label {
          color: #64748b;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 8px;
        }

        .summary-value {
          color: #1a1a2e;
          font-size: 28px;
          font-weight: 700;
        }

        .summary-value.expense {
          color: #ef4444;
        }

        .category-breakdown {
          background: white;
          padding: 24px;
          border-radius: 16px;
          margin-bottom: 24px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .category-breakdown h3 {
          font-size: 18px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 20px;
        }

        .category-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 16px;
        }

        .category-item {
          padding: 16px;
          background: rgba(0, 0, 0, 0.02);
          border-radius: 12px;
        }

        .category-name {
          font-size: 14px;
          font-weight: 600;
          color: #475569;
          margin-bottom: 4px;
        }

        .category-amount {
          font-size: 20px;
          font-weight: 700;
          color: #ef4444;
          margin-bottom: 8px;
        }

        .category-bar {
          height: 6px;
          background: rgba(0, 0, 0, 0.08);
          border-radius: 3px;
          overflow: hidden;
        }

        .category-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #ef4444, #dc2626);
          border-radius: 3px;
          transition: width 0.3s ease;
        }

        .filters-bar {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
        }

        .filters-bar select {
          padding: 10px 16px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.95);
          border-radius: 10px;
          font-size: 14px;
          font-family: inherit;
          cursor: pointer;
        }

        .expense-table-container {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .expense-table {
          width: 100%;
          border-collapse: collapse;
        }

        .expense-table thead {
          background: rgba(239, 68, 68, 0.08);
        }

        .expense-table th {
          padding: 16px;
          text-align: left;
          font-weight: 600;
          font-size: 13px;
          color: #475569;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .expense-table td {
          padding: 16px;
          border-top: 1px solid rgba(0, 0, 0, 0.06);
          font-size: 14px;
        }

        .expense-table tbody tr {
          transition: background 0.2s ease;
        }

        .expense-table tbody tr:hover {
          background: rgba(239, 68, 68, 0.03);
        }

        .table-property {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #475569;
        }

        .category-badge {
          display: inline-block;
          padding: 4px 10px;
          background: rgba(239, 68, 68, 0.1);
          color: #dc2626;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        }

        .nif-cell {
          font-family: 'Courier New', monospace;
          font-size: 13px;
          color: #64748b;
        }

        .amount-cell {
          font-weight: 700;
          font-size: 16px;
        }

        .amount-cell.expense {
          color: #ef4444;
        }

        .vat-badge {
          display: inline-block;
          padding: 4px 8px;
          background: rgba(245, 158, 11, 0.1);
          color: #d97706;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        }

        .no-vat {
          color: #cbd5e1;
        }

        .table-actions {
          display: flex;
          gap: 8px;
        }

        .icon-btn-sm {
          width: 32px;
          height: 32px;
          border: 1px solid rgba(0, 0, 0, 0.1);
          background: white;
          border-radius: 8px;
          cursor: pointer;
          color: #64748b;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-btn-sm:hover {
          background: rgba(43, 108, 176, 0.05);
          color: #2b6cb0;
          border-color: #2b6cb0;
        }

        .icon-btn-sm.danger:hover {
          background: rgba(239, 68, 68, 0.05);
          color: #ef4444;
          border-color: #ef4444;
        }

        @media (max-width: 768px) {
          .page-header {
            flex-direction: column;
            gap: 16px;
          }

          .expense-table-container {
            overflow-x: auto;
          }

          .expense-table {
            min-width: 1000px;
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// EXPENSE MODAL (ADD/EDIT)
// ============================================

function ExpenseModal({ expense, properties, onSave, onClose, t, language }) {
  const [formData, setFormData] = useState(expense || {
    date: new Date().toISOString().split('T')[0],
    propertyId: '',
    category: 'Condomínio',
    vendor: '',
    vendorNIF: '',
    description: '',
    amount: 0,
    paymentMethod: 'Transferência Bancária',
    hasVAT: false,
    vatAmount: 0,
    reference: '',
    notes: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  // Auto-calculate VAT (23% in Portugal)
  const handleAmountChange = (e) => {
    const amount = parseFloat(e.target.value) || 0;
    setFormData(prev => ({
      ...prev,
      amount,
      vatAmount: prev.hasVAT ? (amount * 0.23).toFixed(2) : 0
    }));
  };

  const handleVATToggle = (e) => {
    const hasVAT = e.target.checked;
    setFormData(prev => ({
      ...prev,
      hasVAT,
      vatAmount: hasVAT ? (prev.amount * 0.23).toFixed(2) : 0
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.propertyId || !formData.vendor || !formData.amount) {
      alert(t.fillRequired || 'Por favor preencha todos os campos obrigatórios');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{expense ? t.editExpense : t.addExpense}</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>{t.date} *</label>
              <input name="date" type="date" value={formData.date} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t.category} *</label>
              <select name="category" value={formData.category} onChange={handleChange} required>
                <option value="IMI">{t.imi}</option>
                <option value="Condomínio">{t.condominium}</option>
                <option value="Seguro">{t.insurance}</option>
                <option value="Certificado Energético">{t.energyCert}</option>
                <option value="Manutenção">{t.maintenance}</option>
                <option value="Reparações">{t.repairs}</option>
                <option value="Utilidades">{t.utilities}</option>
                <option value="Gestão de Imóveis">{t.propertyManagement}</option>
                <option value="Serviços Jurídicos">{t.legal}</option>
                <option value="Contabilidade">{t.accounting}</option>
                <option value="Crédito Habitação">{t.mortgage}</option>
                <option value="Outro">{t.other}</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label>{t.property} *</label>
              <select name="propertyId" value={formData.propertyId} onChange={handleChange} required>
                <option value="">{t.property}</option>
                {properties.map(prop => (
                  <option key={prop.id} value={prop.id}>
                    {prop.name} - {prop.city}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>{t.vendor} *</label>
              <input name="vendor" value={formData.vendor} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t.vendorNIF}</label>
              <input name="vendorNIF" value={formData.vendorNIF} onChange={handleChange} placeholder="123456789" />
            </div>

            <div className="form-group full-width">
              <label>{t.description} *</label>
              <input name="description" value={formData.description} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>{t.amount} (€) *</label>
              <input 
                name="amount" 
                type="number" 
                step="0.01" 
                value={formData.amount} 
                onChange={handleAmountChange} 
                required 
              />
            </div>
            <div className="form-group">
              <label>{t.paymentMethod}</label>
              <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
                <option value="Transferência Bancária">{t.bankTransfer}</option>
                <option value="MB Way">{t.mbWay}</option>
                <option value="Multibanco">{t.multibanco}</option>
                <option value="Dinheiro">{t.cash}</option>
                <option value="Cheque">{t.check}</option>
                <option value="Débito Direto">{t.directDebit}</option>
              </select>
            </div>

            <div className="form-group checkbox-group">
              <label>
                <input 
                  type="checkbox" 
                  name="hasVAT" 
                  checked={formData.hasVAT} 
                  onChange={handleVATToggle} 
                />
                {t.hasVAT}
              </label>
            </div>
            <div className="form-group">
              <label>{t.vatAmount} (€) - 23%</label>
              <input 
                name="vatAmount" 
                type="number" 
                step="0.01" 
                value={formData.vatAmount} 
                disabled 
                style={{ background: '#f1f5f9' }}
              />
            </div>

            <div className="form-group full-width">
              <label>{t.reference}</label>
              <input name="reference" value={formData.reference} onChange={handleChange} placeholder="COND-0224" />
            </div>

            <div className="form-group full-width">
              <label>{t.notes}</label>
              <textarea name="notes" value={formData.notes} onChange={handleChange} rows="3" />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="secondary-button" onClick={onClose}>
              {t.cancel}
            </button>
            <button type="submit" className="primary-button">
              <Save size={20} />
              {t.save}
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          animation: fadeIn 0.2s ease;
        }

        .modal {
          background: white;
          border-radius: 24px;
          max-width: 700px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: slideUp 0.3s ease;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .modal-header {
          padding: 32px 32px 24px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-header h2 {
          font-size: 24px;
          font-weight: 700;
          color: #1a1a2e;
        }

        .close-btn {
          width: 40px;
          height: 40px;
          border: none;
          background: rgba(0, 0, 0, 0.05);
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748b;
        }

        .modal-body {
          padding: 24px 32px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 24px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group.full-width {
          grid-column: span 2;
        }

        .form-group.checkbox-group {
          flex-direction: row;
          align-items: center;
        }

        .form-group.checkbox-group label {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .form-group.checkbox-group input[type="checkbox"] {
          width: 20px;
          height: 20px;
          cursor: pointer;
        }

        .form-group label {
          font-size: 14px;
          font-weight: 600;
          color: #475569;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          padding: 12px 16px;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 10px;
          font-size: 15px;
          font-family: inherit;
          outline: none;
        }

        .form-group textarea {
          resize: vertical;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: #2b6cb0;
          box-shadow: 0 0 0 3px rgba(43, 108, 176, 0.1);
        }

        .modal-footer {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          padding-top: 24px;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
        }

        .primary-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .secondary-button {
          padding: 12px 24px;
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          .form-group.full-width {
            grid-column: span 1;
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// INCOME VIEW (FULLY FUNCTIONAL)
// ============================================

function IncomeView({ income, setIncome, properties, tenants, t, language }) {
  const [showModal, setShowModal] = useState(false);
  const [editingIncome, setEditingIncome] = useState(null);
  const [filterMonth, setFilterMonth] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const handleAdd = () => {
    setEditingIncome(null);
    setShowModal(true);
  };

  const handleEdit = (incomeItem) => {
    setEditingIncome(incomeItem);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm(t.confirmDelete || 'Tem a certeza que deseja eliminar esta receita?')) {
      setIncome(income.filter(i => i.id !== id));
    }
  };

  const handleSave = (incomeItem) => {
    if (editingIncome) {
      setIncome(income.map(i => i.id === editingIncome.id ? incomeItem : i));
    } else {
      setIncome([...income, { ...incomeItem, id: `inc_${Date.now()}` }]);
    }
    setShowModal(false);
  };

  // Filter income
  const filteredIncome = income.filter(item => {
    const itemDate = new Date(item.date);
    const monthMatch = filterMonth === 'all' || 
      (itemDate.getMonth() === new Date().getMonth() && filterMonth === 'current') ||
      (itemDate.getFullYear() === new Date().getFullYear() && filterMonth === 'year');
    const typeMatch = filterType === 'all' || item.type === filterType;
    return monthMatch && typeMatch;
  });

  // Calculate totals
  const totalAmount = filteredIncome.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);
  const thisMonthAmount = income
    .filter(item => {
      const d = new Date(item.date);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);
  const thisYearAmount = income
    .filter(item => new Date(item.date).getFullYear() === new Date().getFullYear())
    .reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);

  return (
    <div className="view">
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.income}</h1>
          <p className="page-subtitle">{t.manageIncome}</p>
        </div>
        <button className="primary-button" onClick={handleAdd}>
          <Plus size={20} />
          {t.addIncome}
        </button>
      </div>

      {/* Summary Cards */}
      <div className="income-summary">
        <div className="summary-card">
          <div className="summary-label">{t.totalIncome}</div>
          <div className="summary-value">€{totalAmount.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</div>
        </div>
        <div className="summary-card">
          <div className="summary-label">{t.thisMonth}</div>
          <div className="summary-value">€{thisMonthAmount.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</div>
        </div>
        <div className="summary-card">
          <div className="summary-label">{t.thisYear}</div>
          <div className="summary-value">€{thisYearAmount.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <select value={filterMonth} onChange={(e) => setFilterMonth(e.target.value)}>
          <option value="all">{language === 'pt' ? 'Todos os períodos' : 'All periods'}</option>
          <option value="current">{language === 'pt' ? 'Mês atual' : 'Current month'}</option>
          <option value="year">{language === 'pt' ? 'Este ano' : 'This year'}</option>
        </select>
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="all">{language === 'pt' ? 'Todos os tipos' : 'All types'}</option>
          <option value="Renda Mensal">{t.monthlyRent}</option>
          <option value="Caução">{t.securityDeposit}</option>
          <option value="Taxa de Atraso">{t.lateFee}</option>
          <option value="Reembolso de Utilidades">{t.utilityReimbursement}</option>
          <option value="Outro">{t.other}</option>
        </select>
      </div>

      {/* Income Table */}
      <div className="income-table-container">
        <table className="income-table">
          <thead>
            <tr>
              <th>{t.date}</th>
              <th>{t.property}</th>
              <th>{t.tenants}</th>
              <th>{t.type}</th>
              <th>{t.amount}</th>
              <th>{t.paymentMethod}</th>
              <th>{t.reference}</th>
              <th>{t.actions}</th>
            </tr>
          </thead>
          <tbody>
            {filteredIncome.sort((a, b) => new Date(b.date) - new Date(a.date)).map(item => {
              const property = properties.find(p => p.id === item.propertyId);
              return (
                <tr key={item.id}>
                  <td>{new Date(item.date).toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-US')}</td>
                  <td>
                    <div className="table-property">
                      <Building2 size={14} />
                      {property?.name || 'N/A'}
                    </div>
                  </td>
                  <td>{item.tenantName}</td>
                  <td>
                    <span className="type-badge">{item.type}</span>
                  </td>
                  <td className="amount-cell">€{parseFloat(item.amount).toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</td>
                  <td>{item.paymentMethod}</td>
                  <td className="reference-cell">{item.reference}</td>
                  <td>
                    <div className="table-actions">
                      <button className="icon-btn-sm" onClick={() => handleEdit(item)}>
                        <Edit size={16} />
                      </button>
                      <button className="icon-btn-sm danger" onClick={() => handleDelete(item.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showModal && (
        <IncomeModal
          incomeItem={editingIncome}
          properties={properties}
          tenants={tenants}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
          t={t}
        />
      )}

      <style jsx>{`
        .view {
          animation: fadeIn 0.3s ease;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
        }

        .page-title {
          font-size: 36px;
          font-weight: 800;
          color: white;
          margin-bottom: 8px;
        }

        .page-subtitle {
          color: rgba(255, 255, 255, 0.7);
          font-size: 16px;
        }

        .primary-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 14px 24px;
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .income-summary {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-bottom: 24px;
        }

        .summary-card {
          background: white;
          padding: 24px;
          border-radius: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .summary-label {
          color: #64748b;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 8px;
        }

        .summary-value {
          color: #10b981;
          font-size: 28px;
          font-weight: 700;
        }

        .filters-bar {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
        }

        .filters-bar select {
          padding: 10px 16px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.95);
          border-radius: 10px;
          font-size: 14px;
          font-family: inherit;
          cursor: pointer;
        }

        .income-table-container {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .income-table {
          width: 100%;
          border-collapse: collapse;
        }

        .income-table thead {
          background: rgba(43, 108, 176, 0.08);
        }

        .income-table th {
          padding: 16px;
          text-align: left;
          font-weight: 600;
          font-size: 13px;
          color: #475569;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .income-table td {
          padding: 16px;
          border-top: 1px solid rgba(0, 0, 0, 0.06);
          font-size: 14px;
        }

        .income-table tbody tr {
          transition: background 0.2s ease;
        }

        .income-table tbody tr:hover {
          background: rgba(43, 108, 176, 0.03);
        }

        .table-property {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #475569;
        }

        .type-badge {
          display: inline-block;
          padding: 4px 10px;
          background: rgba(99, 102, 241, 0.1);
          color: #6366f1;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        }

        .amount-cell {
          font-weight: 700;
          color: #10b981;
          font-size: 16px;
        }

        .reference-cell {
          font-family: 'Courier New', monospace;
          font-size: 13px;
          color: #64748b;
        }

        .table-actions {
          display: flex;
          gap: 8px;
        }

        .icon-btn-sm {
          width: 32px;
          height: 32px;
          border: 1px solid rgba(0, 0, 0, 0.1);
          background: white;
          border-radius: 8px;
          cursor: pointer;
          color: #64748b;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-btn-sm:hover {
          background: rgba(43, 108, 176, 0.05);
          color: #2b6cb0;
          border-color: #2b6cb0;
        }

        .icon-btn-sm.danger:hover {
          background: rgba(239, 68, 68, 0.05);
          color: #ef4444;
          border-color: #ef4444;
        }

        @media (max-width: 768px) {
          .page-header {
            flex-direction: column;
            gap: 16px;
          }

          .income-table-container {
            overflow-x: auto;
          }

          .income-table {
            min-width: 800px;
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// INCOME MODAL (ADD/EDIT)
// ============================================

function IncomeModal({ incomeItem, properties, tenants, onSave, onClose, t }) {
  const [formData, setFormData] = useState(incomeItem || {
    date: new Date().toISOString().split('T')[0],
    propertyId: '',
    tenantId: '',
    tenantName: '',
    type: 'Renda Mensal',
    amount: 0,
    paymentMethod: 'Transferência Bancária',
    reference: '',
    notes: ''
  });

  // When property changes, update tenant options
  const [availableTenants, setAvailableTenants] = useState([]);

  useEffect(() => {
    if (formData.propertyId) {
      const propertyTenants = tenants.filter(t => 
        t.propertyId === formData.propertyId && 
        (t.status === 'Ativo' || t.status === 'Active')
      );
      setAvailableTenants(propertyTenants);
    } else {
      setAvailableTenants([]);
    }
  }, [formData.propertyId, tenants]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTenantChange = (e) => {
    const tenantId = e.target.value;
    const tenant = tenants.find(t => t.id === tenantId);
    setFormData(prev => ({
      ...prev,
      tenantId,
      tenantName: tenant?.name || '',
      amount: tenant?.monthlyRent || prev.amount
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.propertyId || !formData.amount) {
      alert(t.fillRequired || 'Por favor preencha todos os campos obrigatórios');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{incomeItem ? t.editIncome : t.addIncome}</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>{t.date} *</label>
              <input name="date" type="date" value={formData.date} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t.type}</label>
              <select name="type" value={formData.type} onChange={handleChange}>
                <option value="Renda Mensal">{t.monthlyRent}</option>
                <option value="Caução">{t.securityDeposit}</option>
                <option value="Taxa de Atraso">{t.lateFee}</option>
                <option value="Reembolso de Utilidades">{t.utilityReimbursement}</option>
                <option value="Outro">{t.other}</option>
              </select>
            </div>

            <div className="form-group">
              <label>{t.property} *</label>
              <select name="propertyId" value={formData.propertyId} onChange={handleChange} required>
                <option value="">{t.property}</option>
                {properties.map(prop => (
                  <option key={prop.id} value={prop.id}>
                    {prop.name} - {prop.city}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>{t.tenants}</label>
              <select 
                name="tenantId" 
                value={formData.tenantId} 
                onChange={handleTenantChange}
                disabled={!formData.propertyId}
              >
                <option value="">{t.tenants}</option>
                {availableTenants.map(tenant => (
                  <option key={tenant.id} value={tenant.id}>
                    {tenant.name} - €{tenant.monthlyRent}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>{t.amount} (€) *</label>
              <input 
                name="amount" 
                type="number" 
                step="0.01" 
                value={formData.amount} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label>{t.paymentMethod}</label>
              <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
                <option value="Transferência Bancária">{t.bankTransfer}</option>
                <option value="MB Way">{t.mbWay}</option>
                <option value="Multibanco">{t.multibanco}</option>
                <option value="Dinheiro">{t.cash}</option>
                <option value="Cheque">{t.check}</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label>{t.reference}</label>
              <input name="reference" value={formData.reference} onChange={handleChange} placeholder="MB-2024-0201" />
            </div>

            <div className="form-group full-width">
              <label>{t.notes}</label>
              <textarea name="notes" value={formData.notes} onChange={handleChange} rows="3" />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="secondary-button" onClick={onClose}>
              {t.cancel}
            </button>
            <button type="submit" className="primary-button">
              <Save size={20} />
              {t.save}
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          animation: fadeIn 0.2s ease;
        }

        .modal {
          background: white;
          border-radius: 24px;
          max-width: 700px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: slideUp 0.3s ease;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .modal-header {
          padding: 32px 32px 24px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-header h2 {
          font-size: 24px;
          font-weight: 700;
          color: #1a1a2e;
        }

        .close-btn {
          width: 40px;
          height: 40px;
          border: none;
          background: rgba(0, 0, 0, 0.05);
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748b;
        }

        .modal-body {
          padding: 24px 32px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 24px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group.full-width {
          grid-column: span 2;
        }

        .form-group label {
          font-size: 14px;
          font-weight: 600;
          color: #475569;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          padding: 12px 16px;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 10px;
          font-size: 15px;
          font-family: inherit;
          outline: none;
        }

        .form-group textarea {
          resize: vertical;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: #2b6cb0;
          box-shadow: 0 0 0 3px rgba(43, 108, 176, 0.1);
        }

        .form-group select:disabled {
          background: #f1f5f9;
          cursor: not-allowed;
        }

        .modal-footer {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          padding-top: 24px;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
        }

        .primary-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .secondary-button {
          padding: 12px 24px;
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          .form-group.full-width {
            grid-column: span 1;
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// TENANTS VIEW (FULLY FUNCTIONAL)
// ============================================

function TenantsView({ tenants, setTenants, properties, t, language }) {
  const [showModal, setShowModal] = useState(false);
  const [editingTenant, setEditingTenant] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAdd = () => {
    setEditingTenant(null);
    setShowModal(true);
  };

  const handleEdit = (tenant) => {
    setEditingTenant(tenant);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm(t.confirmDelete || 'Tem a certeza que deseja eliminar este inquilino?')) {
      setTenants(tenants.filter(t => t.id !== id));
    }
  };

  const handleSave = (tenant) => {
    if (editingTenant) {
      setTenants(tenants.map(t => t.id === editingTenant.id ? tenant : t));
    } else {
      setTenants([...tenants, { ...tenant, id: `tenant_${Date.now()}` }]);
    }
    setShowModal(false);
  };

  const filteredTenants = tenants.filter(t =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="view">
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.tenants}</h1>
          <p className="page-subtitle">{t.manageTenants}</p>
        </div>
        <button className="primary-button" onClick={handleAdd}>
          <Plus size={20} />
          {t.addTenant}
        </button>
      </div>

      <div className="search-bar">
        <Search size={20} />
        <input
          type="text"
          placeholder={t.search}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="tenants-list">
        {filteredTenants.map(tenant => (
          <TenantCard
            key={tenant.id}
            tenant={tenant}
            properties={properties}
            onEdit={handleEdit}
            onDelete={handleDelete}
            t={t}
            language={language}
          />
        ))}
      </div>

      {showModal && (
        <TenantModal
          tenant={editingTenant}
          properties={properties}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
          t={t}
        />
      )}

      <style jsx>{`
        .view {
          animation: fadeIn 0.3s ease;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
        }

        .page-title {
          font-size: 36px;
          font-weight: 800;
          color: white;
          margin-bottom: 8px;
        }

        .page-subtitle {
          color: rgba(255, 255, 255, 0.7);
          font-size: 16px;
        }

        .primary-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 14px 24px;
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .search-bar {
          display: flex;
          align-items: center;
          gap: 12px;
          background: white;
          padding: 12px 20px;
          border-radius: 12px;
          margin-bottom: 24px;
        }

        .search-bar input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 15px;
          font-family: inherit;
        }

        .tenants-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        @media (max-width: 768px) {
          .page-header {
            flex-direction: column;
            gap: 16px;
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// TENANT CARD
// ============================================

function TenantCard({ tenant, properties, onEdit, onDelete, t, language }) {
  const property = properties.find(p => p.id === tenant.propertyId);
  const statusClass = tenant.status === 'Ativo' || tenant.status === 'Active' ? 'active' : 'inactive';
  
  // Calculate days until lease end
  const leaseEndDate = new Date(tenant.leaseEnd);
  const today = new Date();
  const daysUntilEnd = Math.floor((leaseEndDate - today) / (1000 * 60 * 60 * 24));
  const isExpiringSoon = daysUntilEnd > 0 && daysUntilEnd <= 60;

  return (
    <div className="tenant-card">
      <div className="tenant-main">
        <div className="tenant-avatar">
          {tenant.name.charAt(0)}
        </div>
        <div className="tenant-info">
          <h3 className="tenant-name">{tenant.name}</h3>
          <div className="tenant-meta">
            <div className="meta-item">
              <Mail size={14} />
              {tenant.email}
            </div>
            <div className="meta-item">
              <Phone size={14} />
              {tenant.phone}
            </div>
            <div className="meta-item">
              <FileText size={14} />
              NIF: {tenant.nif}
            </div>
          </div>
        </div>
        <div className={`tenant-status ${statusClass}`}>
          {tenant.status}
        </div>
      </div>

      <div className="tenant-details">
        <div className="detail-section">
          <div className="detail-item">
            <Building2 size={16} />
            <div>
              <div className="detail-label">{t.property}</div>
              <div className="detail-value">{property?.name || 'N/A'}</div>
            </div>
          </div>
          <div className="detail-item">
            <Calendar size={16} />
            <div>
              <div className="detail-label">{t.leasePeriod}</div>
              <div className="detail-value">
                {new Date(tenant.leaseStart).toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-US')} - {new Date(tenant.leaseEnd).toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-US')}
              </div>
              {isExpiringSoon && (
                <div className="expiry-warning">
                  <AlertCircle size={14} />
                  {language === 'pt' ? `Expira em ${daysUntilEnd} dias` : `Expires in ${daysUntilEnd} days`}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="detail-section">
          <div className="detail-item">
            <Euro size={16} />
            <div>
              <div className="detail-label">{t.monthlyRent}</div>
              <div className="detail-value rent-value">€{tenant.monthlyRent.toLocaleString()}</div>
            </div>
          </div>
          <div className="detail-item">
            <Clock size={16} />
            <div>
              <div className="detail-label">{t.paymentDay}</div>
              <div className="detail-value">{language === 'pt' ? `Dia ${tenant.paymentDay}` : `Day ${tenant.paymentDay}`}</div>
            </div>
          </div>
          <div className="detail-item">
            <FileCheck size={16} />
            <div>
              <div className="detail-label">{t.contractType}</div>
              <div className="detail-value">{tenant.contractType}</div>
            </div>
          </div>
        </div>

        {tenant.notes && (
          <div className="tenant-notes">
            <strong>{t.notes}:</strong> {tenant.notes}
          </div>
        )}
      </div>

      <div className="tenant-actions">
        <button className="action-btn edit" onClick={() => onEdit(tenant)}>
          <Edit size={18} />
          {t.edit}
        </button>
        <button className="action-btn delete" onClick={() => onDelete(tenant.id)}>
          <Trash2 size={18} />
          {t.delete}
        </button>
      </div>

      <style jsx>{`
        .tenant-card {
          background: white;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .tenant-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
        }

        .tenant-main {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 20px;
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
        }

        .tenant-avatar {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          font-weight: 700;
          flex-shrink: 0;
        }

        .tenant-info {
          flex: 1;
          min-width: 0;
        }

        .tenant-name {
          font-size: 20px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 8px;
        }

        .tenant-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #64748b;
          font-size: 14px;
        }

        .tenant-status {
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          flex-shrink: 0;
        }

        .tenant-status.active {
          background: rgba(16, 185, 129, 0.15);
          color: #059669;
        }

        .tenant-status.inactive {
          background: rgba(100, 116, 139, 0.15);
          color: #475569;
        }

        .tenant-details {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 20px;
        }

        .detail-section {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }

        .detail-item {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          color: #64748b;
        }

        .detail-label {
          font-size: 12px;
          color: #94a3b8;
          margin-bottom: 2px;
        }

        .detail-value {
          font-size: 14px;
          font-weight: 600;
          color: #1a1a2e;
        }

        .detail-value.rent-value {
          font-size: 18px;
          color: #2b6cb0;
        }

        .expiry-warning {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-top: 4px;
          padding: 4px 8px;
          background: rgba(245, 158, 11, 0.1);
          border-radius: 6px;
          color: #d97706;
          font-size: 12px;
          font-weight: 600;
        }

        .tenant-notes {
          padding: 12px;
          background: rgba(99, 102, 241, 0.05);
          border-radius: 8px;
          font-size: 14px;
          color: #475569;
        }

        .tenant-actions {
          display: flex;
          gap: 12px;
          padding-top: 20px;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
        }

        .action-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 16px;
          border: 1px solid rgba(0, 0, 0, 0.1);
          background: white;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: inherit;
        }

        .action-btn.edit {
          color: #2b6cb0;
        }

        .action-btn.edit:hover {
          background: rgba(43, 108, 176, 0.05);
          border-color: #2b6cb0;
        }

        .action-btn.delete {
          color: #ef4444;
        }

        .action-btn.delete:hover {
          background: rgba(239, 68, 68, 0.05);
          border-color: #ef4444;
        }

        @media (max-width: 768px) {
          .tenant-main {
            flex-direction: column;
          }

          .tenant-meta {
            flex-direction: column;
            gap: 8px;
          }

          .detail-section {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// TENANT MODAL (ADD/EDIT)
// ============================================

function TenantModal({ tenant, properties, onSave, onClose, t }) {
  const [formData, setFormData] = useState(tenant || {
    propertyId: properties[0]?.id || '',
    name: '',
    email: '',
    phone: '',
    nif: '',
    leaseStart: '',
    leaseEnd: '',
    monthlyRent: 0,
    deposit: 0,
    paymentDay: 1,
    status: 'Ativo',
    contractType: 'Residencial',
    emergencyContact: '',
    iban: '',
    notes: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.nif) {
      alert(t.fillRequired || 'Por favor preencha todos os campos obrigatórios');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{tenant ? t.editTenant : t.addTenant}</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group full-width">
              <label>{t.property} *</label>
              <select name="propertyId" value={formData.propertyId} onChange={handleChange} required>
                <option value="">{t.property}</option>
                {properties.map(prop => (
                  <option key={prop.id} value={prop.id}>
                    {prop.name} - {prop.city}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>{t.tenantName} *</label>
              <input name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t.email} *</label>
              <input name="email" type="email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t.phone}</label>
              <input name="phone" value={formData.phone} onChange={handleChange} placeholder="+351 912 345 678" />
            </div>
            <div className="form-group">
              <label>{t.nif} *</label>
              <input name="nif" value={formData.nif} onChange={handleChange} required placeholder="123456789" />
            </div>

            <div className="form-group">
              <label>{t.leaseStart} *</label>
              <input name="leaseStart" type="date" value={formData.leaseStart} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t.leaseEnd} *</label>
              <input name="leaseEnd" type="date" value={formData.leaseEnd} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>{t.monthlyRent} (€) *</label>
              <input name="monthlyRent" type="number" value={formData.monthlyRent} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t.deposit} (€)</label>
              <input name="deposit" type="number" value={formData.deposit} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>{t.paymentDay}</label>
              <input name="paymentDay" type="number" min="1" max="31" value={formData.paymentDay} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>{t.contractType}</label>
              <select name="contractType" value={formData.contractType} onChange={handleChange}>
                <option value="Residencial">{t.residential}</option>
                <option value="Comercial">{t.commercial}</option>
              </select>
            </div>
            <div className="form-group">
              <label>{t.status}</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="Ativo">{t.active}</option>
                <option value="Aviso Prévio">{t.notice}</option>
                <option value="Saiu">{t.movedOut}</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label>{t.iban}</label>
              <input name="iban" value={formData.iban} onChange={handleChange} placeholder="PT50 0000 0000 0000 0000 0000 0" />
            </div>

            <div className="form-group full-width">
              <label>{t.emergencyContact}</label>
              <input name="emergencyContact" value={formData.emergencyContact} onChange={handleChange} placeholder="Nome - Telefone" />
            </div>

            <div className="form-group full-width">
              <label>{t.notes}</label>
              <textarea name="notes" value={formData.notes} onChange={handleChange} rows="3" />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="secondary-button" onClick={onClose}>
              {t.cancel}
            </button>
            <button type="submit" className="primary-button">
              <Save size={20} />
              {t.save}
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          animation: fadeIn 0.2s ease;
        }

        .modal {
          background: white;
          border-radius: 24px;
          max-width: 800px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: slideUp 0.3s ease;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .modal-header {
          padding: 32px 32px 24px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-header h2 {
          font-size: 24px;
          font-weight: 700;
          color: #1a1a2e;
        }

        .close-btn {
          width: 40px;
          height: 40px;
          border: none;
          background: rgba(0, 0, 0, 0.05);
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748b;
        }

        .modal-body {
          padding: 24px 32px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 24px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group.full-width {
          grid-column: span 2;
        }

        .form-group label {
          font-size: 14px;
          font-weight: 600;
          color: #475569;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          padding: 12px 16px;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 10px;
          font-size: 15px;
          font-family: inherit;
          outline: none;
        }

        .form-group textarea {
          resize: vertical;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: #2b6cb0;
          box-shadow: 0 0 0 3px rgba(43, 108, 176, 0.1);
        }

        .modal-footer {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          padding-top: 24px;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
        }

        .primary-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .secondary-button {
          padding: 12px 24px;
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          .form-group.full-width {
            grid-column: span 1;
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// NOTIFICATIONS PANEL
// ============================================

function NotificationsPanel({ notifications, onClose, onMarkAsRead, onMarkAllAsRead, onDelete, onClearAll, t }) {
  const [filter, setFilter] = useState('all');
  
  const filteredNotifications = filter === 'unread' 
    ? notifications.filter(n => !n.read)
    : notifications;
    
  const groupNotificationsByDate = (notifs) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);
    
    const groups = {
      today: [],
      yesterday: [],
      thisWeek: [],
      older: []
    };
    
    notifs.forEach(notif => {
      const notifDate = new Date(notif.date);
      const notifDay = new Date(notifDate.getFullYear(), notifDate.getMonth(), notifDate.getDate());
      
      if (notifDay.getTime() === today.getTime()) {
        groups.today.push(notif);
      } else if (notifDay.getTime() === yesterday.getTime()) {
        groups.yesterday.push(notif);
      } else if (notifDate >= weekAgo) {
        groups.thisWeek.push(notif);
      } else {
        groups.older.push(notif);
      }
    });
    
    return groups;
  };
  
  const groups = groupNotificationsByDate(filteredNotifications);
  const unreadCount = notifications.filter(n => !n.read).length;
  
  const getNotificationIcon = (type) => {
    switch(type) {
      case 'rentDueReminder': return <Euro size={20} />;
      case 'documentExpiry': return <FileText size={20} />;
      case 'maintenanceAlert': return <Wrench size={20} />;
      case 'paymentReceived': return <CheckCircle size={20} />;
      case 'contractExpiry': return <FileCheck size={20} />;
      case 'newExpense': return <Receipt size={20} />;
      default: return <Bell size={20} />;
    }
  };
  
  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#64748b';
    }
  };
  
  const formatTime = (date) => {
    const d = new Date(date);
    return d.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="notifications-overlay" onClick={onClose}>
      <div className="notifications-panel" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <div>
            <h2>{t.allNotifications}</h2>
            {unreadCount > 0 && (
              <span className="unread-badge">{unreadCount} {t.unreadNotifications.toLowerCase()}</span>
            )}
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <div className="panel-filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            {t.allNotifications}
          </button>
          <button 
            className={`filter-btn ${filter === 'unread' ? 'active' : ''}`}
            onClick={() => setFilter('unread')}
          >
            {t.unreadNotifications}
          </button>
        </div>
        
        {unreadCount > 0 && (
          <div className="panel-actions">
            <button className="action-link" onClick={onMarkAllAsRead}>
              <CheckCircle size={16} />
              {t.markAllAsRead}
            </button>
            <button className="action-link danger" onClick={onClearAll}>
              <Trash2 size={16} />
              {t.clearAll}
            </button>
          </div>
        )}
        
        <div className="notifications-list">
          {filteredNotifications.length === 0 ? (
            <div className="empty-state">
              <Bell size={48} />
              <p>{t.noNotifications}</p>
            </div>
          ) : (
            <>
              {groups.today.length > 0 && (
                <div className="notification-group">
                  <h3 className="group-title">{t.today}</h3>
                  {groups.today.map(notif => (
                    <NotificationItem 
                      key={notif.id}
                      notification={notif}
                      onMarkAsRead={onMarkAsRead}
                      onDelete={onDelete}
                      getIcon={getNotificationIcon}
                      getPriorityColor={getPriorityColor}
                      formatTime={formatTime}
                      t={t}
                    />
                  ))}
                </div>
              )}
              
              {groups.yesterday.length > 0 && (
                <div className="notification-group">
                  <h3 className="group-title">{t.yesterday}</h3>
                  {groups.yesterday.map(notif => (
                    <NotificationItem 
                      key={notif.id}
                      notification={notif}
                      onMarkAsRead={onMarkAsRead}
                      onDelete={onDelete}
                      getIcon={getNotificationIcon}
                      getPriorityColor={getPriorityColor}
                      formatTime={formatTime}
                      t={t}
                    />
                  ))}
                </div>
              )}
              
              {groups.thisWeek.length > 0 && (
                <div className="notification-group">
                  <h3 className="group-title">{t.thisWeek}</h3>
                  {groups.thisWeek.map(notif => (
                    <NotificationItem 
                      key={notif.id}
                      notification={notif}
                      onMarkAsRead={onMarkAsRead}
                      onDelete={onDelete}
                      getIcon={getNotificationIcon}
                      getPriorityColor={getPriorityColor}
                      formatTime={formatTime}
                      t={t}
                    />
                  ))}
                </div>
              )}
              
              {groups.older.length > 0 && (
                <div className="notification-group">
                  <h3 className="group-title">{t.older}</h3>
                  {groups.older.map(notif => (
                    <NotificationItem 
                      key={notif.id}
                      notification={notif}
                      onMarkAsRead={onMarkAsRead}
                      onDelete={onDelete}
                      getIcon={getNotificationIcon}
                      getPriorityColor={getPriorityColor}
                      formatTime={formatTime}
                      t={t}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <style jsx>{`
        .notifications-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(4px);
          z-index: 2000;
          animation: fadeIn 0.2s ease;
        }
        
        .notifications-panel {
          position: fixed;
          right: 0;
          top: 0;
          bottom: 0;
          width: 450px;
          max-width: 100vw;
          background: white;
          box-shadow: -4px 0 24px rgba(0, 0, 0, 0.15);
          animation: slideInRight 0.3s ease;
          display: flex;
          flex-direction: column;
        }
        
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        
        .panel-header {
          padding: 24px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }
        
        .panel-header h2 {
          font-size: 24px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 4px;
        }
        
        .unread-badge {
          display: inline-block;
          background: #ef4444;
          color: white;
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .close-btn {
          width: 36px;
          height: 36px;
          border: none;
          background: rgba(0, 0, 0, 0.05);
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748b;
          transition: all 0.2s;
        }
        
        .close-btn:hover {
          background: rgba(0, 0, 0, 0.1);
        }
        
        .panel-filters {
          display: flex;
          gap: 8px;
          padding: 16px 24px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
        }
        
        .filter-btn {
          flex: 1;
          padding: 10px 16px;
          border: 1px solid rgba(0, 0, 0, 0.1);
          background: white;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
        }
        
        .filter-btn.active {
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          border-color: transparent;
        }
        
        .panel-actions {
          display: flex;
          gap: 16px;
          padding: 12px 24px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
        }
        
        .action-link {
          display: flex;
          align-items: center;
          gap: 6px;
          background: none;
          border: none;
          color: #2b6cb0;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
          transition: opacity 0.2s;
        }
        
        .action-link:hover {
          opacity: 0.7;
        }
        
        .action-link.danger {
          color: #ef4444;
        }
        
        .notifications-list {
          flex: 1;
          overflow-y: auto;
          padding: 16px 24px;
        }
        
        .notification-group {
          margin-bottom: 24px;
        }
        
        .group-title {
          font-size: 13px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 12px;
        }
        
        .empty-state {
          text-align: center;
          padding: 60px 20px;
          color: #94a3b8;
        }
        
        .empty-state svg {
          margin-bottom: 16px;
          opacity: 0.5;
        }
        
        .empty-state p {
          font-size: 16px;
        }
        
        @media (max-width: 768px) {
          .notifications-panel {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

function NotificationItem({ notification, onMarkAsRead, onDelete, getIcon, getPriorityColor, formatTime, t }) {
  const [showActions, setShowActions] = useState(false);
  
  return (
    <div 
      className={`notification-item ${!notification.read ? 'unread' : ''}`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="notif-icon" style={{ color: getPriorityColor(notification.priority) }}>
        {getIcon(notification.type)}
      </div>
      
      <div className="notif-content">
        <div className="notif-header">
          <h4>{notification.title}</h4>
          <span className="notif-time">{formatTime(notification.date)}</span>
        </div>
        <p className="notif-message">{notification.message}</p>
        {notification.property && (
          <span className="notif-property">{notification.property}</span>
        )}
      </div>
      
      {showActions && (
        <div className="notif-actions">
          {!notification.read && (
            <button 
              className="notif-action-btn"
              onClick={() => onMarkAsRead(notification.id)}
              title={t.markAsRead}
            >
              <CheckCircle size={16} />
            </button>
          )}
          <button 
            className="notif-action-btn danger"
            onClick={() => onDelete(notification.id)}
            title={t.deleteNotification}
          >
            <Trash2 size={16} />
          </button>
        </div>
      )}
      
      <style jsx>{`
        .notification-item {
          display: flex;
          gap: 12px;
          padding: 16px;
          border-radius: 12px;
          background: white;
          margin-bottom: 8px;
          transition: all 0.2s;
          position: relative;
          border: 1px solid transparent;
        }
        
        .notification-item.unread {
          background: rgba(43, 108, 176, 0.05);
          border-color: rgba(43, 108, 176, 0.1);
        }
        
        .notification-item:hover {
          background: rgba(0, 0, 0, 0.02);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }
        
        .notif-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(43, 108, 176, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        
        .notif-content {
          flex: 1;
          min-width: 0;
        }
        
        .notif-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 8px;
          margin-bottom: 4px;
        }
        
        .notif-header h4 {
          font-size: 15px;
          font-weight: 600;
          color: #1a1a2e;
        }
        
        .notif-time {
          font-size: 12px;
          color: #94a3b8;
          white-space: nowrap;
        }
        
        .notif-message {
          font-size: 14px;
          color: #64748b;
          margin-bottom: 6px;
          line-height: 1.4;
        }
        
        .notif-property {
          display: inline-block;
          font-size: 12px;
          color: #2b6cb0;
          background: rgba(43, 108, 176, 0.1);
          padding: 4px 8px;
          border-radius: 6px;
          font-weight: 500;
        }
        
        .notif-actions {
          display: flex;
          gap: 4px;
          position: absolute;
          right: 12px;
          top: 12px;
        }
        
        .notif-action-btn {
          width: 32px;
          height: 32px;
          border: none;
          background: white;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #64748b;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          transition: all 0.2s;
        }
        
        .notif-action-btn:hover {
          transform: scale(1.05);
          color: #2b6cb0;
        }
        
        .notif-action-btn.danger:hover {
          color: #ef4444;
        }
      `}</style>
    </div>
  );
}

// ============================================
// SETTINGS VIEW
// ============================================

function SettingsView({ userSettings, setUserSettings, t, language }) {
  const [activeTab, setActiveTab] = useState('profile');
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState(userSettings);
  
  // Sync formData with userSettings when it changes
  useEffect(() => {
    setFormData(userSettings);
  }, [userSettings]);
  
  const handleSave = (section) => {
    setUserSettings(formData);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };
  
  const handleChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };
  
  const tabs = [
    { id: 'profile', label: t.profile, icon: Users },
    { id: 'notifications', label: t.notifications, icon: Bell },
    { id: 'preferences', label: t.preferences, icon: Settings },
    { id: 'security', label: t.security, icon: AlertCircle },
  ];

  return (
    <div className="view">
      <h1 className="page-title">{t.settings}</h1>
      
      {showSuccess && (
        <div className="success-toast">
          <CheckCircle size={20} />
          <span>{t.settingsSaved}</span>
        </div>
      )}
      
      <div className="settings-container">
        <div className="settings-sidebar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon size={20} />
              <span>{tab.label}</span>
              <ChevronRight size={18} />
            </button>
          ))}
        </div>
        
        <div className="settings-content">
          {activeTab === 'profile' && (
            <ProfileSettings
              data={formData.profile}
              onChange={(field, value) => handleChange('profile', field, value)}
              onSave={() => handleSave('profile')}
              t={t}
            />
          )}
          
          {activeTab === 'notifications' && (
            <NotificationSettings
              data={formData.notifications}
              onChange={(field, value) => handleChange('notifications', field, value)}
              onSave={() => handleSave('notifications')}
              t={t}
            />
          )}
          
          {activeTab === 'preferences' && (
            <PreferenceSettings
              data={formData.preferences}
              onChange={(field, value) => handleChange('preferences', field, value)}
              onSave={() => handleSave('preferences')}
              t={t}
            />
          )}
          
          {activeTab === 'security' && (
            <SecuritySettings
              data={formData.security}
              onChange={(field, value) => handleChange('security', field, value)}
              onSave={() => handleSave('security')}
              t={t}
            />
          )}
        </div>
      </div>

      <style jsx>{`
        .view {
          animation: fadeIn 0.3s ease;
        }

        .page-title {
          font-size: 36px;
          font-weight: 800;
          color: white;
          margin-bottom: 32px;
        }
        
        .success-toast {
          position: fixed;
          top: 100px;
          right: 32px;
          background: #10b981;
          color: white;
          padding: 16px 24px;
          border-radius: 12px;
          box-shadow: 0 10px 40px rgba(16, 185, 129, 0.4);
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 600;
          z-index: 1000;
          animation: slideInRight 0.3s ease;
        }
        
        .settings-container {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 24px;
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
        }
        
        .settings-sidebar {
          background: rgba(43, 108, 176, 0.03);
          padding: 24px;
          border-right: 1px solid rgba(0, 0, 0, 0.08);
        }
        
        .settings-tab {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 16px;
          border: none;
          background: transparent;
          border-radius: 12px;
          cursor: pointer;
          font-family: inherit;
          font-size: 15px;
          font-weight: 500;
          color: #64748b;
          transition: all 0.2s;
          margin-bottom: 6px;
        }
        
        .settings-tab svg:last-child {
          margin-left: auto;
          opacity: 0;
          transition: opacity 0.2s;
        }
        
        .settings-tab:hover {
          background: rgba(43, 108, 176, 0.08);
          color: #2b6cb0;
        }
        
        .settings-tab:hover svg:last-child {
          opacity: 0.5;
        }
        
        .settings-tab.active {
          background: linear-gradient(135deg, #2b6cb0, #3182ce);
          color: white;
          font-weight: 600;
        }
        
        .settings-tab.active svg:last-child {
          opacity: 1;
        }
        
        .settings-content {
          padding: 32px;
        }
        
        @media (max-width: 768px) {
          .settings-container {
            grid-template-columns: 1fr;
          }
          
          .settings-sidebar {
            border-right: none;
            border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          }
          
          .success-toast {
            right: 16px;
            left: 16px;
          }
        }
      `}</style>
    </div>
  );
}


function ProfileSettings({ data, onChange, onSave, t }) {
  return (
    <div className="settings-section">
      <div className="section-header">
        <h2>{t.profile}</h2>
        <p>Gerir informações da conta e perfil</p>
      </div>
      
      <div className="profile-photo-section">
        <div className="photo-preview">
          {data.photo ? (
            <img src={data.photo} alt="Profile" />
          ) : (
            <Users size={40} />
          )}
        </div>
        <div>
          <button className="secondary-button">
            <Upload size={18} />
            {t.uploadPhoto}
          </button>
          <p className="help-text">JPG, PNG até 5MB</p>
        </div>
      </div>
      
      <div className="form-grid">
        <div className="form-group">
          <label>{t.fullName}</label>
          <input type="text" value={data.fullName} onChange={(e) => onChange('fullName', e.target.value)} />
        </div>
        <div className="form-group">
          <label>{t.companyName}</label>
          <input type="text" value={data.company} onChange={(e) => onChange('company', e.target.value)} />
        </div>
        <div className="form-group">
          <label>{t.email}</label>
          <input type="email" value={data.email} onChange={(e) => onChange('email', e.target.value)} />
        </div>
        <div className="form-group">
          <label>{t.phone}</label>
          <input type="tel" value={data.phone} onChange={(e) => onChange('phone', e.target.value)} />
        </div>
        <div className="form-group">
          <label>{t.nif}</label>
          <input type="text" value={data.nif} onChange={(e) => onChange('nif', e.target.value)} />
        </div>
      </div>
      
      <div className="section-footer">
        <button className="primary-button" onClick={onSave}>
          <Save size={20} />
          {t.save}
        </button>
      </div>

      <style jsx>{`
        .settings-section { max-width: 800px; }
        .section-header { margin-bottom: 32px; }
        .section-header h2 { font-size: 28px; font-weight: 700; color: #1a1a2e; margin-bottom: 8px; }
        .section-header p { font-size: 15px; color: #64748b; }
        .profile-photo-section { display: flex; align-items: center; gap: 24px; padding: 24px; background: rgba(43, 108, 176, 0.03); border-radius: 16px; margin-bottom: 32px; }
        .photo-preview { width: 100px; height: 100px; border-radius: 50%; background: linear-gradient(135deg, #2b6cb0, #3182ce); display: flex; align-items: center; justify-content: center; color: white; overflow: hidden; }
        .photo-preview img { width: 100%; height: 100%; object-fit: cover; }
        .help-text { font-size: 13px; color: #94a3b8; margin-top: 8px; }
        .form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; margin-bottom: 32px; }
        .form-group { display: flex; flex-direction: column; gap: 8px; }
        .form-group label { font-size: 14px; font-weight: 600; color: #475569; }
        .form-group input { padding: 12px 16px; border: 1px solid rgba(0, 0, 0, 0.1); border-radius: 10px; font-size: 15px; font-family: inherit; }
        .form-group input:focus { outline: none; border-color: #2b6cb0; box-shadow: 0 0 0 3px rgba(43, 108, 176, 0.1); }
        .section-footer { display: flex; justify-content: flex-end; padding-top: 24px; border-top: 1px solid rgba(0, 0, 0, 0.08); }
        .primary-button { display: flex; align-items: center; gap: 8px; padding: 12px 24px; background: linear-gradient(135deg, #2b6cb0, #3182ce); color: white; border: none; border-radius: 10px; font-weight: 600; cursor: pointer; font-family: inherit; transition: transform 0.2s; }
        .primary-button:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(43, 108, 176, 0.4); }
        .secondary-button { display: flex; align-items: center; gap: 8px; padding: 10px 20px; background: white; border: 1px solid rgba(0, 0, 0, 0.1); border-radius: 10px; font-weight: 600; cursor: pointer; font-family: inherit; transition: all 0.2s; }
        .secondary-button:hover { background: rgba(0, 0, 0, 0.02); }
        @media (max-width: 768px) {
          .form-grid { grid-template-columns: 1fr; }
          .profile-photo-section { flex-direction: column; text-align: center; }
        }
      `}</style>
    </div>
  );
}

function NotificationSettings({ data, onChange, onSave, t }) {
  return (
    <div className="settings-section">
      <div className="section-header">
        <h2>{t.notifications}</h2>
        <p>Configurar preferências de notificações</p>
      </div>
      
      <div className="settings-group">
        <h3>Canais de Notificação</h3>
        <div className="setting-item">
          <div className="setting-info">
            <Mail size={20} />
            <div>
              <strong>{t.emailNotifications}</strong>
              <p>Receber notificações por email</p>
            </div>
          </div>
          <label className="toggle-switch">
            <input type="checkbox" checked={data.email} onChange={(e) => onChange('email', e.target.checked)} />
            <span className="toggle-slider"></span>
          </label>
        </div>
        <div className="setting-item">
          <div className="setting-info">
            <Bell size={20} />
            <div>
              <strong>{t.pushNotifications}</strong>
              <p>Receber notificações push no navegador</p>
            </div>
          </div>
          <label className="toggle-switch">
            <input type="checkbox" checked={data.push} onChange={(e) => onChange('push', e.target.checked)} />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </div>
      
      <div className="settings-group">
        <h3>Tipos de Notificação</h3>
        <div className="setting-item">
          <div className="setting-info">
            <Euro size={20} />
            <div>
              <strong>{t.notifyRentDue}</strong>
              <p>Alertas de rendas a vencer</p>
            </div>
          </div>
          <label className="toggle-switch">
            <input type="checkbox" checked={data.rentDue} onChange={(e) => onChange('rentDue', e.target.checked)} />
            <span className="toggle-slider"></span>
          </label>
        </div>
        <div className="setting-item">
          <div className="setting-info">
            <FileText size={20} />
            <div>
              <strong>{t.notifyDocExpiry}</strong>
              <p>Documentos a expirar</p>
            </div>
          </div>
          <label className="toggle-switch">
            <input type="checkbox" checked={data.docExpiry} onChange={(e) => onChange('docExpiry', e.target.checked)} />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </div>
      
      <div className="section-footer">
        <button className="primary-button" onClick={onSave}>
          <Save size={20} />
          {t.save}
        </button>
      </div>

      <style jsx>{`
        .settings-section { max-width: 800px; }
        .section-header { margin-bottom: 32px; }
        .section-header h2 { font-size: 28px; font-weight: 700; color: #1a1a2e; margin-bottom: 8px; }
        .section-header p { font-size: 15px; color: #64748b; }
        .settings-group { background: rgba(43, 108, 176, 0.03); border-radius: 16px; padding: 24px; margin-bottom: 24px; }
        .settings-group h3 { font-size: 18px; font-weight: 700; color: #1a1a2e; margin-bottom: 20px; }
        .setting-item { display: flex; justify-content: space-between; align-items: center; padding: 16px 0; border-bottom: 1px solid rgba(0, 0, 0, 0.05); }
        .setting-item:last-child { border-bottom: none; }
        .setting-info { display: flex; align-items: center; gap: 16px; color: #2b6cb0; }
        .setting-info strong { display: block; font-size: 15px; color: #1a1a2e; margin-bottom: 4px; }
        .setting-info p { font-size: 13px; color: #64748b; }
        .toggle-switch { position: relative; display: inline-block; width: 52px; height: 28px; flex-shrink: 0; }
        .toggle-switch input { opacity: 0; width: 0; height: 0; }
        .toggle-slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #cbd5e1; transition: 0.3s; border-radius: 28px; }
        .toggle-slider:before { position: absolute; content: ""; height: 20px; width: 20px; left: 4px; bottom: 4px; background-color: white; transition: 0.3s; border-radius: 50%; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2); }
        .toggle-switch input:checked + .toggle-slider { background: linear-gradient(135deg, #2b6cb0, #3182ce); }
        .toggle-switch input:checked + .toggle-slider:before { transform: translateX(24px); }
        .section-footer { display: flex; justify-content: flex-end; padding-top: 24px; border-top: 1px solid rgba(0, 0, 0, 0.08); }
        .primary-button { display: flex; align-items: center; gap: 8px; padding: 12px 24px; background: linear-gradient(135deg, #2b6cb0, #3182ce); color: white; border: none; border-radius: 10px; font-weight: 600; cursor: pointer; font-family: inherit; transition: transform 0.2s; }
        .primary-button:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(43, 108, 176, 0.4); }
      `}</style>
    </div>
  );
}

function PreferenceSettings({ data, onChange, onSave, t }) {
  return (
    <div className="settings-section">
      <div className="section-header">
        <h2>{t.preferences}</h2>
        <p>Personalizar experiência da aplicação</p>
      </div>
      
      <div className="form-grid">
        <div className="form-group">
          <label>{t.language}</label>
          <select value={data.language} onChange={(e) => onChange('language', e.target.value)}>
            <option value="pt">Português</option>
            <option value="en">English</option>
          </select>
        </div>
        <div className="form-group">
          <label>{t.currency}</label>
          <select value={data.currency} onChange={(e) => onChange('currency', e.target.value)}>
            <option value="EUR">EUR (€)</option>
            <option value="USD">USD ($)</option>
          </select>
        </div>
      </div>
      
      <div className="section-footer">
        <button className="primary-button" onClick={onSave}>
          <Save size={20} />
          {t.save}
        </button>
      </div>

      <style jsx>{`
        .settings-section { max-width: 800px; }
        .section-header { margin-bottom: 32px; }
        .section-header h2 { font-size: 28px; font-weight: 700; color: #1a1a2e; margin-bottom: 8px; }
        .section-header p { font-size: 15px; color: #64748b; }
        .form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; margin-bottom: 32px; }
        .form-group { display: flex; flex-direction: column; gap: 8px; }
        .form-group label { font-size: 14px; font-weight: 600; color: #475569; }
        .form-group select { padding: 12px 16px; border: 1px solid rgba(0, 0, 0, 0.1); border-radius: 10px; font-size: 15px; font-family: inherit; background: white; }
        .form-group select:focus { outline: none; border-color: #2b6cb0; box-shadow: 0 0 0 3px rgba(43, 108, 176, 0.1); }
        .section-footer { display: flex; justify-content: flex-end; padding-top: 24px; border-top: 1px solid rgba(0, 0, 0, 0.08); }
        .primary-button { display: flex; align-items: center; gap: 8px; padding: 12px 24px; background: linear-gradient(135deg, #2b6cb0, #3182ce); color: white; border: none; border-radius: 10px; font-weight: 600; cursor: pointer; font-family: inherit; transition: transform 0.2s; }
        .primary-button:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(43, 108, 176, 0.4); }
      `}</style>
    </div>
  );
}

function SecuritySettings({ data, onChange, onSave, t }) {
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  
  return (
    <div className="settings-section">
      <div className="section-header">
        <h2>{t.security}</h2>
        <p>Gerir segurança e autenticação</p>
      </div>
      
      <div className="settings-group">
        <h3>{t.changePassword}</h3>
        <div className="security-info">
          <p>Última alteração: {new Date(data.lastPasswordChange).toLocaleDateString('pt-PT')}</p>
          <button className="secondary-button" onClick={() => setShowPasswordForm(!showPasswordForm)}>
            {t.changePassword}
          </button>
        </div>
      </div>
      
      <div className="settings-group">
        <div className="setting-item">
          <div className="setting-info">
            <AlertCircle size={24} />
            <div>
              <strong>{t.twoFactorAuth}</strong>
              <p>Adicionar camada extra de segurança com 2FA</p>
              {data.twoFactor && <span className="status-badge active">{t.enabled}</span>}
            </div>
          </div>
          <button 
            className={data.twoFactor ? 'danger-button' : 'primary-button'}
            onClick={() => onChange('twoFactor', !data.twoFactor)}
          >
            {data.twoFactor ? t.disable : t.enable}
          </button>
        </div>
      </div>

      <style jsx>{`
        .settings-section { max-width: 800px; }
        .section-header { margin-bottom: 32px; }
        .section-header h2 { font-size: 28px; font-weight: 700; color: #1a1a2e; margin-bottom: 8px; }
        .section-header p { font-size: 15px; color: #64748b; }
        .settings-group { background: rgba(43, 108, 176, 0.03); border-radius: 16px; padding: 24px; margin-bottom: 24px; }
        .settings-group h3 { font-size: 18px; font-weight: 700; color: #1a1a2e; margin-bottom: 20px; }
        .security-info { display: flex; justify-content: space-between; align-items: center; }
        .security-info p { color: #64748b; }
        .setting-item { display: flex; justify-content: space-between; align-items: center; gap: 24px; }
        .setting-info { display: flex; align-items: flex-start; gap: 16px; color: #2b6cb0; flex: 1; }
        .setting-info strong { display: block; font-size: 16px; color: #1a1a2e; margin-bottom: 4px; }
        .setting-info p { font-size: 13px; color: #64748b; margin-bottom: 8px; }
        .status-badge { display: inline-block; padding: 4px 10px; border-radius: 12px; font-size: 12px; font-weight: 600; }
        .status-badge.active { background: #10b981; color: white; }
        .primary-button { padding: 10px 20px; background: linear-gradient(135deg, #2b6cb0, #3182ce); color: white; border: none; border-radius: 10px; font-weight: 600; cursor: pointer; font-family: inherit; white-space: nowrap; }
        .secondary-button { padding: 10px 20px; background: white; border: 1px solid rgba(0, 0, 0, 0.1); border-radius: 10px; font-weight: 600; cursor: pointer; font-family: inherit; }
        .danger-button { padding: 10px 20px; background: #ef4444; color: white; border: none; border-radius: 10px; font-weight: 600; cursor: pointer; font-family: inherit; white-space: nowrap; }
      `}</style>
    </div>
  );
}

// ============================================
// PLACEHOLDER VIEW
// ============================================

function PlaceholderView({ title, t }) {
  return (
    <div className="view">
      <h1 className="page-title">{title}</h1>
      <div className="placeholder">
        <AlertCircle size={48} />
        <p>Esta secção será implementada em breve</p>
        <p style={{fontSize: '14px', color: '#64748b'}}>This section will be implemented soon</p>
      </div>

      <style jsx>{`
        .view {
          animation: fadeIn 0.3s ease;
        }

        .page-title {
          font-size: 36px;
          font-weight: 800;
          color: white;
          margin-bottom: 32px;
        }

        .placeholder {
          background: white;
          padding: 60px;
          border-radius: 20px;
          text-align: center;
          color: #64748b;
        }

        .placeholder svg {
          margin-bottom: 16px;
          opacity: 0.5;
        }

        .placeholder p {
          font-size: 16px;
        }
      `}</style>
    </div>
  );
}
