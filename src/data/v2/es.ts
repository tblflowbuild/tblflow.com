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
    cta: 'Probar gratis',
    ctaSecondary: 'Hablar con el equipo',
  },
  pillars: [
    {
      title: 'Datos bien ordenados',
      body: 'Tablas tan sencillas como una hoja de cálculo, con bases de datos reales debajo: vínculos entre tablas, formularios, calendarios, paneles.',
    },
    {
      title: 'Procesos visibles',
      body: 'El mapa de quién hace qué, con qué herramienta y dónde se vuelve a introducir la misma información, creado a partir de sus documentos y corregido por usted.',
    },
    {
      title: 'Herramientas conectadas',
      body: 'Sus herramientas actuales siguen conectadas: nada se detiene el día que empieza. Sus datos también son accesibles desde su asistente de IA.',
    },
  ],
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
      title: 'Un agente que prepara, usted que decide',
      body: 'Las tareas con regla sencilla pasan a automatización; las que exigen leer o redactar van a un agente.',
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
  tech: 'Cada tabla es una tabla PostgreSQL real, consultable en SQL de solo lectura. Un servidor MCP y una API permiten conectar sus propias herramientas y asistentes.',
  replay: "Repetir",
  mcp: {
    connector: "TblFlow conectado (MCP)",
    table: "Tabla · Facturas",
    prompt: "¿Qué facturas están vencidas este mes?",
    answer: "{{n}} facturas vencidas, {{total}} en total. ¿Preparo los recordatorios según su procedimiento? Nada sale sin su aprobación.",
  },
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
};

export default copy;
