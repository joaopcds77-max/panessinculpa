import { Ebook, VideoLesson, VideoModule } from '../types';

export const EBOOKS_DATA: Ebook[] = [
  {
    id: 'ebook-1',
    title: 'Guía de Harinas y Sustitutos Sin Gluten',
    subtitle: 'Aprende a combinar harinas de almendra, coco, yuca y arroz con aglutinantes naturales.',
    driveEmbedUrl: 'https://drive.google.com/file/d/1D9ZwdBVSr12FrlVSq3dnFVK8-xA4qKBP/preview',
    driveViewUrl: 'https://drive.google.com/file/d/1D9ZwdBVSr12FrlVSq3dnFVK8-xA4qKBP/view?usp=sharing',
    downloadUrl: 'https://drive.google.com/file/d/1D9ZwdBVSr12FrlVSq3dnFVK8-xA4qKBP/view?usp=sharing',
    pagesCount: 24,
    badge: 'Guía Teórica',
    description: 'Manual completo para entender la química de las harinas alternativas, cómo sustituir el trigo de forma exacta y lograr la hidratación perfecta en cada masa.'
  },
  {
    id: 'ebook-2',
    title: 'Recetario Maestro: Panes Dulces y Salados',
    subtitle: 'Fórmulas exactas paso a paso para panes esponjosos, bolillos y conchas saludables.',
    driveEmbedUrl: 'https://drive.google.com/file/d/1ecd220RiySkLNuwt_hfga8_gRLga0t_F/preview',
    driveViewUrl: 'https://drive.google.com/file/d/1ecd220RiySkLNuwt_hfga8_gRLga0t_F/view?usp=sharing',
    downloadUrl: 'https://drive.google.com/file/d/1ecd220RiySkLNuwt_hfga8_gRLga0t_F/view?usp=sharing',
    pagesCount: 42,
    badge: 'Recetario Oficial',
    description: 'Colección ilustrada con ingredientes en gramos, tiempos de amasado, temperaturas de horneado y sustituciones sin leche ni azúcar refinada.'
  },
  {
    id: 'ebook-3',
    title: 'Técnicas de Fermentación y Horneado Perfecto',
    subtitle: 'Secretos para lograr miga húmeda, migajón abierto y cortes de miga profesional.',
    driveEmbedUrl: 'https://drive.google.com/file/d/1y-WO8i_FOsyB2Ra6BkIXlHbs4N7xWWea/preview',
    driveViewUrl: 'https://drive.google.com/file/d/1y-WO8i_FOsyB2Ra6BkIXlHbs4N7xWWea/view?usp=sharing',
    downloadUrl: 'https://drive.google.com/file/d/1y-WO8i_FOsyB2Ra6BkIXlHbs4N7xWWea/view?usp=sharing',
    pagesCount: 18,
    badge: 'Manual Técnico',
    description: 'Guía práctica para manejar leudantes naturales, temperaturas de horno casero y conservación óptima sin conservadores artificiales.'
  }
];

export const MODULES_DATA: VideoModule[] = [
  {
    id: 'mod-1',
    title: 'Módulo 1: Fundamentos e Insumos Saludables',
    description: 'Comprende las bases de la panadería sin gluten, sin lácteos y sin azúcar refinado.',
    iconName: 'Wheat',
    videoCount: 6
  },
  {
    id: 'mod-2',
    title: 'Módulo 2: Panes Artesanales y de Molde',
    description: 'Recetas saladas para el día a día: bolillos, teleras, baguettes y pan de molde esponjoso.',
    iconName: 'Bread',
    videoCount: 6
  },
  {
    id: 'mod-3',
    title: 'Módulo 3: Pan Dulce Tradicional y Repostería',
    description: 'Disfruta de las conchas mexicanas, bisquets, roles y panqués sin remordimientos.',
    iconName: 'Cake',
    videoCount: 6
  },
  {
    id: 'mod-4',
    title: 'Módulo 4: Técnicas Avanzadas y Solución de Problemas',
    description: 'Perfecciona tu miga, masa madre sin gluten, congelación y trucos de horneado.',
    iconName: 'Flame',
    videoCount: 5
  }
];

export const VIDEOS_DATA: VideoLesson[] = [
  // Módulo 1: Fundamentos (6 videos)
  {
    id: 'vid-1',
    youtubeId: 'O71M95BqOiw',
    title: 'Lección 1: Introducción a la Panadería Sin Gluten y Sin Lácteos',
    description: 'Conoce la filosofía de "Panes Sin Culpa", el comportamiento de las masas sin gluten y los utensilios básicos que necesitas en tu cocina.',
    duration: '12 min',
    moduleCategoryId: 'mod-1',
    moduleTitle: 'Módulo 1: Fundamentos e Insumos Saludables',
    order: 1,
    tags: ['Fundamentos', 'Utensilios', 'Principios']
  },
  {
    id: 'vid-2',
    youtubeId: 'rBQUqQ2q0DM',
    title: 'Lección 2: Aglutinantes Naturales: Chía, Lino y Psyllium Husk',
    description: 'Aprende cómo reemplazar la elasticidad del gluten utilizando gomas y mucílagos naturales para que tus panes no se desmoronen.',
    duration: '15 min',
    moduleCategoryId: 'mod-1',
    moduleTitle: 'Módulo 1: Fundamentos e Insumos Saludables',
    order: 2,
    tags: ['Psyllium', 'Elasticidad', 'Técnica']
  },
  {
    id: 'vid-3',
    youtubeId: 'W0YLzSqhX6c',
    title: 'Lección 3: Mezclas Base de Harinas: Almendra, Coco y Yuca',
    description: 'Descubre las proporciones exactas para crear tu propia mezcla de harinas saludables en casa sin depender de mezclas comerciales procesadas.',
    duration: '18 min',
    moduleCategoryId: 'mod-1',
    moduleTitle: 'Módulo 1: Fundamentos e Insumos Saludables',
    order: 3,
    tags: ['Harinas', 'Mezclas Base', 'Nutrición']
  },
  {
    id: 'vid-4',
    youtubeId: 'k_52obZZYWU',
    title: 'Lección 4: Sustitutos Saludables de Azúcar y Leche',
    description: 'Opciones de endulzantes de bajo índice glucémico (fruto del monje, eritritol) y leches vegetales ideales para panificación horneada.',
    duration: '14 min',
    moduleCategoryId: 'mod-1',
    moduleTitle: 'Módulo 1: Fundamentos e Insumos Saludables',
    order: 4,
    tags: ['Sin Azúcar', 'Sin Leche', 'Ingredientes']
  },
  {
    id: 'vid-5',
    youtubeId: 'C01K0tGSj00',
    title: 'Lección 5: Los 5 Errores Más Comunes al Hornear Sin Gluten',
    description: 'Evita masas apelmazadas, panes hundidos o secos analizando las fallas frecuentes y cómo corregirlas antes de hornear.',
    duration: '16 min',
    moduleCategoryId: 'mod-1',
    moduleTitle: 'Módulo 1: Fundamentos e Insumos Saludables',
    order: 5,
    tags: ['Tips', 'Errores', 'Soluciones']
  },
  {
    id: 'vid-6',
    youtubeId: 'xy-GCVOsidA',
    title: 'Lección 6: Importancia del Pesaje en Gramos e Hidratación',
    description: 'Por qué medir con báscula gramera es fundamental para lograr la textura perfecta e hidratar adecuadamente las harinas absorventes.',
    duration: '11 min',
    moduleCategoryId: 'mod-1',
    moduleTitle: 'Módulo 1: Fundamentos e Insumos Saludables',
    order: 6,
    tags: ['Medidas', 'Gramera', 'Precisión']
  },

  // Módulo 2: Panes Artesanales (6 videos)
  {
    id: 'vid-7',
    youtubeId: 'Y7dIOCfYa2I',
    title: 'Lección 7: Pan de Molde Exponjoso Tipo Sandwich',
    description: 'Paso a paso para lograr un pan de molde suave, cortable en rebanadas finas sin romperse, ideal para sándwiches diarios.',
    duration: '22 min',
    moduleCategoryId: 'mod-2',
    moduleTitle: 'Módulo 2: Panes Artesanales y de Molde',
    order: 7,
    tags: ['Pan de Molde', 'Sandwich', 'Esponjoso']
  },
  {
    id: 'vid-8',
    youtubeId: 'KJCWHIWlNjo',
    title: 'Lección 8: Bolillos y Teleras Mexicanas Sin Gluten',
    description: 'La receta clásica mexicana adaptada: corteza crujiente por fuera y migajón suave por dentro para preparar lonches y tortas.',
    duration: '25 min',
    moduleCategoryId: 'mod-2',
    moduleTitle: 'Módulo 2: Panes Artesanales y de Molde',
    order: 8,
    tags: ['Bolillo', 'Telera', 'Mexicano']
  },
  {
    id: 'vid-9',
    youtubeId: '0or2YcsoXuA',
    title: 'Lección 9: Baguette Artesanal Crujiente Sin Lácteos',
    description: 'Técnica de formado y horneado con vapor para lograr una baguette rústica dorada con excelente miga.',
    duration: '20 min',
    moduleCategoryId: 'mod-2',
    moduleTitle: 'Módulo 2: Panes Artesanales y de Molde',
    order: 9,
    tags: ['Baguette', 'Crujiente', 'Artesanal']
  },
  {
    id: 'vid-10',
    youtubeId: '_2TLPGJay-g',
    title: 'Lección 10: Pan de Campo Rústico con Semillas Nutritivas',
    description: 'Forma una hogaza rústica enriquecida con semillas de girasol, calabaza y ajonjolí de alto valor nutricional.',
    duration: '19 min',
    moduleCategoryId: 'mod-2',
    moduleTitle: 'Módulo 2: Panes Artesanales y de Molde',
    order: 10,
    tags: ['Pan Rústico', 'Semillas', 'Nutritivo']
  },
  {
    id: 'vid-11',
    youtubeId: 'noT3mRNKs5c',
    title: 'Lección 11: Pan de Ajo y Hierbas Finas en Sartén u Horno',
    description: 'Aromático pan condimentado con ajo rostizado, romero y orégano, perfecto para acompañar sopas y ensaladas.',
    duration: '17 min',
    moduleCategoryId: 'mod-2',
    moduleTitle: 'Módulo 2: Panes Artesanales y de Molde',
    order: 11,
    tags: ['Pan de Ajo', 'Hierbas', 'Sabor']
  },
  {
    id: 'vid-12',
    youtubeId: '8zKkHVz9yJE',
    title: 'Lección 12: Pan Multigrano Nutritivo Alto en Fibra',
    description: 'Fórmula enriquecida con fibra soluble de chía y linaza, baja en carbohidratos y muy saciante.',
    duration: '21 min',
    moduleCategoryId: 'mod-2',
    moduleTitle: 'Módulo 2: Panes Artesanales y de Molde',
    order: 12,
    tags: ['Multigrano', 'Fibra', 'Keto Friendly']
  },

  // Módulo 3: Pan Dulce Tradicional (6 videos)
  {
    id: 'vid-13',
    youtubeId: '86wTBgMB_EM',
    title: 'Lección 13: Conchas Mexicanas Sin Azúcar ni Lácteos',
    description: 'El clásico ícono de la panadería mexicana: pan dulce suave coronado con la entrañable cubierta crujiente de vainilla o chocolate.',
    duration: '28 min',
    moduleCategoryId: 'mod-3',
    moduleTitle: 'Módulo 3: Pan Dulce Tradicional y Repostería',
    order: 13,
    tags: ['Conchas', 'Pan Dulce', 'Tradición']
  },
  {
    id: 'vid-14',
    youtubeId: 'unobmF_S2-8',
    title: 'Lección 14: Bisquets Tradicionales Hojaldrados Saludables',
    description: 'Técnica de capas para conseguir bisquets dorados, dorados por fuera y hojaldrados para untar con mermelada sin azúcar.',
    duration: '23 min',
    moduleCategoryId: 'mod-3',
    moduleTitle: 'Módulo 3: Pan Dulce Tradicional y Repostería',
    order: 14,
    tags: ['Bisquets', 'Desayuno', 'Hojaldre']
  },
  {
    id: 'vid-15',
    youtubeId: '4OUgIVgc_Rw',
    title: 'Lección 15: Rollo de Canela Glaseado Sin Culpa',
    description: 'Suave masa enrollada con canela aromática y un glaseado cremoso a base de leche de coco y fruto del monje.',
    duration: '26 min',
    moduleCategoryId: 'mod-3',
    moduleTitle: 'Módulo 3: Pan Dulce Tradicional y Repostería',
    order: 15,
    tags: ['Roles de Canela', 'Glaseado', 'Postre']
  },
  {
    id: 'vid-16',
    youtubeId: '09fYETQksj8',
    title: 'Lección 16: Panqué de Plátano y Nuez Sin Aceites Refinados',
    description: 'Húmedo, dulce natural por el plátano maduro y con crujientes trozos de nuez pecana estilo casero.',
    duration: '18 min',
    moduleCategoryId: 'mod-3',
    moduleTitle: 'Módulo 3: Pan Dulce Tradicional y Repostería',
    order: 16,
    tags: ['Panqué', 'Plátano', 'Nuez']
  },
  {
    id: 'vid-17',
    youtubeId: 'gsjo44y_Nxw',
    title: 'Lección 17: Donas Horneadas de Chocolate y Vainilla',
    description: 'Masa ligera horneada en moldes individuales con cobertura de chocolate amargo sin azúcar refinada.',
    duration: '16 min',
    moduleCategoryId: 'mod-3',
    moduleTitle: 'Módulo 3: Pan Dulce Tradicional y Repostería',
    order: 17,
    tags: ['Donas', 'Chocolate', 'Horneadas']
  },
  {
    id: 'vid-18',
    youtubeId: 'U5O0pzs4bCI',
    title: 'Lección 18: Pan de Elote Estilo Típico Mexicano',
    description: 'Sabor auténtico a elote tierno recién desgranado, sin harina de trigo ni leche condensada tradicional.',
    duration: '24 min',
    moduleCategoryId: 'mod-3',
    moduleTitle: 'Módulo 3: Pan Dulce Tradicional y Repostería',
    order: 18,
    tags: ['Pan de Elote', 'Tradicional', 'Sin Leche']
  },

  // Módulo 4: Técnicas Avanzadas (5 videos)
  {
    id: 'vid-19',
    youtubeId: 'ijY62Q-wHq0',
    title: 'Lección 19: Generación de Vapor en Horno Casero',
    description: 'Trucos sencillos con charolas de agua o hielos para lograr cortesas doradas y crujientes en estufas convencionales.',
    duration: '14 min',
    moduleCategoryId: 'mod-4',
    moduleTitle: 'Módulo 4: Técnicas Avanzadas y Solución de Problemas',
    order: 19,
    tags: ['Horno', 'Vapor', 'Corteza']
  },
  {
    id: 'vid-20',
    youtubeId: 'pGHeJNIV__I',
    title: 'Lección 20: Conservación, Congelado y Descongelado Correcto',
    description: 'Cómo rebanar y congelar tus panes artesanales para que al calentarlos en tostadora parezcan recién horneados.',
    duration: '13 min',
    moduleCategoryId: 'mod-4',
    moduleTitle: 'Módulo 4: Técnicas Avanzadas y Solución de Problemas',
    order: 20,
    tags: ['Conservación', 'Congelador', 'Tips']
  },
  {
    id: 'vid-21',
    youtubeId: 'e8CJ5gAc5k0',
    title: 'Lección 21: Masa Madre Sin Gluten Desde Cero (Starter)',
    description: 'Proceso de cultivo silvestre de fermento natural usando harina de arroz integral y agua en 7 días.',
    duration: '27 min',
    moduleCategoryId: 'mod-4',
    moduleTitle: 'Módulo 4: Técnicas Avanzadas y Solución de Problemas',
    order: 21,
    tags: ['Masa Madre', 'Fermentación', 'Salud Digestiva']
  },
  {
    id: 'vid-22',
    youtubeId: 'GpMBfcahN_o',
    title: 'Lección 22: Panes Planos, Naan y Pita Rápidos en Sartén',
    description: 'Opciones sin horno para preparar en minutos sobre comal o sartén de hierro fundido.',
    duration: '15 min',
    moduleCategoryId: 'mod-4',
    moduleTitle: 'Módulo 4: Técnicas Avanzadas y Solución de Problemas',
    order: 22,
    tags: ['Sartén', 'Pan Plano', 'Sin Horno']
  },
  {
    id: 'vid-23',
    youtubeId: 'RXTYTy1NPZY',
    title: 'Lección 23: Masterclass de Cierre y Respuestas a Preguntas',
    description: 'Sesión integral resolviendo dudas sobre altitud sobre el nivel del mar, humedades locales y sustitución de huevo.',
    duration: '32 min',
    moduleCategoryId: 'mod-4',
    moduleTitle: 'Módulo 4: Técnicas Avanzadas y Solución de Problemas',
    order: 23,
    tags: ['Masterclass', 'Preguntas', 'Altitud']
  }
];
