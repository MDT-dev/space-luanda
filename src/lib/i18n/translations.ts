export type Language = "pt" | "en" | "kimbundu" | "umbundu" | "kikongo"

export interface Translations {
  // Navigation
  dashboard: string
  myFields: string
  climateIntelligence: string

  // Dashboard
  todayClimate: string
  todayOpportunities: string
  transformClimate: string
  history7days: string
  nasaData: string
  loading: string
  loadingClimate: string
  noOpportunities: string
  dataProvidedBy: string
  developedFor: string

  // Climate metrics
  temperature: string
  precipitation: string
  humidity: string
  wind: string
  evapotranspiration: string

  // Fields
  fields: string
  manageFields: string
  newField: string
  noFieldsRegistered: string
  startRegistering: string
  registerFirstField: string
  editField: string
  registerNewField: string
  addFieldInfo: string
  fieldName: string
  fieldNamePlaceholder: string
  latitude: string
  longitude: string
  area: string
  areaHectares: string
  soilType: string
  irrigationSystem: string
  currentCrop: string
  currentCropOptional: string
  plantingDate: string
  plantingDateOptional: string
  updateField: string
  registerField: string
  cancel: string
  deleteConfirm: string
  viewRecommendations: string
  backToFields: string

  // Soil types
  soilSandy: string
  soilClay: string
  soilHumus: string
  soilCalcareous: string
  soilMixed: string

  // Irrigation types
  irrigationNone: string
  irrigationDrip: string
  irrigationSprinkler: string
  irrigationFlood: string

  // Crop recommendations
  cropRecommendations: string
  basedOnSoilClimate: string
  excellent: string
  good: string
  moderate: string
  inadequate: string
  water: string
  duration: string
  bestSeason: string
  waterLow: string
  waterMedium: string
  waterHigh: string

  // Opportunities
  heavyRain: string
  heavyRainDesc: string
  moderateRain: string
  moderateRainDesc: string
  intenseHeat: string
  intenseHeatDesc: string
  strongWind: string
  strongWindDesc: string
  idealTemp: string
  idealTempDesc: string
  highHumidity: string
  highHumidityDesc: string

  // Priority
  priorityHigh: string
  priorityMedium: string
  priorityLow: string

  // Months
  january: string
  february: string
  march: string
  april: string
  may: string
  june: string
  july: string
  august: string
  september: string
  october: string
  november: string
  december: string

  // Farm Monitoring
  farmMonitoring: string
  publicFarm: string
  farmLocation: string
  realTimeMonitoring: string
  soilData: string
  cropData: string
  climateData: string
  agronomicActions: string
  soilMoisture: string
  soilTemperature: string
  cropHealth: string
  cropGrowthStage: string
  ndvi: string
  waterStress: string
  nitrogenLevel: string
  dataSource: string
  nasaPower: string
  nasaSmap: string
  lastUpdate: string
  recommendations: string
  actionPriority: string
  implementNow: string
  planThisWeek: string
  monitor: string
  soilMoistureLevel: string
  optimal: string
  low: string
  critical: string
  surfaceMoisture: string
  rootZoneMoisture: string
  days: string
  percentage: string
  vegetative: string
  flowering: string
  fruiting: string
  harvest: string

  // Agricultural Calendar
  calendar: string
  agriculturalCalendar: string
  monthlyActivities: string
  basedOnProjections: string
  currentMonth: string
  upcomingActivities: string
  yearOverview: string
  activityType: string
  planting: string
  harvesting: string
  soilPreparation: string
  pestControl: string
  irrigation: string
  fertilization: string
  pruning: string
  monitoring: string
  climateProjection: string
  recommendedCrops: string
  expectedRainfall: string
  avgTemperature: string
  riskLevel: string
  riskLow: string
  riskMedium: string
  riskHigh: string
  activities: string
  viewDetails: string

  // Theme toggle translations
  theme: {
    toggle: string
    light: string
    dark: string
  }
}

export const translations: Record<Language, Translations> = {
  pt: {
    // Navigation
    dashboard: "Dashboard",
    myFields: "Meus Campos",
    climateIntelligence: "Inteligência Climática",

    // Dashboard
    todayClimate: "Clima de Hoje",
    todayOpportunities: "Oportunidades de Hoje",
    transformClimate: "Transforme o clima em vantagem para sua fazenda",
    history7days: "Histórico (7 dias)",
    nasaData: "Dados climáticos da NASA POWER",
    loading: "Carregando...",
    loadingClimate: "Carregando dados climáticos da NASA...",
    noOpportunities: "Nenhuma oportunidade especial detectada hoje",
    dataProvidedBy: "Dados fornecidos pela NASA POWER API",
    developedFor: "Desenvolvido para agricultores angolanos",

    // Climate metrics
    temperature: "Temperatura",
    precipitation: "Precipitação",
    humidity: "Umidade",
    wind: "Vento",
    evapotranspiration: "Evapotranspiração",

    // Fields
    fields: "Campos",
    manageFields: "Gerencie seus campos e culturas",
    newField: "Novo Campo",
    noFieldsRegistered: "Nenhum campo registrado",
    startRegistering: "Comece registrando seu primeiro campo para receber recomendações",
    registerFirstField: "Registrar Primeiro Campo",
    editField: "Editar Campo",
    registerNewField: "Registrar Novo Campo",
    addFieldInfo: "Adicione informações sobre seu campo para receber recomendações personalizadas",
    fieldName: "Nome do Campo",
    fieldNamePlaceholder: "Ex: Campo Norte",
    latitude: "Latitude",
    longitude: "Longitude",
    area: "Área",
    areaHectares: "Área (hectares)",
    soilType: "Tipo de Solo",
    irrigationSystem: "Sistema de Irrigação",
    currentCrop: "Cultura Atual",
    currentCropOptional: "Cultura Atual (opcional)",
    plantingDate: "Data de Plantio",
    plantingDateOptional: "Data de Plantio (opcional)",
    updateField: "Atualizar Campo",
    registerField: "Registrar Campo",
    cancel: "Cancelar",
    deleteConfirm: "Tem certeza que deseja excluir este campo?",
    viewRecommendations: "Ver Recomendações",
    backToFields: "Voltar aos Campos",

    // Soil types
    soilSandy: "Arenoso",
    soilClay: "Argiloso",
    soilHumus: "Humoso",
    soilCalcareous: "Calcário",
    soilMixed: "Misto",

    // Irrigation types
    irrigationNone: "Sem irrigação",
    irrigationDrip: "Gotejamento",
    irrigationSprinkler: "Aspersão",
    irrigationFlood: "Inundação",

    // Crop recommendations
    cropRecommendations: "Recomendações de Culturas",
    basedOnSoilClimate: "Baseado no solo, clima e sistema de irrigação do seu campo",
    excellent: "Excelente",
    good: "Bom",
    moderate: "Moderado",
    inadequate: "Inadequado",
    water: "Água",
    duration: "Duração",
    bestSeason: "Melhor época",
    waterLow: "Baixo",
    waterMedium: "Médio",
    waterHigh: "Alto",

    // Opportunities
    heavyRain: "Chuva Forte - Ótimo para Plantar",
    heavyRainDesc: "Condições ideais para plantar arroz, milho ou aplicar composto orgânico",
    moderateRain: "Chuva Moderada",
    moderateRainDesc: "Economize água! Não precisa irrigar hoje",
    intenseHeat: "Calor Intenso",
    intenseHeatDesc: "Ideal para secar colheitas ou aplicar pesticidas",
    strongWind: "Ventos Fortes",
    strongWindDesc: "Reforce suportes de plantas e evite pulverização",
    idealTemp: "Temperatura Ideal",
    idealTempDesc: "Condições perfeitas para plantio de hortaliças",
    highHumidity: "Umidade Alta",
    highHumidityDesc: "Risco de fungos - monitore suas plantas de perto",

    // Priority
    priorityHigh: "Alta",
    priorityMedium: "Média",
    priorityLow: "Baixa",

    // Months
    january: "Janeiro",
    february: "Fevereiro",
    march: "Março",
    april: "Abril",
    may: "Maio",
    june: "Junho",
    july: "Julho",
    august: "Agosto",
    september: "Setembro",
    october: "Outubro",
    november: "Novembro",
    december: "Dezembro",

    // Farm Monitoring
    farmMonitoring: "Monitoramento de Fazenda",
    publicFarm: "Fazenda Pública Nacional",
    farmLocation: "Huambo, Angola",
    realTimeMonitoring: "Monitoramento em tempo real com dados NASA POWER e SMAP",
    soilData: "Dados do Solo",
    cropData: "Dados da Cultura",
    climateData: "Dados Climáticos",
    agronomicActions: "Ações Agronômicas Recomendadas",
    soilMoisture: "Umidade do Solo",
    soilTemperature: "Temperatura do Solo",
    cropHealth: "Saúde da Cultura",
    cropGrowthStage: "Estágio de Crescimento",
    ndvi: "NDVI (Índice de Vegetação)",
    waterStress: "Estresse Hídrico",
    nitrogenLevel: "Nível de Nitrogênio",
    dataSource: "Fonte de Dados",
    nasaPower: "NASA POWER",
    nasaSmap: "NASA SMAP",
    lastUpdate: "Última Atualização",
    recommendations: "Recomendações",
    actionPriority: "Prioridade da Ação",
    implementNow: "Implementar Agora",
    planThisWeek: "Planejar Esta Semana",
    monitor: "Monitorar",
    soilMoistureLevel: "Nível de Umidade do Solo",
    optimal: "Ótimo",
    low: "Baixo",
    critical: "Crítico",
    surfaceMoisture: "Umidade Superficial",
    rootZoneMoisture: "Umidade Zona Radicular",
    days: "Dias",
    percentage: "Porcentagem",
    vegetative: "Vegetativo",
    flowering: "Floração",
    fruiting: "Frutificação",
    harvest: "Colheita",

    // Agricultural Calendar
    calendar: "Calendário",
    agriculturalCalendar: "Calendário Agrícola",
    monthlyActivities: "Atividades Mensais",
    basedOnProjections: "Baseado em dados NASA e projeções climáticas",
    currentMonth: "Mês Atual",
    upcomingActivities: "Próximas Atividades",
    yearOverview: "Visão Anual",
    activityType: "Tipo de Atividade",
    planting: "Plantio",
    harvesting: "Colheita",
    soilPreparation: "Preparação do Solo",
    pestControl: "Controle de Pragas",
    irrigation: "Irrigação",
    fertilization: "Fertilização",
    pruning: "Poda",
    monitoring: "Monitoramento",
    climateProjection: "Projeção Climática",
    recommendedCrops: "Culturas Recomendadas",
    expectedRainfall: "Precipitação Esperada",
    avgTemperature: "Temperatura Média",
    riskLevel: "Nível de Risco",
    riskLow: "Baixo",
    riskMedium: "Médio",
    riskHigh: "Alto",
    activities: "Atividades",
    viewDetails: "Ver Detalhes",

    // Theme toggle translations
    theme: {
      toggle: "Alternar tema",
      light: "Modo claro",
      dark: "Modo escuro",
    },
  },

  en: {
    // Navigation
    dashboard: "Dashboard",
    myFields: "My Fields",
    climateIntelligence: "Climate Intelligence",

    // Dashboard
    todayClimate: "Today's Climate",
    todayOpportunities: "Today's Opportunities",
    transformClimate: "Transform climate into advantage for your farm",
    history7days: "History (7 days)",
    nasaData: "NASA POWER climate data",
    loading: "Loading...",
    loadingClimate: "Loading NASA climate data...",
    noOpportunities: "No special opportunities detected today",
    dataProvidedBy: "Data provided by NASA POWER API",
    developedFor: "Developed for Angolan farmers",

    // Climate metrics
    temperature: "Temperature",
    precipitation: "Precipitation",
    humidity: "Humidity",
    wind: "Wind",
    evapotranspiration: "Evapotranspiration",

    // Fields
    fields: "Fields",
    manageFields: "Manage your fields and crops",
    newField: "New Field",
    noFieldsRegistered: "No fields registered",
    startRegistering: "Start by registering your first field to receive recommendations",
    registerFirstField: "Register First Field",
    editField: "Edit Field",
    registerNewField: "Register New Field",
    addFieldInfo: "Add information about your field to receive personalized recommendations",
    fieldName: "Field Name",
    fieldNamePlaceholder: "Ex: North Field",
    latitude: "Latitude",
    longitude: "Longitude",
    area: "Area",
    areaHectares: "Area (hectares)",
    soilType: "Soil Type",
    irrigationSystem: "Irrigation System",
    currentCrop: "Current Crop",
    currentCropOptional: "Current Crop (optional)",
    plantingDate: "Planting Date",
    plantingDateOptional: "Planting Date (optional)",
    updateField: "Update Field",
    registerField: "Register Field",
    cancel: "Cancel",
    deleteConfirm: "Are you sure you want to delete this field?",
    viewRecommendations: "View Recommendations",
    backToFields: "Back to Fields",

    // Soil types
    soilSandy: "Sandy",
    soilClay: "Clay",
    soilHumus: "Humus",
    soilCalcareous: "Calcareous",
    soilMixed: "Mixed",

    // Irrigation types
    irrigationNone: "No irrigation",
    irrigationDrip: "Drip",
    irrigationSprinkler: "Sprinkler",
    irrigationFlood: "Flood",

    // Crop recommendations
    cropRecommendations: "Crop Recommendations",
    basedOnSoilClimate: "Based on your field's soil, climate and irrigation system",
    excellent: "Excellent",
    good: "Good",
    moderate: "Moderate",
    inadequate: "Inadequate",
    water: "Water",
    duration: "Duration",
    bestSeason: "Best season",
    waterLow: "Low",
    waterMedium: "Medium",
    waterHigh: "High",

    // Opportunities
    heavyRain: "Heavy Rain - Great for Planting",
    heavyRainDesc: "Ideal conditions for planting rice, corn or applying organic compost",
    moderateRain: "Moderate Rain",
    moderateRainDesc: "Save water! No need to irrigate today",
    intenseHeat: "Intense Heat",
    intenseHeatDesc: "Ideal for drying harvests or applying pesticides",
    strongWind: "Strong Wind",
    strongWindDesc: "Reinforce plant supports and avoid spraying",
    idealTemp: "Ideal Temperature",
    idealTempDesc: "Perfect conditions for planting vegetables",
    highHumidity: "High Humidity",
    highHumidityDesc: "Fungus risk - monitor your plants closely",

    // Priority
    priorityHigh: "High",
    priorityMedium: "Medium",
    priorityLow: "Low",

    // Months
    january: "January",
    february: "February",
    march: "March",
    april: "April",
    may: "May",
    june: "June",
    july: "July",
    august: "August",
    september: "September",
    october: "October",
    november: "November",
    december: "December",

    // Farm Monitoring
    farmMonitoring: "Farm Monitoring",
    publicFarm: "National Public Farm",
    farmLocation: "Huambo, Angola",
    realTimeMonitoring: "Real-time monitoring with NASA POWER and SMAP data",
    soilData: "Soil Data",
    cropData: "Crop Data",
    climateData: "Climate Data",
    agronomicActions: "Recommended Agronomic Actions",
    soilMoisture: "Soil Moisture",
    soilTemperature: "Soil Temperature",
    cropHealth: "Crop Health",
    cropGrowthStage: "Growth Stage",
    ndvi: "NDVI (Vegetation Index)",
    waterStress: "Water Stress",
    nitrogenLevel: "Nitrogen Level",
    dataSource: "Data Source",
    nasaPower: "NASA POWER",
    nasaSmap: "NASA SMAP",
    lastUpdate: "Last Update",
    recommendations: "Recommendations",
    actionPriority: "Action Priority",
    implementNow: "Implement Now",
    planThisWeek: "Plan This Week",
    monitor: "Monitor",
    soilMoistureLevel: "Soil Moisture Level",
    optimal: "Optimal",
    low: "Low",
    critical: "Critical",
    surfaceMoisture: "Surface Moisture",
    rootZoneMoisture: "Root Zone Moisture",
    days: "Days",
    percentage: "Percentage",
    vegetative: "Vegetative",
    flowering: "Flowering",
    fruiting: "Fruiting",
    harvest: "Harvest",

    // Agricultural Calendar
    calendar: "Calendar",
    agriculturalCalendar: "Agricultural Calendar",
    monthlyActivities: "Monthly Activities",
    basedOnProjections: "Based on NASA data and climate projections",
    currentMonth: "Current Month",
    upcomingActivities: "Upcoming Activities",
    yearOverview: "Year Overview",
    activityType: "Activity Type",
    planting: "Planting",
    harvesting: "Harvesting",
    soilPreparation: "Soil Preparation",
    pestControl: "Pest Control",
    irrigation: "Irrigation",
    fertilization: "Fertilization",
    pruning: "Pruning",
    monitoring: "Monitoring",
    climateProjection: "Climate Projection",
    recommendedCrops: "Recommended Crops",
    expectedRainfall: "Expected Rainfall",
    avgTemperature: "Average Temperature",
    riskLevel: "Risk Level",
    riskLow: "Low",
    riskMedium: "Medium",
    riskHigh: "High",
    activities: "Activities",
    viewDetails: "View Details",

    // Theme toggle translations
    theme: {
      toggle: "Toggle theme",
      light: "Light mode",
      dark: "Dark mode",
    },
  },

  kimbundu: {
    // Navigation
    dashboard: "Painel",
    myFields: "Maxunda Ami",
    climateIntelligence: "Muxima wa Tempo",

    // Dashboard
    todayClimate: "Tempo wa Lelu",
    todayOpportunities: "Mafuku wa Lelu",
    transformClimate: "Kubanga tempo kua kufutisa maxunda",
    history7days: "Mukanda (7 dias)",
    nasaData: "Makutu wa NASA POWER",
    loading: "Kutalula...",
    loadingClimate: "Kutalula makutu wa tempo wa NASA...",
    noOpportunities: "Kima mafuku maxima lelu",
    dataProvidedBy: "Makutu wa NASA POWER API",
    developedFor: "Kubangele akulima wa Angola",

    // Climate metrics
    temperature: "Mukutu",
    precipitation: "Mvula",
    humidity: "Maji",
    wind: "Phepo",
    evapotranspiration: "Kuuma kwa Maji",

    // Fields
    fields: "Maxunda",
    manageFields: "Kubanga maxunda ni milimo",
    newField: "Xunda Xipya",
    noFieldsRegistered: "Kima maxunda",
    startRegistering: "Banga xunda xa kuanza kua tambula mafundixu",
    registerFirstField: "Banga Xunda xa Kuanza",
    editField: "Kubanga Xunda",
    registerNewField: "Banga Xunda Xipya",
    addFieldInfo: "Tula makutu wa xunda kua tambula mafundixu",
    fieldName: "Dizina dia Xunda",
    fieldNamePlaceholder: "Ex: Xunda wa Kaxinde",
    latitude: "Latitude",
    longitude: "Longitude",
    area: "Kibulu",
    areaHectares: "Kibulu (hectares)",
    soilType: "Tipo wa Maxe",
    irrigationSystem: "Sistema wa Maji",
    currentCrop: "Milimo wa Agora",
    currentCropOptional: "Milimo wa Agora (opcional)",
    plantingDate: "Data wa Kubanga",
    plantingDateOptional: "Data wa Kubanga (opcional)",
    updateField: "Kubanga Xunda",
    registerField: "Banga Xunda",
    cancel: "Kufuta",
    deleteConfirm: "Ufuna kufuta xunda exi?",
    viewRecommendations: "Mona Mafundixu",
    backToFields: "Kuvolokela ku Maxunda",

    // Soil types
    soilSandy: "Maxe wa Muxima",
    soilClay: "Maxe wa Dibata",
    soilHumus: "Maxe wa Muxitu",
    soilCalcareous: "Maxe wa Dibwe",
    soilMixed: "Maxe wa Kuhangana",

    // Irrigation types
    irrigationNone: "Kima maji",
    irrigationDrip: "Maji wa Kutonta",
    irrigationSprinkler: "Maji wa Kupuluka",
    irrigationFlood: "Maji wa Kuzala",

    // Crop recommendations
    cropRecommendations: "Mafundixu wa Milimo",
    basedOnSoilClimate: "Kuya ni maxe, tempo ni maji wa xunda",
    excellent: "Maxima",
    good: "Mabote",
    moderate: "Makate",
    inadequate: "Mabi",
    water: "Maji",
    duration: "Tempo",
    bestSeason: "Tempo mabote",
    waterLow: "Maji makuxi",
    waterMedium: "Maji makate",
    waterHigh: "Maji maxima",

    // Opportunities
    heavyRain: "Mvula Maxima - Mabote kua Banga",
    heavyRainDesc: "Tempo mabote kua banga arroz, milho o composto",
    moderateRain: "Mvula Makate",
    moderateRainDesc: "Kufutisa maji! Kima kua tula maji lelu",
    intenseHeat: "Mukutu Maxima",
    intenseHeatDesc: "Mabote kua kuuma milimo o tula pesticida",
    strongWind: "Phepo Maxima",
    strongWindDesc: "Banga suporte wa milimo ni kufuta pulverização",
    idealTemp: "Mukutu Mabote",
    idealTempDesc: "Tempo maxima kua banga hortaliças",
    highHumidity: "Maji Maxima",
    highHumidityDesc: "Risco wa fungos - mona milimo mabote",

    // Priority
    priorityHigh: "Maxima",
    priorityMedium: "Makate",
    priorityLow: "Makuxi",

    // Months
    january: "Muene Mukulu",
    february: "Muene Kaxinde",
    march: "Muene Katatu",
    april: "Muene Kaxinde",
    may: "Muene Katanu",
    june: "Muene Kasamanu",
    july: "Muene Kasambwadi",
    august: "Muene Kanana",
    september: "Muene Kivua",
    october: "Muene Kumi",
    november: "Muene Kumi na Muene",
    december: "Muene Kumi na Kaxinde",

    // Farm Monitoring
    farmMonitoring: "Kutalula Maxunda",
    publicFarm: "Xunda xa Povo",
    farmLocation: "Huambo, Angola",
    realTimeMonitoring: "Kutalula ni makutu wa NASA POWER ni SMAP",
    soilData: "Makutu wa Maxe",
    cropData: "Makutu wa Milimo",
    climateData: "Makutu wa Tempo",
    agronomicActions: "Mafundixu wa Kulima",
    soilMoisture: "Maji wa Maxe",
    soilTemperature: "Mukutu wa Maxe",
    cropHealth: "Saúde wa Milimo",
    cropGrowthStage: "Kukula wa Milimo",
    ndvi: "NDVI (Índice wa Muxitu)",
    waterStress: "Kufuta Maji",
    nitrogenLevel: "Nível wa Nitrogênio",
    dataSource: "Fonte wa Makutu",
    nasaPower: "NASA POWER",
    nasaSmap: "NASA SMAP",
    lastUpdate: "Atualização wa Kima",
    recommendations: "Mafundixu",
    actionPriority: "Prioridade wa Ação",
    implementNow: "Kubanga Agora",
    planThisWeek: "Planejar Semana Eyi",
    monitor: "Kutalula",
    soilMoistureLevel: "Nível wa Maji wa Maxe",
    optimal: "Maxima",
    low: "Makuxi",
    critical: "Crítico",
    surfaceMoisture: "Maji wa Superficie",
    rootZoneMoisture: "Maji wa Zona Radicular",
    days: "Dias",
    percentage: "Porcentagem",
    vegetative: "Vegetativo",
    flowering: "Floração",
    fruiting: "Frutificação",
    harvest: "Colheita",

    // Agricultural Calendar
    calendar: "Kalendário",
    agriculturalCalendar: "Kalendário wa Kulima",
    monthlyActivities: "Mafuku wa Muene",
    basedOnProjections: "Kuya ni makutu wa NASA ni projeções wa tempo",
    currentMonth: "Muene wa Agora",
    upcomingActivities: "Mafuku wa Kima",
    yearOverview: "Visão wa Muhiku",
    activityType: "Tipo wa Mafuku",
    planting: "Kubanga",
    harvesting: "Kukota",
    soilPreparation: "Kubanga Maxe",
    pestControl: "Kufuta Mabixu",
    irrigation: "Maji",
    fertilization: "Kubanga Fertilizante",
    pruning: "Kukuta",
    monitoring: "Kutalula",
    climateProjection: "Projeção wa Tempo",
    recommendedCrops: "Milimo Mafundixu",
    expectedRainfall: "Mvula wa Kufuta",
    avgTemperature: "Mukutu wa Média",
    riskLevel: "Nível wa Risco",
    riskLow: "Makuxi",
    riskMedium: "Makate",
    riskHigh: "Maxima",
    activities: "Mafuku",
    viewDetails: "Mona Detalhes",

    // Theme toggle translations
    theme: {
      toggle: "Kubanga tema",
      light: "Modo wa mwinda",
      dark: "Modo wa dibata",
    },
  },

  umbundu: {
    // Navigation
    dashboard: "Painel",
    myFields: "Otyilima Vyange",
    climateIntelligence: "Otyindji tya Tempo",

    // Dashboard
    todayClimate: "Tempo lya Lelu",
    todayOpportunities: "Ovihalo vya Lelu",
    transformClimate: "Okupangela tempo kwa kufutisa otyilima",
    history7days: "Ovihokololo (7 dias)",
    nasaData: "Ovihokololo vya NASA POWER",
    loading: "Okupangela...",
    loadingClimate: "Okupangela ovihokololo vya tempo vya NASA...",
    noOpportunities: "Kosi ovihalo vyapitilile lelu",
    dataProvidedBy: "Ovihokololo vya NASA POWER API",
    developedFor: "Okupangelela ovalimi va Angola",

    // Climate metrics
    temperature: "Okupisa",
    precipitation: "Ombela",
    humidity: "Omeva",
    wind: "Ombelo",
    evapotranspiration: "Okupisa kwa Omeva",

    // Fields
    fields: "Otyilima",
    manageFields: "Okupangela otyilima ni ovilimo",
    newField: "Otyilima Vyapya",
    noFieldsRegistered: "Kosi otyilima",
    startRegistering: "Pangela otyilima vya kuanza kwa kutambula ovihokololo",
    registerFirstField: "Pangela Otyilima vya Kuanza",
    editField: "Okupangela Otyilima",
    registerNewField: "Pangela Otyilima Vyapya",
    addFieldInfo: "Tula ovihokololo vya otyilima kwa kutambula ovihokololo",
    fieldName: "Evito lya Otyilima",
    fieldNamePlaceholder: "Ex: Otyilima vya Kaxinde",
    latitude: "Latitude",
    longitude: "Longitude",
    area: "Otyilima",
    areaHectares: "Otyilima (hectares)",
    soilType: "Tipo vya Otye",
    irrigationSystem: "Sistema vya Omeva",
    currentCrop: "Ovilimo vya Agora",
    currentCropOptional: "Ovilimo vya Agora (opcional)",
    plantingDate: "Data vya Okupangela",
    plantingDateOptional: "Data vya Okupangela (opcional)",
    updateField: "Okupangela Otyilima",
    registerField: "Pangela Otyilima",
    cancel: "Okupita",
    deleteConfirm: "Ofuna okupita otyilima eyi?",
    viewRecommendations: "Mona Ovihokololo",
    backToFields: "Okupita ku Otyilima",

    // Soil types
    soilSandy: "Otye vya Omuxima",
    soilClay: "Otye vya Olima",
    soilHumus: "Otye vya Omuxitu",
    soilCalcareous: "Otye vya Otyimbwe",
    soilMixed: "Otye vya Okupangana",

    // Irrigation types
    irrigationNone: "Kosi omeva",
    irrigationDrip: "Omeva vya Okupinga",
    irrigationSprinkler: "Omeva vya Okupuluka",
    irrigationFlood: "Omeva vya Okuzala",

    // Crop recommendations
    cropRecommendations: "Ovihokololo vya Ovilimo",
    basedOnSoilClimate: "Okupangela ni otye, tempo ni omeva vya otyilima",
    excellent: "Vyapitilile",
    good: "Vyambone",
    moderate: "Vyakate",
    inadequate: "Vyambi",
    water: "Omeva",
    duration: "Tempo",
    bestSeason: "Tempo vyambone",
    waterLow: "Omeva makuxi",
    waterMedium: "Omeva makate",
    waterHigh: "Omeva maxima",

    // Opportunities
    heavyRain: "Ombela Maxima - Vyambone kwa Pangela",
    heavyRainDesc: "Tempo vyambone kwa pangela arroz, milho o composto",
    moderateRain: "Ombela Makate",
    moderateRainDesc: "Okupita omeva! Kosi kwa tula omeva lelu",
    intenseHeat: "Okupisa Maxima",
    intenseHeatDesc: "Vyambone kwa okupisa ovilimo o tula pesticida",
    strongWind: "Ombelo Maxima",
    strongWindDesc: "Pangela suporte vya ovilimo ni okupita pulverização",
    idealTemp: "Okupisa Vyambone",
    idealTempDesc: "Tempo vyapitilile kwa pangela hortaliças",
    highHumidity: "Omeva Maxima",
    highHumidityDesc: "Risco vya fungos - mona ovilimo vyambone",

    // Priority
    priorityHigh: "Maxima",
    priorityMedium: "Makate",
    priorityLow: "Makuxi",

    // Months
    january: "Muene Mukulu",
    february: "Muene Kaxinde",
    march: "Muene Katatu",
    april: "Muene Kaxinde",
    may: "Muene Katanu",
    june: "Muene Kasamanu",
    july: "Muene Kasambwadi",
    august: "Muene Kanana",
    september: "Muene Kivua",
    october: "Muene Kumi",
    november: "Muene Kumi na Muene",
    december: "Muene Kumi na Kaxinde",

    // Farm Monitoring
    farmMonitoring: "Okupangela Otyilima",
    publicFarm: "Otyilima vya Povo",
    farmLocation: "Huambo, Angola",
    realTimeMonitoring: "Okupangela ni ovihokololo vya NASA POWER ni SMAP",
    soilData: "Ovihokololo vya Otye",
    cropData: "Ovihokololo vya Ovilimo",
    climateData: "Ovihokololo vya Tempo",
    agronomicActions: "Ovihokololo vya Okulima",
    soilMoisture: "Omeva vya Otye",
    soilTemperature: "Okupisa vya Otye",
    cropHealth: "Saúde vya Ovilimo",
    cropGrowthStage: "Okukula vya Ovilimo",
    ndvi: "NDVI (Índice vya Omuxitu)",
    waterStress: "Okupita Omeva",
    nitrogenLevel: "Nível vya Nitrogênio",
    dataSource: "Fonte vya Ovihokololo",
    nasaPower: "NASA POWER",
    nasaSmap: "NASA SMAP",
    lastUpdate: "Atualização vya Kosi",
    recommendations: "Ovihokololo",
    actionPriority: "Prioridade vya Ação",
    implementNow: "Okupangela Agora",
    planThisWeek: "Planejar Semana Eyi",
    monitor: "Okupangela",
    soilMoistureLevel: "Nível vya Omeva vya Otye",
    optimal: "Vyapitilile",
    low: "Makuxi",
    critical: "Crítico",
    surfaceMoisture: "Omeva vya Superficie",
    rootZoneMoisture: "Omeva vya Zona Radicular",
    days: "Dias",
    percentage: "Porcentagem",
    vegetative: "Vegetativo",
    flowering: "Floração",
    fruiting: "Frutificação",
    harvest: "Colheita",

    // Agricultural Calendar
    calendar: "Kalendário",
    agriculturalCalendar: "Kalendário vya Okulima",
    monthlyActivities: "Ovihalo vya Muene",
    basedOnProjections: "Okupangela ni ovihokololo vya NASA ni projeções vya tempo",
    currentMonth: "Muene vya Agora",
    upcomingActivities: "Ovihalo vya Kosi",
    yearOverview: "Visão vya Muhiku",
    activityType: "Tipo vya Ovihalo",
    planting: "Okupangela",
    harvesting: "Okukota",
    soilPreparation: "Okupangela Otye",
    pestControl: "Okupita Mabixu",
    irrigation: "Omeva",
    fertilization: "Okupangela Fertilizante",
    pruning: "Okukuta",
    monitoring: "Okupangela",
    climateProjection: "Projeção vya Tempo",
    recommendedCrops: "Ovilimo Ovihokololo",
    expectedRainfall: "Ombela vya Okupita",
    avgTemperature: "Okupisa vya Média",
    riskLevel: "Nível vya Risco",
    riskLow: "Makuxi",
    riskMedium: "Makate",
    riskHigh: "Maxima",
    activities: "Ovihalo",
    viewDetails: "Mona Detalhes",

    // Theme toggle translations
    theme: {
      toggle: "Okupangela tema",
      light: "Modo vya mwinda",
      dark: "Modo vya dibata",
    },
  },

  kikongo: {
    // Navigation
    dashboard: "Painel",
    myFields: "Minda Miame",
    climateIntelligence: "Nzayilu ya Tempo",

    // Dashboard
    todayClimate: "Tempo ya Lelo",
    todayOpportunities: "Mafuku ma Lelo",
    transformClimate: "Kubanga tempo kwa kufutisa minda",
    history7days: "Makanda (7 dias)",
    nasaData: "Makanda ma NASA POWER",
    loading: "Kutalula...",
    loadingClimate: "Kutalula makanda ma tempo ma NASA...",
    noOpportunities: "Kaka mafuku manene lelo",
    dataProvidedBy: "Makanda ma NASA POWER API",
    developedFor: "Kubangele bakulima ba Angola",

    // Climate metrics
    temperature: "Mukutu",
    precipitation: "Mvula",
    humidity: "Maji",
    wind: "Phepho",
    evapotranspiration: "Kuuma kwa Maji",

    // Fields
    fields: "Minda",
    manageFields: "Kubanga minda ni milimo",
    newField: "Munda Mupya",
    noFieldsRegistered: "Kaka minda",
    startRegistering: "Banga munda wa kuanza kwa tambula mafundisu",
    registerFirstField: "Banga Munda wa Kuanza",
    editField: "Kubanga Munda",
    registerNewField: "Banga Munda Mupya",
    addFieldInfo: "Tula makanda ma munda kwa tambula mafundisu",
    fieldName: "Nkumbu ya Munda",
    fieldNamePlaceholder: "Ex: Munda wa Kaxinde",
    latitude: "Latitude",
    longitude: "Longitude",
    area: "Kibulu",
    areaHectares: "Kibulu (hectares)",
    soilType: "Tipo ya Ntoto",
    irrigationSystem: "Sistema ya Maji",
    currentCrop: "Milimo ya Lelo",
    currentCropOptional: "Milimo ya Lelo (opcional)",
    plantingDate: "Data ya Kubanga",
    plantingDateOptional: "Data ya Kubanga (opcional)",
    updateField: "Kubanga Munda",
    registerField: "Banga Munda",
    cancel: "Kufuta",
    deleteConfirm: "Ufuna kufuta munda yayi?",
    viewRecommendations: "Mona Mafundisu",
    backToFields: "Kuvolokela ku Minda",

    // Soil types
    soilSandy: "Ntoto ya Nzenza",
    soilClay: "Ntoto ya Dibata",
    soilHumus: "Ntoto ya Nfinda",
    soilCalcareous: "Ntoto ya Dibwe",
    soilMixed: "Ntoto ya Kuhangana",

    // Irrigation types
    irrigationNone: "Kaka maji",
    irrigationDrip: "Maji ma Kutonta",
    irrigationSprinkler: "Maji ma Kupuluka",
    irrigationFlood: "Maji ma Kuzala",

    // Crop recommendations
    cropRecommendations: "Mafundisu ma Milimo",
    basedOnSoilClimate: "Kuya ni ntoto, tempo ni maji ma munda",
    excellent: "Manene",
    good: "Mambote",
    moderate: "Makate",
    inadequate: "Mambi",
    water: "Maji",
    duration: "Tempo",
    bestSeason: "Tempo mambote",
    waterLow: "Maji makuxi",
    waterMedium: "Maji makate",
    waterHigh: "Maji manene",

    // Opportunities
    heavyRain: "Mvula Manene - Mambote kwa Banga",
    heavyRainDesc: "Tempo mambote kwa banga arroz, milho o composto",
    moderateRain: "Mvula Makate",
    moderateRainDesc: "Kufutisa maji! Kaka kwa tula maji lelo",
    intenseHeat: "Mukutu Manene",
    intenseHeatDesc: "Mambote kwa kuuma milimo o tula pesticida",
    strongWind: "Phepho Manene",
    strongWindDesc: "Banga suporte ya milimo ni kufuta pulverização",
    idealTemp: "Mukutu Mambote",
    idealTempDesc: "Tempo manene kwa banga hortaliças",
    highHumidity: "Maji Manene",
    highHumidityDesc: "Risco ya fungos - mona milimo mambote",

    // Priority
    priorityHigh: "Manene",
    priorityMedium: "Makate",
    priorityLow: "Makuxi",

    // Months
    january: "Muene Mukulu",
    february: "Muene Kaxinde",
    march: "Muene Katatu",
    april: "Muene Kaxinde",
    may: "Muene Katanu",
    june: "Muene Kasamanu",
    july: "Muene Kasambwadi",
    august: "Muene Kanana",
    september: "Muene Kivua",
    october: "Muene Kumi",
    november: "Muene Kumi na Muene",
    december: "Muene Kumi na Kaxinde",

    // Farm Monitoring
    farmMonitoring: "Kutalula Minda",
    publicFarm: "Munda wa Povo",
    farmLocation: "Huambo, Angola",
    realTimeMonitoring: "Kutalula ni makanda ma NASA POWER ni SMAP",
    soilData: "Makanda ma Ntoto",
    cropData: "Makanda ma Milimo",
    climateData: "Makanda ma Tempo",
    agronomicActions: "Mafundisu ma Kulima",
    soilMoisture: "Maji ma Ntoto",
    soilTemperature: "Mukutu wa Ntoto",
    cropHealth: "Saúde ya Milimo",
    cropGrowthStage: "Kukula ya Milimo",
    ndvi: "NDVI (Índice ya Nfinda)",
    waterStress: "Kufuta Maji",
    nitrogenLevel: "Nível ya Nitrogênio",
    dataSource: "Fonte ya Makanda",
    nasaPower: "NASA POWER",
    nasaSmap: "NASA SMAP",
    lastUpdate: "Atualização ya Kaka",
    recommendations: "Mafundisu",
    actionPriority: "Prioridade ya Ação",
    implementNow: "Kubanga Lelo",
    planThisWeek: "Planejar Semana Yayi",
    monitor: "Kutalula",
    soilMoistureLevel: "Nível ya Maji ma Ntoto",
    optimal: "Manene",
    low: "Makuxi",
    critical: "Crítico",
    surfaceMoisture: "Maji ma Superficie",
    rootZoneMoisture: "Maji ma Zona Radicular",
    days: "Dias",
    percentage: "Porcentagem",
    vegetative: "Vegetativo",
    flowering: "Floração",
    fruiting: "Frutificação",
    harvest: "Colheita",

    // Agricultural Calendar
    calendar: "Kalendário",
    agriculturalCalendar: "Kalendário ya Kulima",
    monthlyActivities: "Mafuku ma Muene",
    basedOnProjections: "Kuya ni makanda ma NASA ni projeções ya tempo",
    currentMonth: "Muene ya Lelo",
    upcomingActivities: "Mafuku ma Kaka",
    yearOverview: "Visão ya Muhiku",
    activityType: "Tipo ya Mafuku",
    planting: "Kubanga",
    harvesting: "Kukota",
    soilPreparation: "Kubanga Ntoto",
    pestControl: "Kufuta Mabixu",
    irrigation: "Maji",
    fertilization: "Kubanga Fertilizante",
    pruning: "Kukuta",
    monitoring: "Kutalula",
    climateProjection: "Projeção ya Tempo",
    recommendedCrops: "Milimo Mafundisu",
    expectedRainfall: "Mvula ya Kufuta",
    avgTemperature: "Mukutu ya Média",
    riskLevel: "Nível ya Risco",
    riskLow: "Makuxi",
    riskMedium: "Makate",
    riskHigh: "Manene",
    activities: "Mafuku",
    viewDetails: "Mona Detalhes",

    // Theme toggle translations
    theme: {
      toggle: "Kubanga tema",
      light: "Modo ya mwinda",
      dark: "Modo ya dibata",
    },
  },
}
