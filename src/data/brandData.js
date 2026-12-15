export const BRAND_META = {
  name: 'NewCore',
  author: 'Josue Carrero',
  slogan: 'Transformamos la complejidad universitaria en soluciones claras.',
  promise:
    'Desarrollamos aplicaciones web y móviles confiables, intuitivas y adaptadas a la realidad universitaria venezolana, capaces de convertir procesos lentos y fragmentados en experiencias académicas ágiles y transparentes desde el primer día.',
  origin:
    'Fusiona New (innovación tecnológica continua) con Core (el núcleo operativo que sostiene a cada institución educativa), inspirado en el experimento del prisma de Isaac Newton (1660): así como el cristal descompone un haz complejo en un espectro ordenado de colores, NewCore transforma problemas institucionales dispersos en software claro y modular.',
  classification: [
    {
      type: 'Marca Corporativa',
      desc: 'Proyecta la reputación, solidez técnica y cultura organizacional de toda la firma frente a rectores, decanos y comités de tecnología (Adá-Lameiras, 2022).',
    },
    {
      type: 'Marca de Servicios',
      desc: 'Comercializa desarrollo a la medida, consultoría en transformación digital, integración de sistemas y soporte continuo web/móvil para educación superior.',
    },
  ],
  mission:
    'Impulsar la modernización y el crecimiento de las instituciones de educación superior en Venezuela mediante el desarrollo de aplicaciones web y móviles que agilizan sus procesos académicos, administrativos y comunicacionales, adaptándose con precisión a las necesidades reales de cada organización educativa.',
  vision:
    'Consolidarnos como el socio tecnológico de referencia para las universidades venezolanas, reduciendo la brecha operativa mediante plataformas intuitivas, seguras y escalables.',
};

export const IDENTITY_AXES = [
  {
    id: 'corporativa',
    title: 'Identidad Corporativa',
    accent: '#3B0A5A',
    summary: 'Misión modernizadora, visión EdTech nacional, valores (rigor técnico, claridad, empatía institucional y confiabilidad) y propuesta de valor modular.',
  },
  {
    id: 'grafica',
    title: 'Identidad Gráfica',
    accent: '#1746A2',
    summary: 'Imagotipo Núcleo Prismático, paleta jerarquizada 60-30-10 y dupla tipográfica Montserrat + Inter.',
  },
  {
    id: 'comunicacional',
    title: 'Identidad Comunicacional',
    accent: '#5F9DF7',
    summary: 'Voz experta pero cercana, estilo didáctico-consultivo y enfoque centrado en soluciones verificables.',
  },
];

export const BRANDING_PRINCIPLES = [
  {
    n: '01',
    title: 'Diferenciación',
    desc: 'Frente a desarrolladores genéricos, NewCore domina exclusivamente la lógica universitaria venezolana (control de estudios, aranceles, carnets y aulas virtuales).',
  },
  {
    n: '02',
    title: 'Reconocimiento',
    desc: 'La geometría del prisma y el contraste Violeta–Azul–Naranja generan recordación inmediata tanto en LinkedIn B2B como en el campus móvil.',
  },
  {
    n: '03',
    title: 'Confianza',
    desc: 'Una guía técnica rigurosa y casos basados en métricas reales transmiten seguridad ante directivos que custodian datos académicos sensibles.',
  },
  {
    n: '04',
    title: 'Lealtad del cliente',
    desc: 'El acompañamiento modular por fases convierte una primera contratación (ej. módulo de inscripciones) en una relación tecnológica a largo plazo.',
  },
  {
    n: '05',
    title: 'Valor empresarial',
    desc: 'Al institucionalizar la marca más allá de personas individuales, NewCore aumenta su prestigio comercial y capacidad de alianzas institucionales.',
  },
];

export const FODA_DATA = [
  {
    key: 'fortalezas',
    label: 'Fortalezas',
    scope: 'Interno',
    badgeBg: 'bg-[#3B0A5A]',
    border: 'border-[#3B0A5A]/20',
    items: [
      { title: 'Especialización sectorial', desc: 'Arquitectura diseñada específicamente para flujos académicos y administrativos universitarios.' },
      { title: 'Desarrollo modular web y móvil', desc: 'Soluciones escalables que permiten implementar por etapas sin detener la operación del campus.' },
      { title: 'Identidad visual y verbal unificada', desc: 'Sistema de marca coherente que proyecta solidez técnica frente a competidores informales.' },
      { title: 'Enfoque centrado en el usuario (UX)', desc: 'Interfaces claras pensadas tanto para autoridades como para estudiantes nativos digitales.' },
    ],
  },
  {
    key: 'debilidades',
    label: 'Debilidades',
    scope: 'Interno',
    badgeBg: 'bg-[#FF731D]',
    border: 'border-[#FF731D]/25',
    items: [
      { title: 'Posicionamiento inicial', desc: 'Marca emergente que requiere construir notoriedad y casos de éxito documentados.' },
      { title: 'Ciclos de validación largos', desc: 'Los proyectos B2B universitarios demandan procesos extensos de diagnóstico y aprobación.' },
      { title: 'Capacidad operativa acotada', desc: 'Equipo compacto en crecimiento que obliga a priorizar proyectos piloto estratégicos.' },
      { title: 'Dependencia inicial de prospección directa', desc: 'Necesidad de consolidar un embudo digital automatizado de captación de leads.' },
    ],
  },
  {
    key: 'oportunidades',
    label: 'Oportunidades',
    scope: 'Externo · VE',
    badgeBg: 'bg-[#1746A2]',
    border: 'border-[#1746A2]/20',
    items: [
      { title: 'Transición digital universitaria', desc: 'Urgente necesidad de sustituir procesos manuales y planillas por plataformas automatizadas.' },
      { title: 'Red académica y alianzas', desc: 'Vínculo directo con decanatos, centros de innovación y cámaras educativas para validar pilotos.' },
      { title: 'Contratos de mantenimiento y evolución', desc: 'Relación recurrente tras el despliegue inicial (actualizaciones, soporte y nuevos módulos).' },
    ],
  },
  {
    key: 'amenazas',
    label: 'Amenazas',
    scope: 'Externo · VE',
    badgeBg: 'bg-slate-700',
    border: 'border-slate-300',
    items: [
      { title: 'Restricciones presupuestarias', desc: 'La volatilidad económica en Venezuela limita la capacidad de inversión tecnológica inmediata de las instituciones.' },
      { title: 'Competencia de software genérico y freelancers', desc: 'Ofertas informales de bajo costo que compiten por precio sin soporte institucional.' },
      { title: 'Brecha de infraestructura local', desc: 'Conectividad irregular y equipos heredados en algunas sedes que exigen aplicaciones ligeras y resilientes.' },
    ],
  },
];

export const BRAND_PERSONA = {
  archetype: 'El Sabio + El Creador',
  profile: 'Arquitecto Tecnológico Universitario (32 años)',
  description:
    'Analítico, resolutivo y apasionado por la educación. Escucha con atención los cuellos de botella de una facultad y traduce conceptos técnicos complejos en herramientas sencillas que cualquier docente o estudiante disfruta usar.',
  tones: [
    { name: 'Claro y pedagógico', desc: 'Explica tecnología sin jerga innecesaria.' },
    { name: 'Profesional y resolutivo', desc: 'Habla con datos, métricas y orden ante directivos B2B.' },
    { name: 'Cercano y optimista', desc: 'Conecta con la energía cotidiana de la comunidad universitaria.' },
  ],
};

export const SLACK_MATRIX = {
  brand: 'NewCore (Soluciones de software web y móvil para educación superior)',
  valueProp:
    'Transformar los procesos académicos, administrativos y comunicacionales de las universidades venezolanas en experiencias digitales ágiles, modulares y sin fricciones.',
  mainProduct:
    'Ecosistema modular de aplicaciones web y móviles universitarias (inscripciones, control de estudios, pagos, carnet digital y comunicación académica).',
  cells: [
    {
      title: 'Mercado Objetivo',
      accent: 'bg-[#1746A2] text-white',
      text: 'Instituciones de educación superior públicas y privadas en Venezuela (universidades, institutos tecnológicos y centros de posgrado) que necesitan modernizar su gestión operativa y experiencia estudiantil.',
    },
    {
      title: 'Competencia',
      accent: 'bg-[#1746A2] text-white',
      text: 'Agencias de desarrollo generalistas, proveedores de software ERP extranjeros no adaptados al contexto local, y métodos tradicionales (hojas de cálculo, correo manual y trámites presenciales).',
    },
    {
      title: 'Diferenciación (Valor Agregado)',
      accent: 'bg-[#3B0A5A] text-white',
      text: 'Arquitectura modular hecha para el contexto venezolano (bajo consumo de ancho de banda, despliegue por etapas), diseño UX intuitivo y acompañamiento técnico continuo.',
    },
    {
      title: 'Cliente Ideal',
      accent: 'bg-[#5F9DF7] text-slate-950',
      text: 'Vicerrector Administrativo o Director de Tecnología e Innovación de una universidad privada o autónoma en Venezuela que busca un aliado confiable a largo plazo para digitalizar la institución por módulos.',
    },
    {
      title: 'Target',
      accent: 'bg-[#5F9DF7] text-slate-950',
      text: 'Autoridades académicas, decanos, coordinadores de control de estudios y directores de TI de universidades con entre 1.500 y 15.000 estudiantes en etapa de modernización digital.',
    },
    {
      title: 'Audiencia',
      accent: 'bg-[#5F9DF7] text-slate-950',
      text: 'Rectores, docentes, personal administrativo, desarrolladores EdTech y estudiantes universitarios que siguen contenidos sobre innovación educativa y eficiencia en redes sociales.',
    },
  ],
};

export const BUYER_PERSONA = {
  name: 'Dr. Alejandro Méndez',
  age: '46 años',
  role: 'Director de Tecnología y Transformación Digital',
  institution: 'Universidad privada en Caracas / Valencia',
  bio: 'Ingeniero en Computación con Maestría en Gerencia Educativa. Lidera un equipo técnico reducido y rinde cuentas directamente al Rectorado.',
  goals: [
    'Eliminar las colas y colapsos en períodos de inscripción y pago de matrícula.',
    'Unificar la comunicación entre secretaría, docentes y estudiantes desde el móvil.',
    'Implementar soluciones por fases que se ajusten al presupuesto anual sin interrumpir clases.',
  ],
  pains: [
    'Sistemas heredados lentos que nadie quiere usar.',
    'Proveedores externos que entregan código sin documentación ni soporte postventa.',
    'Quejas recurrentes de estudiantes en redes sociales por fallas administrativas.',
  ],
  channels: ['LinkedIn (artículos y casos)', 'Instagram (referencias visuales)', 'Pares académicos', 'Correo institucional'],
};

export const PROSUMER_APPROACH = {
  summary:
    'Basado en Quiñones (2005) y Manovich (2006), la estrategia digital de NewCore eleva al usuario del 50 % (navegación pasiva guiada por algoritmo) al 100 % de poder activo combinando dos dimensiones complementarias:',
  pillars: [
    {
      title: 'Interactividad (Respuesta del Sistema — Quiñones, 2005)',
      badge: 'Brand Book Web Interactivo',
      desc: 'En el Brand Book + Simulador de Feed de NewCore, el visitante no lee láminas pasivas: copia códigos cromáticos HEX/RGB/CMYK en un clic, prueba tipografías en vivo, inspecciona la retícula del logotipo y navega por el simulador de Instagram y LinkedIn.',
    },
    {
      title: 'Interacción (Diálogo Bidireccional — Manovich, 2006)',
      badge: 'Comunidad Instagram + LinkedIn',
      desc: 'En redes sociales, NewCore habilita dinámicas de cocreación (encuestas de priorización por facultad, debates en comentarios de LinkedIn y listas técnicas descargables) donde directivos, profesores y estudiantes se convierten en prosumidores.',
    },
  ],
};

export const LOGO_JUSTIFICATION = {
  title: 'Núcleo Prismático (Identidad Oficial)',
  intro:
    'El identificador de NewCore reinterpreta el prisma triangular de Isaac Newton (1660) fusionándolo con el concepto de Core (núcleo tecnológico).',
  coreMeaning:
    'Un núcleo central luminoso en forma de diamante (Anaranjado #FF731D + Amarillo Suave #FFE178) recibe la complejidad institucional y la refracta ordenadamente hacia tres facetas geométricas exteriores —los tres pilares de nuestra misión universitaria:',
  facets: [
    { name: 'Faceta Izquierda · Violeta (#3B0A5A)', role: 'Procesos Académicos', desc: 'Control de estudios, horarios, aulas virtuales y seguimiento estudiantil.' },
    { name: 'Faceta Derecha · Azul Profundo (#1746A2)', role: 'Procesos Administrativos', desc: 'Inscripciones ágiles, cobranza, solvencias y analítica institucional.' },
    { name: 'Faceta Base · Azul Claro (#5F9DF7)', role: 'Comunicación Institucional', desc: 'Notificaciones push, carnet digital y comunidad académica conectada.' },
  ],
  contrastNote:
    'Sobre fondo Azul Profundo (#1746A2), las tres facetas externas cambian a blanco puro (#FFFFFF) y el núcleo central a Amarillo Suave (#FFE178), evitando que la faceta azul se funda con el fondo y garantizando legibilidad superior a 10:1.',
  specs: {
    grid: '10x × 10x (relación horizontal 10 : 3)',
    safeArea: '1x por cada lado (equivalente a la altura del núcleo central)',
    minDigital: '120 px de ancho (imagotipo) · 24 × 24 px (isotipo)',
    minPrint: '28 mm de ancho (imagotipo) · 7 mm (isotipo)',
  },
  variants: [
    { id: 'color-h', label: 'Color Horizontal', src: './assets/logo/01_imagotipo_color_horizontal.svg', bg: 'bg-white', text: 'text-slate-900', note: 'Uso principal sobre fondos claros (#FFFFFF / #F8FAFC).' },
    { id: 'color-v', label: 'Color Vertical', src: './assets/logo/02_imagotipo_color_vertical.svg', bg: 'bg-white', text: 'text-slate-900', note: 'Ideal para portadas cuadradas, carnets y papelería.' },
    { id: 'neg-violet', label: 'Negativo Violeta', src: './assets/logo/03b_imagotipo_negativo_violeta_transparente.svg', bg: 'bg-[#3B0A5A]', text: 'text-white', note: 'Versión oficial sobre Violeta Institucional (#3B0A5A).' },
    { id: 'neg-blue', label: 'Negativo Azul (#1746A2)', src: './assets/logo/04b_imagotipo_negativo_azul_transparente.svg', bg: 'bg-[#1746A2]', text: 'text-white', note: '3 facetas en blanco puro #FFFFFF + núcleo #FFE178 para contraste máximo.' },
    { id: 'gray', label: 'Escala de Grises', src: './assets/logo/05_imagotipo_escala_grises.svg', bg: 'bg-white', text: 'text-slate-900', note: 'Documentos administrativos e impresiones monocromas con matiz.' },
    { id: 'ink-black', label: '1 Tinta Negro (#000000)', src: './assets/logo/06_imagotipo_1tinta_negro.svg', bg: 'bg-white', text: 'text-slate-900', note: 'Sellos, facturas y serigrafía a una sola tinta negra.' },
    { id: 'ink-white', label: '1 Tinta Blanco (#FFFFFF)', src: './assets/logo/07_imagotipo_1tinta_blanco.svg', bg: 'bg-slate-900', text: 'text-white', note: 'Marcas de agua y grabados sobre superficies oscuras.' },
    { id: 'avatar', label: 'Isotipo Avatar (1:1)', src: './assets/logo/09_isotipo_avatar_violeta.svg', bg: 'bg-[#F8FAFC]', text: 'text-slate-900', note: 'Perfil oficial de Instagram, LinkedIn y favicon móvil.' },
  ],
  incorrectUses: [
    { title: '1. Deformar proporciones', desc: 'Estirar o comprimir el eje horizontal o vertical rompe la simetría del prisma.', mode: 'stretch' },
    { title: '2. Alterar la paleta cromática', desc: 'Sustituir los colores oficiales fuera de los esquemas autorizados debilita el reconocimiento.', mode: 'recolor' },
    { title: '3. Bajo contraste sobre oscuro', desc: 'Aplicar la versión principal sobre #1746A2 funde la faceta azul; usar siempre negativo blanco.', mode: 'contrast' },
    { title: '4. Rotar o añadir sombras', desc: 'Inclinar el logotipo o aplicar sombras paralelas pesadas anula el estilo minimalista.', mode: 'rotate' },
  ],
};

export const COLOR_PALETTE = [
  {
    name: 'Violeta Institucional',
    role: '60 % Base (junto a #FFFFFF / #F8FAFC)',
    percent: 30,
    hex: '#3B0A5A',
    rgb: '59, 10, 90',
    cmyk: '34, 89, 0, 65',
    darkText: false,
    meaning: 'Altos estándares, sabiduría académica y resolución creativa de problemas complejos.',
  },
  {
    name: 'Azul Profundo',
    role: '60 % Base (estructuras B2B)',
    percent: 30,
    hex: '#1746A2',
    rgb: '23, 70, 162',
    cmyk: '86, 57, 0, 36',
    darkText: false,
    meaning: 'Solidez técnica, rigor ingenieril y respaldo institucional de larga trayectoria.',
  },
  {
    name: 'Azul Claro',
    role: '30 % Secundario',
    percent: 30,
    hex: '#5F9DF7',
    rgb: '95, 157, 247',
    cmyk: '62, 36, 0, 3',
    darkText: true,
    meaning: 'Transparencia, fluidez digital y confianza en el vínculo con la comunidad educativa.',
  },
  {
    name: 'Anaranjado',
    role: '10 % Acento / CTA',
    percent: 6,
    hex: '#FF731D',
    rgb: '255, 115, 29',
    cmyk: '0, 55, 89, 0',
    darkText: false,
    meaning: 'Energía innovadora, dinamismo y llamado a la acción inmediato en botones clave.',
  },
  {
    name: 'Amarillo Suave',
    role: '10 % Acento / Destaque',
    percent: 4,
    hex: '#FFE178',
    rgb: '255, 225, 120',
    cmyk: '0, 12, 53, 0',
    darkText: true,
    meaning: 'Claridad visual, optimismo y foco luminoso sobre métricas de impacto.',
  },
];

export const NEUTRAL_COLORS = [
  { name: 'Blanco Puro', hex: '#FFFFFF', rgb: '255, 255, 255', cmyk: '0, 0, 0, 0', note: 'Lienzos limpios y respiro visual' },
  { name: 'Gris Hielo', hex: '#F8FAFC', rgb: '248, 250, 252', cmyk: '2, 1, 0, 1', note: 'Fondos editoriales y tarjetas UI' },
];

export const TYPOGRAPHY_SPEC = [
  {
    family: 'Montserrat',
    role: 'Primaria · Logotipo, Títulos y Titulares de Arte',
    weights: ['SemiBold 600', 'Bold 700', 'ExtraBold 800'],
    justification:
      'Familia sans-serif geométrica de trazos firmes y proporciones equilibradas que dialoga naturalmente con la geometría triangular del prisma y proyecta autoridad moderna.',
  },
  {
    family: 'Inter',
    role: 'Secundaria · Cuerpos de Texto, Tablas y UI',
    weights: ['Regular 400', 'Medium 500', 'SemiBold 600', 'Bold 700'],
    justification:
      'Diseñada específicamente para pantallas digitales de alta densidad; su generosa altura de la x asegura legibilidad impecable en interfaces web, apps móviles y captions densos.',
  },
];

export const CONTENT_PILLARS = [
  {
    id: 'esencia',
    name: '1. Esencia e Identidad Prisma',
    goal: 'Posicionar la metáfora del prisma y los 3 ejes de NewCore.',
    instagram: 'Manifiesto visual de lanzamiento + presentación modular del ecosistema.',
    linkedin: 'Nota editorial de presentación corporativa dirigida a autoridades universitarias.',
    color: '#3B0A5A',
  },
  {
    id: 'diagnostico',
    name: '2. Diagnóstico del Sector (VE)',
    goal: 'Visibilizar cuellos de botella reales y despertar interés en modernizar.',
    instagram: 'Infografías de alto contraste + anuncios directos (<5 s) sobre colapsos semestrales.',
    linkedin: 'Análisis B2B sobre costos operativos de sistemas heredados y brechas de inscripción.',
    color: '#1746A2',
  },
  {
    id: 'soluciones',
    name: '3. Soluciones y Producto',
    goal: 'Demostrar la plataforma web/móvil y generar demostraciones (leads).',
    instagram: 'Showcase de producto con CTA a bio + comparativa visual Antes vs. Después.',
    linkedin: 'Casos de impacto en eficiencia operativa y llamado a piloto modular sin parar el semestre.',
    color: '#FF731D',
  },
  {
    id: 'comunidad',
    name: '4. Comunidad Prosumidora y Confianza',
    goal: 'Activar diálogo bidireccional y blindar la credibilidad técnica.',
    instagram: 'Dinámicas de votación participativa + checklists guardables de seguridad.',
    linkedin: 'Debates abiertos con líderes TI universitarios y estándares de protección de datos.',
    color: '#5F9DF7',
  },
];

export const POSTS_GRID = [
  {
    id: 1,
    code: '01',
    title: 'Manifiesto Prisma: La complejidad entra, la claridad emerge',
    image: './assets/posts/post_01_manifiesto_prisma.png',
    platforms: ['Instagram', 'LinkedIn'],
    pillar: 'Esencia Prisma',
    format: 'Manifiesto visual de marca',
    webStyle: 'Creativo',
    approach: 'Marketing de Contenidos',
    funnel: 'Atracción',
    objective: 'Presentar la marca y su metáfora del prisma para generar alcance inicial.',
    kpis: ['Alcance orgánico', 'Tasa de impresiones', 'Clics al perfil / bio'],
    igCopy: `La complejidad entra. La claridad emerge. ✨🔺\n\nEn 1660, Isaac Newton demostró que un prisma convierte un solo haz de luz en un espectro ordenado de colores. En NewCore, aplicamos ese mismo principio a la educación superior venezolana.\n\nCada institución enfrenta retos académicos, administrativos y comunicacionales que parecen imposibles de desenredar. Nosotros los recibimos en un solo núcleo tecnológico y los transformamos en aplicaciones web y móviles claras, rápidas y hechas a la medida.\n\nBienvenidos a la nueva arquitectura digital del campus. 💡🎓\n👉 Desliza hacia nuestra bio para explorar el Brand Book interactivo.\n\n#NewCore #EdTechVenezuela #TransformaciónUniversitaria #BrandingDigital #EducaciónSuperior`,
    liCopy: `La complejidad operativa entra al núcleo; la claridad institucional emerge.\n\nInspirados en el prisma de Isaac Newton, en NewCore diseñamos ecosistemas de aplicaciones web y móviles específicamente pensados para instituciones de educación superior en Venezuela.\n\nNuestra arquitectura integra tres pilares en una sola visión: gestión académica, fluidez administrativa y comunicación institucional en tiempo real.\n\nConoce nuestra propuesta estratégica y explora nuestro ecosistema interactivo en el enlace del perfil.\n\n#EdTech #EducaciónSuperior #Venezuela #TransformaciónDigital #ArquitecturaSoftware`,
  },
  {
    id: 2,
    code: '02',
    title: '¿Inscripciones colapsadas cada semestre?',
    image: './assets/posts/post_02_dolor_inscripciones.png',
    platforms: ['Instagram', 'LinkedIn'],
    pillar: 'Diagnóstico Sector',
    format: 'Anuncio directo (<5 s)',
    webStyle: 'Persuasivo',
    approach: 'Redacción Publicitaria',
    funnel: 'Conversión',
    objective: 'Captar leads directivos hacia diagnóstico gratuito en menos de 5 segundos.',
    kpis: ['Mensajes directos (DM)', 'Clics en CTA diagnóstico', 'Leads calificados'],
    igCopy: `¿Inscripciones colapsadas cada inicio de semestre? 🚨\n\nNo es falta de capacidad de tu equipo: es software que no fue diseñado para picos universitarios reales.\n\nCon NewCore, automatizas registros, validación de cupos y comprobantes en minutos desde el móvil.\n\n📩 Escríbenos «DIAGNÓSTICO» por DM o toca el enlace en la bio para agendar una evaluación sin costo hoy.\n\n#GestiónUniversitaria #ControlDeEstudios #NewCore #SoftwareEducativo #InnovaciónAcadémica`,
    liCopy: `¿Cuántas horas de soporte consume cada período de inscripción en su universidad?\n\nLos cuellos de botella en control de estudios afectan directamente la percepción de calidad de estudiantes y docentes. En NewCore desarrollamos módulos de inscripción web y móvil resilientes ante alta concurrencia y baja conectividad.\n\nSolicite hoy un diagnóstico técnico sin costo para su dirección de TI o secretaría académica en el enlace de nuestro perfil.\n\n#GestiónUniversitaria #TransformaciónDigital #EducaciónSuperiorVenezuela #NewCore`,
  },
  {
    id: 3,
    code: '03',
    title: '1 Campus. 3 Ejes Conectados.',
    image: './assets/posts/post_03_tres_ejes_campus.png',
    platforms: ['Instagram', 'LinkedIn'],
    pillar: 'Esencia Prisma',
    format: 'Ecosistema 3 Ejes del Campus',
    webStyle: 'Informativo',
    approach: 'Marketing de Contenidos',
    funnel: 'Atracción',
    objective: 'Explicar los 3 módulos (Académico, Administrativo y Comunicación).',
    kpis: ['Guardados', 'Comentarios sobre eje prioritario', 'Visitas al perfil'],
    igCopy: `1 Campus. 3 Ejes Conectados. 🌐🔺\n\nAsí como las tres facetas de nuestro isotipo rodean un mismo núcleo, la plataforma NewCore integra lo que toda universidad necesita en sincronía:\n\n1️⃣ Eje Académico: Horarios, calificaciones, actas y seguimiento estudiantil sin papeles.\n2️⃣ Eje Administrativo: Pagos, aranceles, solvencias y reportes directivos al instante.\n3️⃣ Eje Comunicacional: Alertas oficiales, notificaciones push y comunidad conectada.\n\nTodo bajo una sola identidad visual y experiencia móvil fluida.\n💬 ¿Cuál de estos 3 ejes necesita refuerzo urgente en tu institución? Cuéntanos abajo.\n\n#EcosistemaDigital #NewCore #CampusInteligente #UniversidadesVE #EdTech`,
    liCopy: `Una institución moderna no opera en silos: integra sus tres ejes centrales.\n\nCuando control de estudios, administración y comunicación institucional usan plataformas aisladas, la información se duplica y se pierde trazabilidad.\n\nEn NewCore construimos aplicaciones conectadas en tres módulos interoperables: Académico, Administrativo y Comunicacional, adaptables por fases a la realidad de cada universidad venezolana.\n\nExplore nuestra arquitectura modular en el enlace del primer comentario.\n\n#SistemasUniversitarios #EdTechB2B #GestiónAcadémica #NewCore`,
  },
  {
    id: 4,
    code: '04',
    title: '3 cuellos de botella en la universidad venezolana',
    image: './assets/posts/post_04_radiografia_educacion_ve.png',
    platforms: ['Instagram', 'LinkedIn'],
    pillar: 'Diagnóstico Sector',
    format: 'Infografía sectorial',
    webStyle: 'Informativo',
    approach: 'Marketing de Contenidos',
    funnel: 'Atracción',
    objective: 'Educar con datos objetivos y fomentar guardados y compartidos.',
    kpis: ['Tasa de guardados', 'Compartidos entre colegas', 'Impresiones B2B'],
    igCopy: `Radiografía digital: 3 frenos silenciosos en la educación superior venezolana. 📊🎓\n\nAl analizar flujos reales en campus locales, encontramos tres obstáculos repetidos:\n🔹 Datos fragmentados entre hojas de cálculo y correos dispersos.\n🔹 Sistemas rígidos de escritorio inaccesibles desde el teléfono de estudiantes y profesores.\n🔹 Comunicación lenta que satura taquillas con dudas administrativas básicas.\n\nModernizar no significa empezar desde cero de golpe: significa priorizar con estrategia.\n📌 Guarda esta guía para compartirla en tu próxima reunión académica.\n\n#EducaciónSuperiorVE #Digitalización #NewCore #EficienciaAcadémica #EdTechLatam`,
    liCopy: `Tres frenos operativos que observamos en instituciones de educación superior en Venezuela:\n\n1) Información dispersa en archivos locales sin respaldo unificado.\n2) Procesos diseñados únicamente para escritorio en un país donde el acceso móvil supera al computador personal.\n3) Sobrecarga de consultas manuales por ausencia de autoservicio estudiantil.\n\nSuperarlos mediante desarrollo modular progresivo reduce costos de soporte y eleva la retención institucional.\n\n#EducaciónSuperior #LiderazgoUniversitario #TransformaciónDigital #Venezuela`,
  },
  {
    id: 5,
    code: '05',
    title: 'Prueba el Efecto Prisma en vivo',
    image: './assets/posts/post_05_demo_efecto_prisma.png',
    platforms: ['Instagram', 'LinkedIn'],
    pillar: 'Soluciones (Producto)',
    format: 'Demo interactiva (<5 s)',
    webStyle: 'Persuasivo',
    approach: 'Redacción Publicitaria',
    funnel: 'Conversión',
    objective: 'Impulsar clics hacia la web interactiva / demostración del producto.',
    kpis: ['CTR hacia web interactiva', 'Sesiones en web interactiva', 'Tiempo en página'],
    igCopy: `No te lo imagines: pruébalo en vivo. ⚡📱\n\nYa está disponible nuestro ecosistema interactivo de marca y experiencia digital. Descubre cómo NewCore unifica portal web directivo y aplicación móvil estudiantil con velocidad, claridad y diseño de alto nivel.\n\n🔗 Haz clic en el enlace de la bio ahora y navega por la experiencia NewCore.\n\n#EfectoPrisma #NewCore #UXEducativo #AppUniversitaria #SoftwareVenezuela`,
    liCopy: `¿Cómo luce una experiencia universitaria pensada desde cero para web y móvil?\n\nHabilitamos el acceso interactivo a nuestra guía digital y arquitectura visual para que rectores, decanos y directores de tecnología evalúen de primera mano nuestros estándares de interfaz, usabilidad y claridad operativa.\n\nIngrese al enlace de nuestro perfil para explorar la experiencia interactiva de NewCore.\n\n#UXUI #EdTech #TransformaciónDigital #NewCore #SoftwareUniversitario`,
  },
  {
    id: 6,
    code: '06',
    title: 'Debate universitario: ¿qué urge digitalizar primero?',
    image: './assets/posts/post_06_comunidad_prosumidora.png',
    platforms: ['Instagram', 'LinkedIn'],
    pillar: 'Comunidad Prosumidora',
    format: 'Encuesta abierta participativa',
    webStyle: 'Creativo',
    approach: 'Marketing de Contenidos',
    funnel: 'Interacción',
    objective: 'Convertir usuarios en prosumidores mediante debate activo y comentarios.',
    kpis: ['Número de comentarios/votos', 'Tasa de respuesta en comunidad', 'Insights capturados'],
    igCopy: `Hoy decides tú: ¿qué proceso urge digitalizar primero en tu universidad? 🗳️💬\n\nEn NewCore creemos en la tecnología cocreada con quienes viven el campus día a día. Vota con la letra en los comentarios:\n\nA) Inscripciones y control de estudios en línea.\nB) Validación de pagos y solvencias sin colas.\nC) Carnet digital y app móvil para el estudiante.\nD) Portal directo de avisos y comunicación docente-alumno.\n\nTe leemos: tus respuestas orientan nuestros próximos módulos de prueba. 👇✨\n\n#ComunidadUniversitaria #Prosumidores #NewCore #InnovaciónEducativa #TuVozCuenta`,
    liCopy: `Consulta abierta a autoridades, docentes y líderes de TI universitario:\n\nSi tuviera que priorizar un único módulo digital para el próximo período académico de su institución, ¿cuál generaría el mayor alivio operativo inmediato?\n\nA) Inscripciones y control de estudios · B) Pagos y solvencias en línea · C) Carnet digital y app móvil · D) Comunicación académica centralizada.\n\nComparta su prioridad y el principal reto de su facultad en los comentarios para nutrir nuestro próximo informe sectorial.\n\n#GestiónAcadémica #ComunidadTI #EducaciónSuperior #NewCore`,
  },
  {
    id: 7,
    code: '07',
    title: 'De 5 días de colas a 4 minutos desde el móvil',
    image: './assets/posts/post_07_impacto_antes_despues.png',
    platforms: ['Instagram', 'LinkedIn'],
    pillar: 'Soluciones (Producto)',
    format: 'Comparativa Antes vs. Después',
    webStyle: 'Persuasivo',
    approach: 'Marketing de Contenidos',
    funnel: 'Interacción',
    objective: 'Reforzar credibilidad con contraste de mejora operativa medible.',
    kpis: ['Compartidos en historias/DM', 'Reacciones positivas', 'Tráfico referido'],
    igCopy: `De 5 días de colas y taquillas saturadas… a 4 minutos desde el móvil. 🚀📲\n\nLa diferencia entre un trámite agotador y una experiencia universitaria memorable está en el diseño del flujo digital.\n\nCuando el estudiante resuelve su constancia o inscripción en minutos, tu equipo administrativo recupera cientos de horas para tareas de alto valor académico.\n\n✨ Comparte este post con ese colega que sueña con un campus sin filas interminables.\n\n#CampusSinColas #NewCore #ExperienciaEstudiantil #EdTech #Modernización`,
    liCopy: `El retorno operativo de digitalizar los flujos de atención estudiantil se mide en horas recuperadas.\n\nPasar de trámites presenciales de varios días a flujos móviles guiados de menos de 5 minutos reduce la congestión administrativa y libera al personal de secretaría para la atención académica estratégica.\n\nAsí transformamos procesos críticos en ventajas competitivas para su institución.\n\n#EficienciaOperativa #EdTech #GestiónUniversitaria #NewCore`,
  },
  {
    id: 8,
    code: '08',
    title: '5 estándares para blindar la data académica',
    image: './assets/posts/post_08_checklist_seguridad_data.png',
    platforms: ['Instagram', 'LinkedIn'],
    pillar: 'Comunidad y Confianza',
    format: 'Checklist técnico guardable',
    webStyle: 'Informativo',
    approach: 'Marketing de Contenidos',
    funnel: 'Fidelidad',
    objective: 'Fidelizar comités TI y autoridades con valor técnico de largo plazo.',
    kpis: ['Guardados por decisores TI', 'Descargas / envíos a equipo', 'Retención de audiencia'],
    igCopy: `5 estándares indispensables antes de contratar software académico. 🛡️✅\n\nLa reputación de una universidad vive en la integridad de sus expedientes y calificaciones. Antes de implementar cualquier sistema, verifica estos 5 puntos:\n\n1. Cifrado de datos en tránsito y en reposo.\n2. Control de accesos por roles (rector, docente, estudiante).\n3. Respaldos automáticos verificables ante fallas eléctricas o de red.\n4. Trazabilidad completa (logs) de cambios en notas y pagos.\n5. Arquitectura optimizada para conexiones móviles intermitentes.\n\n💾 Guarda este checklist para tu comité de tecnología.\n\n#CiberseguridadEducativa #DataAcadémica #NewCore #EstándaresTI #EdTech`,
    liCopy: `Cinco criterios de auditoría técnica que todo comité universitario debería exigir antes de adoptar una plataforma académica:\n\n1) Cifrado integral de expedientes · 2) Permisos granulares por rol · 3) Respaldos automatizados resilientes · 4) Bitácora auditable de modificaciones · 5) Desempeño ligero en redes móviles locales.\n\nEn NewCore construimos bajo estos estándares desde la primera línea de código para proteger la continuidad institucional. Guarde esta lista de verificación para su equipo de TI.\n\n#SeguridadDeDatos #TIUniversitaria #ArquitecturaWeb #NewCore`,
  },
  {
    id: 9,
    code: '09',
    title: 'Moderniza tu universidad sin detener el semestre',
    image: './assets/posts/post_09_consultoria_piloto_b2b.png',
    platforms: ['Instagram', 'LinkedIn'],
    pillar: 'Soluciones (Producto)',
    format: 'Oferta piloto modular B2B (<5 s)',
    webStyle: 'Persuasivo',
    approach: 'Redacción Publicitaria',
    funnel: 'Conversión',
    objective: 'Agendar sesiones estratégicas B2B con rectores y directores de TI.',
    kpis: ['Reuniones agendadas', 'Tasa de conversión a piloto', 'ROI de campaña'],
    igCopy: `Moderniza tu universidad sin detener el semestre. 🎓⚙️\n\nNo necesitas paralizar clases ni reemplazar todo en un día. Con NewCore, implementas módulo por módulo con acompañamiento técnico real en cada etapa.\n\n📲 Toca el enlace en nuestra bio y agenda tu sesión estratégica B2B esta semana.\n\n#TransformaciónPorFases #NewCore #UniversidadesVenezuela #ConsultoríaEdTech #SoftwareAMedida`,
    liCopy: `Implementar nueva tecnología académica no debe implicar detener la operación del semestre.\n\nNuestro enfoque modular permite iniciar con un piloto acotado (por facultad o proceso crítico), validar adopción con usuarios reales y escalar sin fricciones hacia el resto del campus.\n\nAgende una sesión estratégica de 30 minutos con el equipo de NewCore a través del enlace en nuestro perfil.\n\n#PilotoEdTech #EducaciónSuperior #InnovaciónUniversitaria #NewCore`,
  },
];

export const GOVERNANCE_DATA = {
  tools: [
    { name: 'Meta Business Suite', category: 'Redes Sociales', role: 'Programación de publicaciones y analítica nativa en Instagram.' },
    { name: 'Metricool', category: 'Analítica Cruzada', role: 'Consolidación comparativa de métricas entre Instagram y LinkedIn.' },
    { name: 'Mailchimp', category: 'Email Marketing B2B', role: 'Boletines a rectores y seguimiento de open rate y clics a demos.' },
    { name: 'Google Analytics 4', category: 'Analítica Web', role: 'Medición de sesiones y eventos interactivos dentro de la web interactiva.' },
    { name: 'ClickUp + Google Drive', category: 'Colaboración', role: 'Calendario editorial, control de versiones y aprobación de artes.' },
  ],
  roles: [
    { title: 'Productor de Contenidos', desc: 'Investiga el sector universitario, redacta los copies y maqueta los artes bajo la guía visual.' },
    { title: 'Editor en Internet', desc: 'Supervisa coherencia ortotipográfica, cumplimiento de la regla 60-30-10, calendario y optimización.' },
    { title: 'Community Manager', desc: 'Dinamiza conversaciones, modera debates en Instagram/LinkedIn, responde mensajes y cuida la reputación.' },
  ],
  kpiLevels: [
    { level: '1. Rendimiento del Contenido', metrics: 'Alcance, tasa de interacción (engagement rate), guardados (posts 04 y 08), compartidos y comentarios en encuestas (post 06).' },
    { level: '2. Rendimiento del Canal', metrics: 'Crecimiento de seguidores cualificados en Instagram y LinkedIn, tráfico referido hacia la web interactiva y tasa de apertura en Mailchimp.' },
    { level: '3. Rendimiento del Objetivo', metrics: 'Número de leads directivos captados, solicitudes de diagnóstico/demo (posts 02, 05 y 09), tasa de conversión a piloto y ROI.' },
  ],
  communityProtocol: [
    { step: 'Construcción', desc: 'Bienvenida personalizada por DM a nuevos seguidores institucionales, encuestas universitarias y reconocimiento a facultades pioneras.' },
    { step: 'Comunicación', desc: 'Guías técnicas guardables, debates sectoriales, avances de producto y respuestas en menos de 4 horas hábiles.' },
    { step: 'Moderación', desc: 'Reglas claras de respeto académico, respuesta diplomática ante críticas operativas y filtrado inmediato de spam.' },
    { step: 'Desarrollo', desc: 'Retroalimentación continua de docentes, estudiantes y directores de TI (crowdsourcing y pilotos) para evolucionar NewCore.' },
  ],
};
