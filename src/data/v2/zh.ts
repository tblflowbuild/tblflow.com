import type { V2Copy } from './types';

const copy: V2Copy = {
  badge: '全新介绍',
  banner: { text: '您正在查看 TblFlow 的全新介绍页。', link: '查看当前页面' },
  meta: {
    title: 'TblFlow — 数据、流程与工具，集中在一处',
    description:
      'TblFlow 全新介绍：表格式数据库、您的流程地图与已连接的工具。AI 提出建议，由您审批。',
  },
  hero: {
    title: '数据、流程与工具集中在一处。AI 提出建议，由您审批。',
    subtitle:
      'TblFlow 用一个统一的工作空间取代堆积的表格、彼此孤立的工具和重复录入：主导权在您手中，重复性工作交给 AI 准备。',
    cta: '14天试用，无需绑卡',
    ctaSecondary: '体验演示',
    trialNote: '14 天免费试用，无需信用卡。',
    tourLabel: '五步了解产品',
  },
  headerCta: '14 天试用',
  /** Pricing-grid buttons: one label per tier, not the hero's. */
  tierCta: { free: '创建免费账户', pro: '14天试用，无需绑卡', business: '选择团队版' },
  casesTitle: '从第一天到自动化的四种场景',
  cases: [
    {
      label: '理解',
      title: '终于看清公司是如何运转的',
      body: '上传您的流程文档并连接工具：TblFlow 会读取、建立索引并绘制您的流程地图。',
      points: ['在内部文档中搜索', '在地图上发现重复录入', '由您修正并补充数量和成本'],
    },
    {
      label: '构建',
      title: '从需求出发，即刻可用的业务数据库',
      body: '描述需求，或从模板开始（销售跟进、招聘、项目）：自动创建表格、关联和视图。',
      points: ['带示例数据的入门模板', '导入 CSV 和 Excel 文件', '内置您的业务规则'],
    },
    {
      label: '自动化',
      title: "报价被接受后自动生成订单，无需重复录入",
      body: "一条规则就够了：报价变为“已接受”时，订单随即创建并通知客户。需要阅读或撰写的任务交给智能体。",
      points: ['未经您批准，不执行任何敏感操作', '记录智能体做了什么、为什么这样做', '定时执行完成后发送通知'],
    },
    {
      label: '连接',
      title: '您的工具与 AI 助手，使用同一份数据',
      body: '为常用工具提供连接器，并支持从 Claude 安全访问，查询和更新您的表格。',
      points: ['连接器只读，写入受保护', '通过令牌访问，可随时撤销', '数据始终保留在您的空间内'],
    },
  ],
  controlTitle: '可控的 AI',
  control: [
    { title: '人工审批', body: '智能体提出建议；只有在您同意后才会执行，并清楚列出将要执行的具体内容。' },
    { title: '可追溯', body: '每次执行都有记录：谁提出了什么请求，读取了哪些数据。' },
    { title: '尊重权限', body: '智能体只能看到启动它的人有权查看的内容。' },
  ],
  roadmap: {
    title: '即将推出',
    note: '路线图，不含日期：这些功能尚未向所有人开放。',
    items: ['内置团队消息', '团队管理（日程、目标、冲刺）', '会议：纪要与提取的行动项', '电子发票'],
  },
  techTitle: '面向技术团队',
  tech: '每张表都是真正的 PostgreSQL 表，可用只读 SQL 查询。MCP 服务器和 API 可接入您自己的工具和助手。本应用基于 NestJS 和 Next.js 构建。',
  techShort: '每张表都是真正的 PostgreSQL 表，可用只读 SQL 查询。MCP 服务器和 API 可接入您自己的工具和助手。',
  viewTabs: { label: '选择视图', names: ['网格', '看板', '表单', '画廊', '日历', '甘特图'] },
  replay: "重新播放",
  mcp: {
    connector: "TblFlow 已连接（MCP）",
    table: "表格 · 订单",
    prompt: "哪些订单正在等待确认？",
    answer: "共 {{n}} 个订单待确认，合计 {{total}}。需要我将它们标记为已确认吗？未经您批准，不会更改任何内容。",
  },
  scenes: { agentTitle: "“催款”智能体", autoConfirm: "向客户确认订单" },
  result: {
    label: "成果",
    title: "节省的时间在地图上一目了然",
    body: "每一个交给自动化或智能体的步骤，都会根据您自己的数量和费率，提升覆盖比例和预估收益。",
  },
  views: {
    labels: ["画廊", "日历", "甘特图"],
    p: "同一份数据，可用网格、看板、表单、画廊、日历或甘特图查看。",
    alt: "一张发票表格，随后以看板、表单、画廊、到期日历和甘特图呈现同一张表。",
  },
  extra: {
    reassurance: 'Essential 14 天免费试用，无需绑卡。流程诊断免费。',
    audience: '首先面向中小企业（PME）设计，也适用于小微企业和中型企业。适合：',
    trust: {
      items: [
        '托管于维也纳（欧盟）',
        '数据处理协议（DPA）',
        '标准 PostgreSQL 导出（pg_dump）',
        '审计日志与精细权限',
        '支持自托管（企业版）',
      ],
      link: '查看信任页面',
      linksLabel: '按角色：',
    },
    tourTitle: '五步了解整个流程',
    modelChoice: '模型由您选择：TblFlow 自带的 AI（按额度计费），或您在所选服务商处获取的自有密钥。',
    keep: {
      title: '您依然掌控的',
      items: [
        '客户关系、谈判和决策',
        '现有工具，只要它们仍对您有用',
        '您的数据，可导出为标准 PostgreSQL 格式',
      ],
    },
    example: '虚构示例：本界面的金额仅供参考，您的金额将根据您的数量和费率计算。',
    proof: {
      title: 'TblFlow 替代什么',
      before: '现在',
      after: '使用 TblFlow 后',
      rows: [
        { before: '一张人人都在抄写的跟踪表格', after: '一张统一的表，带视图和权限' },
        { before: '分散的流程文档，很少更新', after: '已建立索引的文档和流程地图' },
        { before: '手动催办和延期', after: '您审批的自动化和智能体' },
      ],
    },
    start: {
      title: '四步开始',
      steps: [
        { title: '创建您的空间', body: '只需一个电子邮箱，无需绑卡。' },
        { title: '描述或导入', body: '用几句话描述需求，选择模板，或导入 CSV 和 Excel 文件。' },
        { title: '连接您的工具', body: '按您方便的节奏，连接您要保留的工具。' },
        { title: '交付第一项任务', body: '自动化或智能体，任何敏感操作前都需要您确认。' },
      ],
    },
    faq: [
      {
        question: '试用结束后会怎样？',
        answer: '没有订阅的话，空间会回到免费版。若超出免费版限额，将进入有限的只读状态：最早的数据库仍可编辑，只有所有者可以写入。',
      },
      {
        question: '需要多长时间才能开始？',
        answer: '取决于您的起点。使用模板或文件导入，第一次会议时即可得到可用的数据库；绘制流程地图则需要您收集文档并修正系统提出的地图。',
      },
    ],
    closing: {
      title: '看看它在您的业务中的效果',
      body: '用您自己的数据试试，或请告诉我们您的需求。',
    },
  },
};

export default copy;
