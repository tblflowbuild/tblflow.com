import type { V2Copy } from './types';

const copy: V2Copy = {
  badge: 'Nueva presentación',
  banner: { text: 'Está viendo la nueva presentación de TblFlow.', link: 'Ver la página actual' },
  meta: {
    title: 'TblFlow — datos, procesos y herramientas en un solo lugar',
    description:
      'Nueva presentación de TblFlow: una base de datos al estilo hoja de cálculo, el mapa de sus procesos y sus herramientas conectadas, con una IA que propone y usted que valida.',
  },
  hero: {
    title: 'Sus datos, procesos y herramientas en un solo lugar. Una IA que propone, usted que valida.',
    subtitle:
      'TblFlow sustituye la acumulación de hojas de cálculo, herramientas aisladas y reintroducciones de datos por un único espacio de trabajo: usted mantiene el control, la IA prepara el trabajo repetitivo.',
    cta: 'Prueba de 14 días, sin tarjeta',
    ctaSecondary: 'Probar la demo',
    trialNote: '14 días de prueba gratuita, sin tarjeta.',
    tourLabel: 'Vista del producto en cinco pasos',
  },
  headerCta: 'Prueba de 14 días',
  /** Pricing-grid buttons: one label per tier, not the hero's. */
  tierCta: { free: 'Crear una cuenta gratuita', pro: 'Prueba de 14 días, sin tarjeta', business: 'Elegir Equipo' },
  casesTitle: 'Cuatro situaciones, del primer día a la automatización',
  cases: [
    {
      label: 'Comprender',
      title: 'Ver por fin cómo funciona la empresa',
      body: 'Suba sus procedimientos y conecte sus herramientas: TblFlow lee, indexa y dibuja el mapa de sus procesos.',
      points: ['Búsqueda en sus documentos internos', 'Duplicados de entrada detectados en el mapa', 'Usted corrige y añade volúmenes y costes'],
    },
    {
      label: 'Construir',
      title: 'Una base de negocio lista a partir de una necesidad',
      body: 'Describa la necesidad o parta de una plantilla (seguimiento comercial, reclutamiento, proyectos): se crean tablas, vínculos y vistas.',
      points: ['Plantillas iniciales con datos de ejemplo', 'Importación de sus archivos CSV y Excel', 'Sus reglas de negocio integradas'],
    },
    {
      label: 'Automatizar',
      title: "El presupuesto aceptado crea el pedido, sin reintroducir datos",
      body: "Basta una regla: cuando un presupuesto pasa a Aceptado, se crea el pedido y se avisa al cliente. Lo que exige leer o redactar va a un agente.",
      points: ['Ninguna acción sensible sin su validación', 'Registro de lo que hizo el agente y por qué', 'Notificación al terminar las ejecuciones programadas'],
    },
    {
      label: 'Conectar',
      title: 'Sus herramientas y su asistente de IA, sobre los mismos datos',
      body: 'Conectores para sus herramientas habituales y acceso seguro desde Claude para consultar y actualizar sus tablas.',
      points: ['Conectores de lectura, escrituras protegidas', 'Acceso por token, revocable en cualquier momento', 'Sus datos permanecen en su espacio'],
    },
  ],
  controlTitle: 'La IA bajo control',
  control: [
    { title: 'Validación humana', body: 'Un agente propone; la acción solo se realiza tras su acuerdo, con el detalle exacto de lo que se hará.' },
    { title: 'Trazabilidad', body: 'Cada ejecución queda registrada: quién pidió qué y qué datos se leyeron.' },
    { title: 'Permisos respetados', body: 'Un agente solo ve lo que la persona que lo lanza tiene derecho a ver.' },
  ],
  roadmap: {
    title: 'Lo que viene',
    note: 'Hoja de ruta, sin fechas: estas funciones aún no están disponibles para todos.',
    items: ['Mensajería de equipo integrada', 'Gestión de equipo (agendas, objetivos, sprints)', 'Reuniones: actas y acciones extraídas', 'Facturación electrónica'],
  },
  techTitle: 'Para los equipos técnicos',
  tech: 'Cada tabla es una tabla PostgreSQL real, consultable en SQL de solo lectura. Un servidor MCP y una API permiten conectar sus propias herramientas y asistentes. La aplicación está desarrollada con NestJS y Next.js.',
  techShort: 'Cada tabla es una tabla PostgreSQL real, consultable en SQL de solo lectura. Un servidor MCP y una API permiten conectar sus propias herramientas y asistentes.',
  viewTabs: { label: 'Elegir una vista', names: ['Cuadrícula', 'Kanban', 'Formulario', 'Galería', 'Calendario', 'Gantt'] },
  replay: "Repetir",
  mcp: {
    connector: "TblFlow conectado (MCP)",
    table: "Tabla · Pedidos",
    prompt: "¿Qué pedidos están pendientes de validación?",
    answer: "{{n}} pedidos pendientes de validación, {{total}} en total. ¿Los marco como validados? No se modifica nada sin su aprobación.",
  },
  scenes: { agentTitle: "Agente «Recordatorios»", autoConfirm: "Confirmar el pedido al cliente" },
  result: {
    label: "Resultado",
    title: "El tiempo recuperado se ve en el mapa",
    body: "Cada paso confiado a una automatización o a un agente aumenta la parte cubierta y el ahorro estimado, a partir de sus propios volúmenes y tarifas.",
  },
  views: {
    labels: ["Galería", "Calendario", "Gantt"],
    p: "Los mismos datos se ven en cuadrícula, kanban, formulario, galería, calendario o Gantt.",
    alt: "Una tabla de facturas y luego la misma tabla en kanban, formulario, galería, calendario de vencimientos y diagrama de Gantt.",
  },
  extra: {
    reassurance: 'Prueba de Esencial de 14 días, sin tarjeta bancaria. El diagnóstico de un proceso es gratuito.',
    audience: 'Pensado ante todo para las pymes, útil también para las microempresas y las empresas de mediana capitalización. Ver para:',
    trust: {
      items: [
        'Alojado en Viena (Unión Europea)',
        'Acuerdo de encargo de tratamiento (DPA)',
        'Exportación estándar de PostgreSQL (pg_dump)',
        'Registro de auditoría y permisos detallados',
        'Autoalojamiento posible (Enterprise)',
      ],
      link: 'Ver la página Confianza',
      linksLabel: 'Por perfil:',
    },
    tourTitle: 'El método en cinco pasos',
    modelChoice: 'Usted elige el modelo: la IA de TblFlow, con créditos, o su propia clave del proveedor que prefiera.',
    keep: {
      title: 'Lo que usted conserva',
      items: [
        'La relación con el cliente, la negociación y las decisiones',
        'Sus herramientas actuales, mientras le sirvan',
        'Sus datos, exportables en formato PostgreSQL estándar',
      ],
    },
    example: 'Ejemplo ficticio: los importes de esta pantalla son ilustrativos; los suyos se calculan con sus volúmenes y sus tarifas.',
    proof: {
      title: 'Lo que TblFlow sustituye',
      before: 'Hoy',
      after: 'Con TblFlow',
      rows: [
        { before: 'Una hoja de seguimiento que cada uno copia', after: 'Una tabla única, con sus vistas y sus permisos' },
        { before: 'Procedimientos dispersos, rara vez actualizados', after: 'Documentos indexados y un mapa de procesos' },
        { before: 'Recordatorios y traspasos de datos hechos a mano', after: 'Automatizaciones y agentes que usted valida' },
      ],
    },
    start: {
      title: 'Empezar en cuatro pasos',
      steps: [
        { title: 'Cree su espacio', body: 'Basta con una dirección de correo electrónico, sin tarjeta bancaria.' },
        { title: 'Describa o importe', body: 'Una necesidad en pocas frases, una plantilla o sus archivos CSV y Excel.' },
        { title: 'Conecte sus herramientas', body: 'Conecte las que conserve, al ritmo que le convenga.' },
        { title: 'Confíe una primera tarea', body: 'Una automatización o un agente, con su validación antes de cualquier acción sensible.' },
      ],
    },
    faq: [
      {
        question: '¿Qué ocurre al terminar la prueba?',
        answer: 'Sin suscripción, el espacio vuelve al plan Gratis. Si supera los límites del plan Gratis, pasa a solo lectura selectiva: la base más antigua sigue siendo modificable y solo el propietario puede escribir.',
      },
      {
        question: '¿Cuánto tiempo se tarda en empezar?',
        answer: 'Depende de su punto de partida. Una plantilla o la importación de un archivo proporcionan una base utilizable desde la primera sesión; cartografiar los procesos requiere reunir sus documentos y corregir el mapa propuesto.',
      },
    ],
    closing: {
      title: 'Vea el resultado aplicado a su actividad',
      body: 'Pruebe con sus propios datos o cuéntenos su necesidad.',
    },
  },
};

export default copy;
