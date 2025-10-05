export interface MonthActivity {
  id: string
  type:
    | "planting"
    | "harvesting"
    | "soilPreparation"
    | "pestControl"
    | "irrigation"
    | "fertilization"
    | "pruning"
    | "monitoring"
  description: {
    pt: string
    en: string
    kimbundu: string
    umbundu: string
    kikongo: string
  }
  priority: "high" | "medium" | "low"
}

export interface MonthData {
  month: number
  climateProjection: {
    rainfall: number // mm
    temperature: number // °C
    riskLevel: "low" | "medium" | "high"
  }
  recommendedCrops: string[]
  activities: MonthActivity[]
}

// Agricultural calendar data for Angola based on climate patterns
export const agriculturalCalendar: MonthData[] = [
  {
    month: 1, // January - Peak rainy season
    climateProjection: {
      rainfall: 180,
      temperature: 24,
      riskLevel: "low",
    },
    recommendedCrops: ["Milho", "Feijão", "Mandioca", "Arroz"],
    activities: [
      {
        id: "jan-1",
        type: "planting",
        description: {
          pt: "Plantar milho e feijão aproveitando as chuvas intensas",
          en: "Plant corn and beans taking advantage of heavy rains",
          kimbundu: "Banga milho ni feijão kuya ni mvula maxima",
          umbundu: "Pangela milho ni feijão okupangela ni ombela manene",
          kikongo: "Banga milho ni feijão kuya ni mvula manene",
        },
        priority: "high",
      },
      {
        id: "jan-2",
        type: "soilPreparation",
        description: {
          pt: "Preparar canteiros para hortaliças com composto orgânico",
          en: "Prepare vegetable beds with organic compost",
          kimbundu: "Banga maxe kua hortaliças ni composto orgânico",
          umbundu: "Pangela otye kwa hortaliças ni composto orgânico",
          kikongo: "Banga ntoto kwa hortaliças ni composto orgânico",
        },
        priority: "medium",
      },
      {
        id: "jan-3",
        type: "monitoring",
        description: {
          pt: "Monitorar drenagem dos campos para evitar alagamento",
          en: "Monitor field drainage to prevent waterlogging",
          kimbundu: "Talula drenagem wa maxunda kua kufuta alagamento",
          umbundu: "Pangela drenagem vya otyilima kwa okupita alagamento",
          kikongo: "Talula drenagem ya minda kwa kufuta alagamento",
        },
        priority: "high",
      },
    ],
  },
  {
    month: 2, // February - Rainy season continues
    climateProjection: {
      rainfall: 160,
      temperature: 25,
      riskLevel: "low",
    },
    recommendedCrops: ["Batata-doce", "Amendoim", "Tomate"],
    activities: [
      {
        id: "feb-1",
        type: "planting",
        description: {
          pt: "Última oportunidade para plantar batata-doce e amendoim",
          en: "Last opportunity to plant sweet potato and peanuts",
          kimbundu: "Kima mafuku kua banga batata-doce ni amendoim",
          umbundu: "Kosi ovihalo kwa pangela batata-doce ni amendoim",
          kikongo: "Kaka mafuku kwa banga batata-doce ni amendoim",
        },
        priority: "high",
      },
      {
        id: "feb-2",
        type: "fertilization",
        description: {
          pt: "Aplicar fertilizante nitrogenado nas culturas de milho",
          en: "Apply nitrogen fertilizer to corn crops",
          kimbundu: "Tula fertilizante nitrogenado ku milho",
          umbundu: "Tula fertilizante nitrogenado ku milho",
          kikongo: "Tula fertilizante nitrogenado ku milho",
        },
        priority: "medium",
      },
      {
        id: "feb-3",
        type: "pestControl",
        description: {
          pt: "Controlar pragas e doenças devido à alta umidade",
          en: "Control pests and diseases due to high humidity",
          kimbundu: "Futa mabixu ni doenças kuya ni maji maxima",
          umbundu: "Pita mabixu ni doenças okupangela ni omeva manene",
          kikongo: "Futa mabixu ni doenças kuya ni maji manene",
        },
        priority: "high",
      },
    ],
  },
  {
    month: 3, // March - End of rainy season
    climateProjection: {
      rainfall: 120,
      temperature: 25,
      riskLevel: "low",
    },
    recommendedCrops: ["Hortaliças", "Couve", "Alface"],
    activities: [
      {
        id: "mar-1",
        type: "planting",
        description: {
          pt: "Plantar hortaliças de ciclo curto (couve, alface, espinafre)",
          en: "Plant short-cycle vegetables (kale, lettuce, spinach)",
          kimbundu: "Banga hortaliças wa tempo makuxi (couve, alface, espinafre)",
          umbundu: "Pangela hortaliças vya tempo makuxi (couve, alface, espinafre)",
          kikongo: "Banga hortaliças ya tempo makuxi (couve, alface, espinafre)",
        },
        priority: "medium",
      },
      {
        id: "mar-2",
        type: "monitoring",
        description: {
          pt: "Monitorar desenvolvimento das culturas plantadas em janeiro",
          en: "Monitor development of crops planted in January",
          kimbundu: "Talula kukula wa milimo bangele ku janeiro",
          umbundu: "Pangela okukula vya ovilimo pangelele ku janeiro",
          kikongo: "Talula kukula ya milimo bangele ku janeiro",
        },
        priority: "medium",
      },
      {
        id: "mar-3",
        type: "irrigation",
        description: {
          pt: "Preparar sistema de irrigação para a estação seca",
          en: "Prepare irrigation system for dry season",
          kimbundu: "Banga sistema wa maji kua tempo wa kufuta mvula",
          umbundu: "Pangela sistema vya omeva kwa tempo vya okupita ombela",
          kikongo: "Banga sistema ya maji kwa tempo ya kufuta mvula",
        },
        priority: "high",
      },
    ],
  },
  {
    month: 4, // April - Transition to dry season
    climateProjection: {
      rainfall: 60,
      temperature: 24,
      riskLevel: "medium",
    },
    recommendedCrops: ["Mandioca", "Batata"],
    activities: [
      {
        id: "apr-1",
        type: "harvesting",
        description: {
          pt: "Colher milho e feijão plantados em janeiro/fevereiro",
          en: "Harvest corn and beans planted in January/February",
          kimbundu: "Kota milho ni feijão bangele ku janeiro/fevereiro",
          umbundu: "Kota milho ni feijão pangelele ku janeiro/fevereiro",
          kikongo: "Kota milho ni feijão bangele ku janeiro/fevereiro",
        },
        priority: "high",
      },
      {
        id: "apr-2",
        type: "irrigation",
        description: {
          pt: "Iniciar irrigação regular das culturas estabelecidas",
          en: "Start regular irrigation of established crops",
          kimbundu: "Kuanza maji wa milimo bangele",
          umbundu: "Kuanza omeva vya ovilimo pangelele",
          kikongo: "Kuanza maji ya milimo bangele",
        },
        priority: "high",
      },
      {
        id: "apr-3",
        type: "soilPreparation",
        description: {
          pt: "Preparar solo para plantio de culturas de inverno",
          en: "Prepare soil for winter crop planting",
          kimbundu: "Banga maxe kua milimo wa inverno",
          umbundu: "Pangela otye kwa ovilimo vya inverno",
          kikongo: "Banga ntoto kwa milimo ya inverno",
        },
        priority: "medium",
      },
    ],
  },
  {
    month: 5, // May - Dry season begins
    climateProjection: {
      rainfall: 10,
      temperature: 22,
      riskLevel: "medium",
    },
    recommendedCrops: ["Cebola", "Alho", "Cenoura"],
    activities: [
      {
        id: "may-1",
        type: "planting",
        description: {
          pt: "Plantar cebola, alho e cenoura com irrigação garantida",
          en: "Plant onion, garlic and carrot with guaranteed irrigation",
          kimbundu: "Banga cebola, alho ni cenoura ni maji garantido",
          umbundu: "Pangela cebola, alho ni cenoura ni omeva garantido",
          kikongo: "Banga cebola, alho ni cenoura ni maji garantido",
        },
        priority: "medium",
      },
      {
        id: "may-2",
        type: "irrigation",
        description: {
          pt: "Aumentar frequência de irrigação devido à seca",
          en: "Increase irrigation frequency due to drought",
          kimbundu: "Tula maji maxima kuya ni kufuta mvula",
          umbundu: "Tula omeva manene okupangela ni okupita ombela",
          kikongo: "Tula maji manene kuya ni kufuta mvula",
        },
        priority: "high",
      },
      {
        id: "may-3",
        type: "harvesting",
        description: {
          pt: "Colher batata-doce e amendoim plantados em fevereiro",
          en: "Harvest sweet potato and peanuts planted in February",
          kimbundu: "Kota batata-doce ni amendoim bangele ku fevereiro",
          umbundu: "Kota batata-doce ni amendoim pangelele ku fevereiro",
          kikongo: "Kota batata-doce ni amendoim bangele ku fevereiro",
        },
        priority: "high",
      },
    ],
  },
  {
    month: 6, // June - Peak dry season
    climateProjection: {
      rainfall: 0,
      temperature: 20,
      riskLevel: "high",
    },
    recommendedCrops: ["Hortaliças irrigadas"],
    activities: [
      {
        id: "jun-1",
        type: "irrigation",
        description: {
          pt: "Manter irrigação diária - período mais seco do ano",
          en: "Maintain daily irrigation - driest period of the year",
          kimbundu: "Tula maji wa dia - tempo wa kufuta mvula maxima",
          umbundu: "Tula omeva vya dia - tempo vya okupita ombela manene",
          kikongo: "Tula maji ya dia - tempo ya kufuta mvula manene",
        },
        priority: "high",
      },
      {
        id: "jun-2",
        type: "soilPreparation",
        description: {
          pt: "Aplicar cobertura morta para conservar umidade do solo",
          en: "Apply mulch to conserve soil moisture",
          kimbundu: "Tula cobertura kua kufutisa maji wa maxe",
          umbundu: "Tula cobertura kwa okupitisa omeva vya otye",
          kikongo: "Tula cobertura kwa kufutisa maji ya ntoto",
        },
        priority: "high",
      },
      {
        id: "jun-3",
        type: "monitoring",
        description: {
          pt: "Monitorar estresse hídrico nas plantas",
          en: "Monitor water stress in plants",
          kimbundu: "Talula kufuta maji ku milimo",
          umbundu: "Pangela okupita omeva ku ovilimo",
          kikongo: "Talula kufuta maji ku milimo",
        },
        priority: "high",
      },
    ],
  },
  {
    month: 7, // July - Dry season continues
    climateProjection: {
      rainfall: 0,
      temperature: 19,
      riskLevel: "high",
    },
    recommendedCrops: ["Culturas irrigadas"],
    activities: [
      {
        id: "jul-1",
        type: "irrigation",
        description: {
          pt: "Continuar irrigação intensiva de todas as culturas",
          en: "Continue intensive irrigation of all crops",
          kimbundu: "Tula maji maxima ku milimo yonso",
          umbundu: "Tula omeva manene ku ovilimo vyonso",
          kikongo: "Tula maji manene ku milimo yonso",
        },
        priority: "high",
      },
      {
        id: "jul-2",
        type: "harvesting",
        description: {
          pt: "Colher hortaliças plantadas em março/abril",
          en: "Harvest vegetables planted in March/April",
          kimbundu: "Kota hortaliças bangele ku março/abril",
          umbundu: "Kota hortaliças pangelele ku março/abril",
          kikongo: "Kota hortaliças bangele ku março/abril",
        },
        priority: "medium",
      },
      {
        id: "jul-3",
        type: "soilPreparation",
        description: {
          pt: "Preparar campos para a próxima estação chuvosa",
          en: "Prepare fields for the next rainy season",
          kimbundu: "Banga maxunda kua tempo wa mvula",
          umbundu: "Pangela otyilima kwa tempo vya ombela",
          kikongo: "Banga minda kwa tempo ya mvula",
        },
        priority: "low",
      },
    ],
  },
  {
    month: 8, // August - End of dry season
    climateProjection: {
      rainfall: 5,
      temperature: 21,
      riskLevel: "high",
    },
    recommendedCrops: ["Preparação para plantio"],
    activities: [
      {
        id: "aug-1",
        type: "soilPreparation",
        description: {
          pt: "Arar e preparar solo para plantio da estação chuvosa",
          en: "Plow and prepare soil for rainy season planting",
          kimbundu: "Banga maxe kua milimo wa tempo wa mvula",
          umbundu: "Pangela otye kwa ovilimo vya tempo vya ombela",
          kikongo: "Banga ntoto kwa milimo ya tempo ya mvula",
        },
        priority: "high",
      },
      {
        id: "aug-2",
        type: "fertilization",
        description: {
          pt: "Aplicar calcário e fertilizantes de base no solo",
          en: "Apply lime and base fertilizers to soil",
          kimbundu: "Tula calcário ni fertilizantes ku maxe",
          umbundu: "Tula calcário ni fertilizantes ku otye",
          kikongo: "Tula calcário ni fertilizantes ku ntoto",
        },
        priority: "high",
      },
      {
        id: "aug-3",
        type: "irrigation",
        description: {
          pt: "Manter irrigação até início das chuvas",
          en: "Maintain irrigation until rains begin",
          kimbundu: "Tula maji até kuanza wa mvula",
          umbundu: "Tula omeva até kuanza vya ombela",
          kikongo: "Tula maji até kuanza ya mvula",
        },
        priority: "high",
      },
    ],
  },
  {
    month: 9, // September - Transition to rainy season
    climateProjection: {
      rainfall: 30,
      temperature: 23,
      riskLevel: "medium",
    },
    recommendedCrops: ["Milho precoce", "Feijão"],
    activities: [
      {
        id: "sep-1",
        type: "planting",
        description: {
          pt: "Plantar milho precoce com as primeiras chuvas",
          en: "Plant early corn with first rains",
          kimbundu: "Banga milho wa kuanza ni mvula wa kuanza",
          umbundu: "Pangela milho vya kuanza ni ombela vya kuanza",
          kikongo: "Banga milho ya kuanza ni mvula ya kuanza",
        },
        priority: "high",
      },
      {
        id: "sep-2",
        type: "monitoring",
        description: {
          pt: "Monitorar previsão de chuvas para planejar plantio",
          en: "Monitor rain forecast to plan planting",
          kimbundu: "Talula previsão wa mvula kua banga milimo",
          umbundu: "Pangela previsão vya ombela kwa pangela ovilimo",
          kikongo: "Talula previsão ya mvula kwa banga milimo",
        },
        priority: "high",
      },
      {
        id: "sep-3",
        type: "pestControl",
        description: {
          pt: "Preparar estratégias de controle de pragas",
          en: "Prepare pest control strategies",
          kimbundu: "Banga estratégias wa kufuta mabixu",
          umbundu: "Pangela estratégias vya okupita mabixu",
          kikongo: "Banga estratégias ya kufuta mabixu",
        },
        priority: "medium",
      },
    ],
  },
  {
    month: 10, // October - Rainy season begins
    climateProjection: {
      rainfall: 80,
      temperature: 24,
      riskLevel: "low",
    },
    recommendedCrops: ["Milho", "Feijão", "Arroz", "Mandioca"],
    activities: [
      {
        id: "oct-1",
        type: "planting",
        description: {
          pt: "Plantio intensivo de milho, feijão e arroz",
          en: "Intensive planting of corn, beans and rice",
          kimbundu: "Banga maxima wa milho, feijão ni arroz",
          umbundu: "Pangela manene vya milho, feijão ni arroz",
          kikongo: "Banga manene ya milho, feijão ni arroz",
        },
        priority: "high",
      },
      {
        id: "oct-2",
        type: "fertilization",
        description: {
          pt: "Aplicar fertilizante de plantio nas culturas",
          en: "Apply planting fertilizer to crops",
          kimbundu: "Tula fertilizante wa kubanga ku milimo",
          umbundu: "Tula fertilizante vya okupangela ku ovilimo",
          kikongo: "Tula fertilizante ya kubanga ku milimo",
        },
        priority: "high",
      },
      {
        id: "oct-3",
        type: "monitoring",
        description: {
          pt: "Monitorar germinação e emergência das plantas",
          en: "Monitor germination and plant emergence",
          kimbundu: "Talula germinação ni emergência wa milimo",
          umbundu: "Pangela germinação ni emergência vya ovilimo",
          kikongo: "Talula germinação ni emergência ya milimo",
        },
        priority: "medium",
      },
    ],
  },
  {
    month: 11, // November - Rainy season
    climateProjection: {
      rainfall: 140,
      temperature: 25,
      riskLevel: "low",
    },
    recommendedCrops: ["Hortaliças", "Tomate", "Pimentão"],
    activities: [
      {
        id: "nov-1",
        type: "planting",
        description: {
          pt: "Plantar hortaliças e culturas de ciclo médio",
          en: "Plant vegetables and medium-cycle crops",
          kimbundu: "Banga hortaliças ni milimo wa tempo makate",
          umbundu: "Pangela hortaliças ni ovilimo vya tempo makate",
          kikongo: "Banga hortaliças ni milimo ya tempo makate",
        },
        priority: "medium",
      },
      {
        id: "nov-2",
        type: "pestControl",
        description: {
          pt: "Controlar pragas e doenças nas culturas jovens",
          en: "Control pests and diseases in young crops",
          kimbundu: "Futa mabixu ni doenças ku milimo wa kuanza",
          umbundu: "Pita mabixu ni doenças ku ovilimo vya kuanza",
          kikongo: "Futa mabixu ni doenças ku milimo ya kuanza",
        },
        priority: "high",
      },
      {
        id: "nov-3",
        type: "fertilization",
        description: {
          pt: "Aplicar fertilizante de cobertura no milho",
          en: "Apply top-dressing fertilizer to corn",
          kimbundu: "Tula fertilizante wa cobertura ku milho",
          umbundu: "Tula fertilizante vya cobertura ku milho",
          kikongo: "Tula fertilizante ya cobertura ku milho",
        },
        priority: "high",
      },
    ],
  },
  {
    month: 12, // December - Peak rainy season
    climateProjection: {
      rainfall: 170,
      temperature: 24,
      riskLevel: "low",
    },
    recommendedCrops: ["Arroz", "Mandioca"],
    activities: [
      {
        id: "dec-1",
        type: "planting",
        description: {
          pt: "Última oportunidade para plantar arroz e mandioca",
          en: "Last opportunity to plant rice and cassava",
          kimbundu: "Kima mafuku kua banga arroz ni mandioca",
          umbundu: "Kosi ovihalo kwa pangela arroz ni mandioca",
          kikongo: "Kaka mafuku kwa banga arroz ni mandioca",
        },
        priority: "medium",
      },
      {
        id: "dec-2",
        type: "monitoring",
        description: {
          pt: "Monitorar desenvolvimento das culturas plantadas em outubro",
          en: "Monitor development of crops planted in October",
          kimbundu: "Talula kukula wa milimo bangele ku outubro",
          umbundu: "Pangela okukula vya ovilimo pangelele ku outubro",
          kikongo: "Talula kukula ya milimo bangele ku outubro",
        },
        priority: "medium",
      },
      {
        id: "dec-3",
        type: "pestControl",
        description: {
          pt: "Intensificar controle de pragas devido à umidade alta",
          en: "Intensify pest control due to high humidity",
          kimbundu: "Tula kufuta mabixu maxima kuya ni maji maxima",
          umbundu: "Tula okupita mabixu manene okupangela ni omeva manene",
          kikongo: "Tula kufuta mabixu manene kuya ni maji manene",
        },
        priority: "high",
      },
    ],
  },
]

export function getCurrentMonth(): number {
  return new Date().getMonth() + 1
}

export function getMonthData(month: number): MonthData | undefined {
  return agriculturalCalendar.find((m) => m.month === month)
}
