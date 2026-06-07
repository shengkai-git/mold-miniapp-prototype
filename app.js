const molds = [
  {
    id: 1,
    code: "M2025120809",
    name: "空调外壳模",
    iotNo: "11120",
    type: "冲压模",
    supplier: "耀富模具有限公司",
    applyDate: "",
    onlineStatus: "未上线",
    applyStatus: "未申请",
    applicant: "",
    installDate: "",
    remark: "",
    auditStatus: "",
    auditOpinion: "",
    auditor: "",
    auditTime: "",
  },
  {
    id: 2,
    code: "M2025100915",
    name: "汽车前机盖",
    iotNo: "11119",
    type: "冲压模",
    supplier: "长联模具有限公司",
    applyDate: "2025-12-24 17:37:08",
    onlineStatus: "未上线",
    applyStatus: "已申请",
    applicant: "供应商",
    installDate: "2025-12-28",
    remark: "首批上线试运行",
    auditStatus: "待审核",
    auditOpinion: "",
    auditor: "",
    auditTime: "",
  },
  {
    id: 3,
    code: "M20260518019",
    name: "智慧模盒",
    iotNo: "G2605180001",
    type: "冲压模",
    supplier: "长联模具有限公司",
    applyDate: "2026-05-18 11:05:39",
    onlineStatus: "已上线",
    applyStatus: "已通过",
    applicant: "供应商",
    installDate: "2026-05-20",
    remark: "已完成安装",
    auditStatus: "已通过",
    auditOpinion: "同意上线",
    auditor: "admin",
    auditTime: "2026-05-18 14:20:18",
  },
  {
    id: 4,
    code: "M20251120020",
    name: "手机壳注塑模",
    iotNo: "11128",
    type: "注塑模",
    supplier: "浩洲模具有限公司",
    applyDate: "2025-12-20 11:50:18",
    onlineStatus: "已上线",
    applyStatus: "已通过",
    applicant: "供应商",
    installDate: "2025-12-17",
    remark: "测",
    auditStatus: "已通过",
    auditOpinion: "测",
    auditor: "admin",
    auditTime: "2025-12-20 11:52:34",
  },
  {
    id: 5,
    code: "M2025091507",
    name: "汽车后车门板",
    iotNo: "11118",
    type: "冲压模",
    supplier: "海盛模具有限公司",
    applyDate: "2025-12-08 15:12:34",
    onlineStatus: "未上线",
    applyStatus: "已驳回",
    applicant: "供应商",
    installDate: "2025-12-10",
    remark: "物联号重复",
    auditStatus: "已驳回",
    auditOpinion: "安装图片不清晰，请重新上传",
    auditor: "admin",
    auditTime: "2025-12-08 16:02:20",
  },
  {
    id: 6,
    code: "Q202605002",
    name: "侧围加强板模",
    iotNo: "Q202605002",
    type: "冲压模",
    supplier: "长联模具有限公司",
    applyDate: "",
    onlineStatus: "未上线",
    applyStatus: "未申请",
    applicant: "",
    installDate: "",
    remark: "",
    auditStatus: "",
    auditOpinion: "",
    auditor: "",
    auditTime: "",
  },
];

const state = {
  online: "全部",
  apply: "全部",
  keyword: "",
  runKeyword: "",
  warningKeyword: "",
  acceptKeyword: "",
  acceptStatus: "全部",
  transferKeyword: "",
  transferStatus: "全部",
  inventoryKeyword: "",
  inventoryStatus: "全部",
  inventoryResult: "全部",
  standardKeyword: "",
  standardJobType: "全部",
  standardMoldType: "全部",
  planTaskKeyword: "",
  planTaskStatus: "全部",
  planTaskType: "全部",
  unplannedTaskKeyword: "",
  unplannedTaskType: "全部",
  unplannedTaskResult: "全部",
  repairKeyword: "",
  repairStatus: "全部",
  repairDate: "",
  page: "module",
  activeMoldId: null,
  withdrawMoldId: null,
  activeAcceptanceId: null,
  activeTransferId: null,
  activeInventoryId: null,
  inventorySurplusRows: 1,
  activeStandardId: null,
  deleteStandardId: null,
  standardDraft: null,
  standardMode: "新增",
  activePlanTaskId: null,
  activeUnplannedTaskId: null,
  deleteUnplannedTaskId: null,
  unplannedDraft: null,
  unplannedMode: "新增",
  subDrawerContext: "",
  activeRepairId: null,
  repairDraft: null,
  repairMode: "新增",
};

const runReports = [
  {
    id: 1,
    code: "M20260518019",
    name: "智慧模盒",
    iotNo: "G2605180001",
    productionStatus: "生产中",
    lastTime: "2026-06-02 09:18:22",
    engineeringCycle: "35.6",
    moldingCycle: "32.4",
    totalCloses: "12,806",
    designLife: "300,000",
    lifeWarnings: "1",
    removeFlag: "否",
    lastRemoveTime: "—",
    battery: "86",
    signal: "92%",
    history: [
      ["2026-06-02 09:18:22", "生产中", "35.6", "32.4", "12,806", "300,000", "1", "否", "—", "86", "92%"],
      ["2026-06-02 09:08:20", "生产中", "35.8", "32.9", "12,790", "300,000", "1", "否", "—", "87", "90%"],
      ["2026-06-02 08:58:20", "待机", "36.1", "33.1", "12,775", "300,000", "1", "否", "—", "87", "89%"],
    ],
  },
  {
    id: 2,
    code: "M20251120020",
    name: "手机壳注塑模",
    iotNo: "11128",
    productionStatus: "待机",
    lastTime: "2026-06-02 08:56:10",
    engineeringCycle: "45.0",
    moldingCycle: "41.2",
    totalCloses: "8,390",
    designLife: "200,000",
    lifeWarnings: "0",
    removeFlag: "否",
    lastRemoveTime: "—",
    battery: "74",
    signal: "84%",
    history: [
      ["2026-06-02 08:56:10", "待机", "45.0", "41.2", "8,390", "200,000", "0", "否", "—", "74", "84%"],
      ["2026-06-02 08:46:10", "生产中", "44.8", "40.8", "8,377", "200,000", "0", "否", "—", "75", "83%"],
      ["2026-06-02 08:36:10", "生产中", "45.1", "40.9", "8,360", "200,000", "0", "否", "—", "75", "82%"],
    ],
  },
  {
    id: 3,
    code: "M2025091507",
    name: "汽车后车门板",
    iotNo: "11118",
    productionStatus: "异常",
    lastTime: "2026-06-02 08:42:31",
    engineeringCycle: "60.0",
    moldingCycle: "58.7",
    totalCloses: "4,118",
    designLife: "180,000",
    lifeWarnings: "3",
    removeFlag: "是",
    lastRemoveTime: "2026-05-28 16:10:22",
    battery: "41",
    signal: "63%",
    history: [
      ["2026-06-02 08:42:31", "异常", "60.0", "58.7", "4,118", "180,000", "3", "是", "2026-05-28 16:10:22", "41", "63%"],
      ["2026-06-02 08:32:31", "生产中", "55.0", "52.1", "4,104", "180,000", "2", "否", "2026-05-28 16:10:22", "43", "67%"],
      ["2026-06-02 08:22:31", "生产中", "51.0", "48.8", "4,090", "180,000", "2", "否", "2026-05-28 16:10:22", "45", "70%"],
    ],
  },
];

const warnings = [
  {
    id: 1,
    rule: "非法拆除预警",
    description: "模盒上报拆除标志为1",
    setting: "=1.0000",
    alarmLevel: "2",
    code: "M2025091507",
    name: "瓶盖模",
    moldType: "注塑模",
    warningTime: "2026-06-02 13:45:22",
    confirmTime: "-",
    confirmer: "-",
    curve: [
      ["2026-06-02 07:50:46", 0, "预警前"],
      ["2026-06-02 09:48:59", 0, "预警前"],
      ["2026-06-02 13:45:22", 1, "预警点"],
      ["2026-06-02 15:45:20", 1, "预警后"],
      ["2026-06-02 17:45:18", 1, "预警后"],
    ],
  },
  {
    id: 2,
    rule: "非法拆除预警",
    description: "模盒上报拆除标志为1",
    setting: "=1.0000",
    alarmLevel: "2",
    code: "M20251120020",
    name: "手机壳注塑模",
    moldType: "注塑模",
    warningTime: "2026-06-02 11:47:10",
    confirmTime: "-",
    confirmer: "-",
    curve: [
      ["2026-06-02 05:52:31", 0, "预警前"],
      ["2026-06-02 07:50:46", 0, "预警前"],
      ["2026-06-02 11:47:10", 1, "预警点"],
      ["2026-06-02 13:45:22", 1, "预警后"],
      ["2026-06-02 15:45:20", 1, "预警后"],
    ],
  },
  {
    id: 3,
    rule: "非法拆除预警",
    description: "模盒上报拆除标志为1",
    setting: "=1.0000",
    alarmLevel: "2",
    code: "M20260518019",
    name: "智慧模盒",
    moldType: "注塑模",
    warningTime: "2026-06-02 09:48:59",
    confirmTime: "-",
    confirmer: "-",
    curve: [
      ["2026-06-02 01:56:10", 0, "预警前"],
      ["2026-06-02 05:52:31", 0, "预警前"],
      ["2026-06-02 09:48:59", 1, "预警点"],
      ["2026-06-02 11:47:10", 1, "预警后"],
      ["2026-06-02 13:45:22", 1, "预警后"],
    ],
  },
  {
    id: 4,
    rule: "模具离线预警",
    description: "模盒超过30分钟未上报运行数据",
    setting: ">30分钟",
    alarmLevel: "2",
    code: "M20251028009",
    name: "空调外壳模",
    moldType: "冲压模",
    warningTime: "2026-06-03 08:30:12",
    confirmTime: "-",
    confirmer: "-",
    curve: [["08:00", 1, "预警前"], ["08:10", 1, "预警前"], ["08:30", 0, "预警点"], ["08:50", 0, "预警后"], ["09:10", 0, "预警后"]],
  },
  {
    id: 5,
    rule: "成型周期异常预警",
    description: "成型周期超过标准周期阈值",
    setting: ">20s",
    alarmLevel: "2",
    code: "M20251120020",
    name: "手机壳注塑模",
    moldType: "注塑模",
    warningTime: "2026-06-03 08:42:18",
    confirmTime: "-",
    confirmer: "-",
    curve: [["08:00", 0, "预警前"], ["08:10", 0, "预警前"], ["08:42", 1, "预警点"], ["09:00", 1, "预警后"], ["09:20", 1, "预警后"]],
  },
  {
    id: 6,
    rule: "报废预警",
    description: "累计合模数达到工程设计寿命",
    setting: ">=设计寿命",
    alarmLevel: "1",
    code: "M20260518019",
    name: "智慧模盒",
    moldType: "冲压模",
    warningTime: "2026-06-03 09:05:22",
    confirmTime: "-",
    confirmer: "-",
    curve: [["08:00", 0, "预警前"], ["08:30", 0, "预警前"], ["09:05", 1, "预警点"], ["09:30", 1, "预警后"], ["10:00", 1, "预警后"]],
  },
];

const acceptanceMaterials = [
  ["产品照片", "JPG、JPEG、PNG格式"],
  ["模具照片", "JPG、JPEG、PNG格式"],
  ["模具运行监控数据", "JPG、JPEG、PNG格式"],
  ["试模记录", "DOC、DOCX、XLS、XLSX、PDF格式"],
  ["尺寸检测报告", "DOC、DOCX、XLS、XLSX、PDF格式"],
  ["材质证明", "DOC、DOCX、XLS、XLSX、PDF格式"],
  ["自检合格单", "DOC、DOCX、XLS、XLSX、PDF格式"],
  ["开模前的技术确认资料", "DOC、DOCX、XLS、XLSX、PDF格式"],
  ["模具2D图纸", "DOC、DOCX、XLS、XLSX、PDF格式"],
  ["模具3D图纸", "DOC、DOCX、XLS、XLSX、PDF格式"],
  ["模具使用说明书", "DOC、DOCX、XLS、XLSX、PDF格式"],
];

const acceptances = [
  { id: 1, code: "M20251120020", name: "手机壳注塑模", type: "注塑模", supplier: "浩洲模具有限公司", owner: "资产方", manufactureDate: "-", product: "-", size: "-", weight: "-", spareParts: "否", applyDate: "", acceptStatus: "未验收", applyStatus: "未申请", materials: [] },
  { id: 2, code: "M20260518025", name: "瓶盖模", type: "注塑模", supplier: "海盛模具有限公司", owner: "zhangq", manufactureDate: "-", product: "-", size: "480*600*500", weight: "5.6", spareParts: "否", applyDate: "", acceptStatus: "未验收", applyStatus: "未申请", materials: [] },
  { id: 3, code: "M20260518019", name: "智慧模盒", type: "冲压模", supplier: "长联模具有限公司", owner: "资产方", manufactureDate: "-", product: "-", size: "-", weight: "-", spareParts: "否", applyDate: "2026-05-18 11:02:21", acceptStatus: "已验收", applyStatus: "已通过", materials: acceptanceMaterials.map(([name, format], index) => ({ name, format, file: index === 0 ? "屏幕截图 2026-03-13 093617.png" : `${name}资料.pdf`, status: "已通过", auditor: "admin", auditTime: "2026-05-18 11:03:59", opinion: "通过" })) },
  { id: 4, code: "M2025102809", name: "空调外壳模", type: "冲压模", supplier: "耀富模具有限公司", owner: "供应商", manufactureDate: "-", product: "-", size: "-", weight: "-", spareParts: "否", applyDate: "2026-06-02 09:15:18", acceptStatus: "未验收", applyStatus: "已申请", materials: acceptanceMaterials.slice(0, 5).map(([name, format]) => ({ name, format, file: `${name}资料.pdf`, status: "待审核", auditor: "-", auditTime: "-", opinion: "-" })) },
  { id: 5, code: "Q202605001", name: "-", type: "单型腔两板模", supplier: "长联模具有限公司", owner: "供应商", manufactureDate: "-", product: "-", size: "-", weight: "-", spareParts: "否", applyDate: "2026-05-20 10:20:18", acceptStatus: "未验收", applyStatus: "已驳回", materials: acceptanceMaterials.slice(0, 3).map(([name, format]) => ({ name, format, file: `${name}资料.pdf`, status: "已驳回", auditor: "admin", auditTime: "2026-05-20 11:05:09", opinion: "材料不完整，请补充后重新提交" })) },
];

const transferChecks = [
  "模具外观、铭牌是否达标",
  "产品尺寸检测是否符合图纸要求",
  "产品外观精细化是否合格",
  "模具动作验证是否合格",
  "出厂验收资料是否齐全",
  "模具使用可靠性是否符合要求",
  "模具零配件是否齐全",
  "模具基础信息是否一致",
  "是否符合要求的成型周期、能否自动化等",
  "模具物联模块是否安装到位、系统编号与实物一致并可正常使用",
];

const transfers = [
  {
    id: 1,
    orderNo: "DB2025120801",
    code: "M2025092703",
    name: "汽车前门件模",
    type: "单型腔两板模",
    weight: "8",
    outOrg: "mim",
    inOrg: "mim",
    owner: "资产方",
    createTime: "2025-12-08 13:41:37",
    status: "调拨结束",
    acceptStatus: "调拨结束",
    acceptTime: "2025-12-09 09:39:36",
    cycle: "18",
    size: "960*720*580",
    spareParts: "否",
    path: ["山东省", "河北省", "辽宁省", "吉林省"],
  },
  {
    id: 2,
    orderNo: "DB2025120901",
    code: "M2025100915",
    name: "汽车前机盖",
    type: "冲压模",
    weight: "10",
    outOrg: "mim",
    inOrg: "mim",
    owner: "资产方",
    createTime: "2025-12-09 09:23:55",
    status: "调拨成功",
    acceptStatus: "调拨成功",
    acceptTime: "2025-12-09 10:18:21",
    cycle: "22",
    size: "1200*850*620",
    spareParts: "否",
    path: ["青岛仓", "济南中转", "天津中转", "长春工厂"],
  },
  {
    id: 3,
    orderNo: "DB2025122001",
    code: "M2025081507",
    name: "洗衣机外壳模",
    type: "注塑模",
    weight: "5.6",
    outOrg: "mim",
    inOrg: "mim",
    owner: "资产方",
    createTime: "2025-12-20 10:10:36",
    status: "调拨中",
    acceptStatus: "调入确认",
    acceptTime: "2025-12-20 10:10:36",
    cycle: "20",
    size: "880*640*560",
    spareParts: "否",
    path: ["山东省", "天津市", "沈阳市", "长春市"],
  },
  {
    id: 4,
    orderNo: "DB2026051801",
    code: "M20260518019",
    name: "智慧模盒",
    type: "冲压模",
    weight: "-",
    outOrg: "mim",
    inOrg: "mim",
    owner: "资产方",
    createTime: "2026-05-18 11:04:17",
    status: "调拨中",
    acceptStatus: "调入确认",
    acceptTime: "2026-05-18 11:04:17",
    cycle: "-",
    size: "-",
    spareParts: "否",
    path: ["烟台仓", "潍坊服务点", "济南中转", "长春工厂"],
  },
];

const inventoryTasks = [
  { id: 1, planNo: "PD2025122501", planName: "使用商模具月度盘点", taskNo: "PD2025122501001", taskName: "使用商模具月度盘点第一批次", user: "长虹模具", deadline: "2026-01-25", status: "待盘点", result: "正常", should: 26, found: 0, lost: 0, surplus: 0 },
  { id: 2, planNo: "PD2025112501", planName: "使用商模具月度盘点", taskNo: "PD2025112501002", taskName: "使用商模具月度盘点第二批次", user: "正钢模具", deadline: "2026-12-25", status: "盘点完成", result: "盘亏", should: 18, found: 17, lost: 1, surplus: 0 },
  { id: 3, planNo: "PD2025112501", planName: "使用商模具月度盘点", taskNo: "PD2025112501003", taskName: "使用商模具月度盘点第三批次", user: "振兴模具", deadline: "2026-12-25", status: "盘点中", result: "盘盈", should: 11, found: 13, lost: 0, surplus: 2 },
  { id: 4, planNo: "PD2025112502", planName: "使用商模具月度盘点", taskNo: "PD2025112501002", taskName: "使用商模具月度盘点第二批次", user: "东辉模具", deadline: "2025-12-25", status: "超期未完成", result: "盘亏", should: 11, found: 5, lost: 6, surplus: 0 },
];

const standardMolds = [
  { code: "M20251028009", name: "空调外壳模", type: "冲压模", status: "正常", useDate: "-", life: "30000", closeCount: "0" },
  { code: "M20251120020", name: "手机壳注塑模", type: "注塑模", status: "正常", useDate: "-", life: "20000", closeCount: "140" },
];

const standardDetails = [
  { name: "日常保养规范", content: "保养流程步骤", check: "外表、型腔" },
];

const jobStandards = [
  {
    id: 1,
    no: "ZY2025122403",
    name: "冲压模具保养作业标准",
    jobType: "保养",
    moldType: "冲压模",
    moldCount: 3,
    molds: [
      ...standardMolds,
      { code: "M2025092703", name: "汽车前门件模", type: "单型腔两板模", status: "正常", useDate: "-", life: "25000", closeCount: "520" },
    ],
    details: standardDetails,
    attachments: ["保养作业指导图.png"],
  },
  {
    id: 2,
    no: "ZY2026010601",
    name: "压铸模具润滑作业标准",
    jobType: "润滑",
    moldType: "压铸模",
    moldCount: 2,
    molds: [
      { code: "M2025100915", name: "汽车前机盖", type: "压铸模", status: "正常", useDate: "-", life: "26000", closeCount: "230" },
      { code: "M20260518019", name: "智慧模盒", type: "压铸模", status: "正常", useDate: "-", life: "22000", closeCount: "96" },
    ],
    details: [{ name: "润滑作业要求", content: "润滑点位、油品型号、作业频次", check: "滑块、导柱、型腔" }],
    attachments: ["润滑标准示意图.png"],
  },
];

const planTasks = [
  {
    id: 1,
    no: "WB20260108345128",
    name: "第二百八十八批次",
    type: "保养",
    moldCode: "M20251120020",
    moldName: "手机壳注塑模",
    moldType: "注塑模",
    moldGroup: "",
    moldStatus: "正常",
    closeCount: "0",
    cycle: "-",
    standardId: 1,
    expectedUser: "保养班组",
    expectedTime: "2026-01-08",
    status: "待执行",
    actualUser: "",
    actualTime: "",
    duration: "-",
    result: "-",
    maintenanceStatus: "",
  },
  {
    id: 2,
    no: "WB20260108345028",
    name: "第二百八十八批次",
    type: "保养",
    moldCode: "M20251120020",
    moldName: "手机壳注塑模",
    moldType: "注塑模",
    moldGroup: "",
    moldStatus: "正常",
    closeCount: "140",
    cycle: "-",
    standardId: 1,
    expectedUser: "巡检班组",
    expectedTime: "2026-01-08",
    status: "执行中",
    actualUser: "巡检班组",
    actualTime: "2026-01-08 09:20:16",
    duration: "18分钟",
    result: "执行中",
    maintenanceStatus: "执行中",
  },
  {
    id: 3,
    no: "WB20260108344928",
    name: "第二百八十八批次",
    type: "检修",
    moldCode: "M20251120020",
    moldName: "手机壳注塑模",
    moldType: "注塑模",
    moldGroup: "",
    moldStatus: "正常",
    closeCount: "140",
    cycle: "-",
    standardId: 2,
    expectedUser: "巡检班组",
    expectedTime: "2026-01-08",
    status: "已完成",
    actualUser: "巡检班组",
    actualTime: "2026-01-08 10:12:38",
    duration: "32分钟",
    result: "正常",
    maintenanceStatus: "正常",
  },
  {
    id: 4,
    no: "WB20260108345628",
    name: "第二百八十九批次",
    type: "保养",
    moldCode: "M20251120020",
    moldName: "手机壳注塑模",
    moldType: "注塑模",
    moldGroup: "",
    moldStatus: "正常",
    closeCount: "0",
    cycle: "-",
    standardId: 1,
    expectedUser: "保养班组",
    expectedTime: "2026-01-08",
    status: "待执行",
    actualUser: "",
    actualTime: "",
    duration: "-",
    result: "-",
    maintenanceStatus: "",
  },
  {
    id: 5,
    no: "WB20260108345528",
    name: "第二百八十八批次",
    type: "保养",
    moldCode: "M20251120020",
    moldName: "手机壳注塑模",
    moldType: "注塑模",
    moldGroup: "",
    moldStatus: "正常",
    closeCount: "0",
    cycle: "-",
    standardId: 1,
    expectedUser: "保养班组",
    expectedTime: "2026-01-08",
    status: "已逾期",
    actualUser: "",
    actualTime: "",
    duration: "-",
    result: "-",
    maintenanceStatus: "",
  },
  {
    id: 6,
    no: "WB20260108345228",
    name: "第二百八十八批次",
    type: "保养",
    moldCode: "M20251120020",
    moldName: "手机壳注塑模",
    moldType: "注塑模",
    moldGroup: "",
    moldStatus: "正常",
    closeCount: "140",
    cycle: "-",
    standardId: 1,
    expectedUser: "保养班组",
    expectedTime: "2026-01-08",
    status: "已关闭",
    actualUser: "保养班组",
    actualTime: "2026-01-08 11:20:08",
    duration: "0分钟",
    result: "已关闭",
    maintenanceStatus: "异常",
  },
];

const unplannedTasks = [
  {
    id: 1,
    no: "WR2026011501",
    name: "车间注塑模具点检",
    type: "点检",
    duration: "当天",
    expectedUser: "张强",
    expectedTime: "2025-12-24 18:00:00",
    actualUser: "",
    actualTime: "",
    result: "未执行",
    molds: [
      { code: "M20250618025", name: "瓶盖模", type: "注塑模", status: "正常", useDate: "-", life: "50000", closeCount: "-", standardId: 2, maintenanceStatus: "" },
      { code: "M20251028009", name: "空调外壳模", type: "冲压模", status: "正常", useDate: "-", life: "30000", closeCount: "-", standardId: 1, maintenanceStatus: "" },
      { code: "M20251120020", name: "手机壳注塑模", type: "注塑模", status: "正常", useDate: "-", life: "20000", closeCount: "-", standardId: 1, maintenanceStatus: "" },
    ],
  },
  {
    id: 2,
    no: "WR2026011601",
    name: "压铸模异常复检",
    type: "维修",
    duration: "当天",
    expectedUser: "李明",
    expectedTime: "2025-12-25 09:00:00",
    actualUser: "李明",
    actualTime: "2025-12-25 10:18:22",
    result: "异常",
    molds: [
      { code: "M20260518019", name: "智慧模盒", type: "压铸模", status: "正常", useDate: "-", life: "22000", closeCount: "96", standardId: 2, maintenanceStatus: "异常" },
    ],
  },
];

const repairOrders = [
  { id: 1, no: "WX2026011401", moldCode: "M20250618025", moldName: "瓶盖模", moldType: "注塑模", moldGroup: "--", moldStatus: "正常", useDate: "--", faultType: "磨损", faultPart: "型腔", severity: "轻微", priority: "中", description: "模具磨损导致表面粗糙，影响生产作业", contact: "使用商用户", phone: "13860943678", owner: "海盛模具有限公司", repairDays: "2", photo: "故障照片.png", applyTime: "2026-01-14", applyStatus: "已申请", applicant: "使用商用户", approver: "王工", auditTime: "2026-01-14 10:20:18", auditOpinion: "待审批" },
  { id: 2, no: "WX2026011002", moldCode: "M20251028009", moldName: "空调外壳模", moldType: "冲压模", moldGroup: "--", moldStatus: "正常", useDate: "--", faultType: "磨损", faultPart: "导柱", severity: "轻微", priority: "中", description: "导柱磨损，需补充照片后重新申请", contact: "使用商用户", phone: "13860943678", owner: "耀富模具有限公司", repairDays: "2", photo: "加载失败", applyTime: "2026-01-10", applyStatus: "已驳回", applicant: "使用商用户", approver: "admin", auditTime: "2026-01-10 15:28:16", auditOpinion: "报修照片不清晰，请重新上传" },
  { id: 3, no: "WX2025122504", moldCode: "M2025081507", moldName: "洗衣机外壳模", moldType: "注塑模", moldGroup: "--", moldStatus: "正常", useDate: "--", faultType: "开裂", faultPart: "外壳", severity: "一般", priority: "中", description: "模具外壳开裂，申请维修", contact: "张强", phone: "13900008888", owner: "浩洲模具有限公司", repairDays: "3", photo: "故障照片.png", applyTime: "2025-12-25", applyStatus: "已通过", applicant: "张强", approver: "admin", auditTime: "2025-12-25 11:03:20", auditOpinion: "同意报修" },
];

const els = {
  appScreen: document.querySelector("#appScreen"),
  loginPage: document.querySelector("#loginPage"),
  loginBtn: document.querySelector("#loginBtn"),
  list: document.querySelector("#moldList"),
  pageTitle: document.querySelector("#pageTitle"),
  backBtn: document.querySelector("#backBtn"),
  moreBtn: document.querySelector("#moreBtn"),
  accountMenu: document.querySelector("#accountMenu"),
  logoutBtn: document.querySelector("#logoutBtn"),
  homePage: document.querySelector("#homePage"),
  moduleHome: document.querySelector("#moduleHome"),
  assetHome: document.querySelector("#assetHome"),
  maintenanceHome: document.querySelector("#maintenanceHome"),
  applyPage: document.querySelector("#applyPage"),
  runPage: document.querySelector("#runPage"),
  warningPage: document.querySelector("#warningPage"),
  acceptPage: document.querySelector("#acceptPage"),
  transferPage: document.querySelector("#transferPage"),
  inventoryPage: document.querySelector("#inventoryPage"),
  standardPage: document.querySelector("#standardPage"),
  planTaskPage: document.querySelector("#planTaskPage"),
  unplannedTaskPage: document.querySelector("#unplannedTaskPage"),
  repairPage: document.querySelector("#repairPage"),
  keyword: document.querySelector("#keywordInput"),
  applyScan: document.querySelector("#applyScanBtn"),
  reset: document.querySelector("#resetBtn"),
  runKeyword: document.querySelector("#runKeywordInput"),
  runScan: document.querySelector("#runScanBtn"),
  runReset: document.querySelector("#runResetBtn"),
  runList: document.querySelector("#runList"),
  runCount: document.querySelector("#runCount"),
  warningKeyword: document.querySelector("#warningKeywordInput"),
  warningScan: document.querySelector("#warningScanBtn"),
  warningReset: document.querySelector("#warningResetBtn"),
  warningList: document.querySelector("#warningList"),
  warningCount: document.querySelector("#warningCount"),
  acceptKeyword: document.querySelector("#acceptKeywordInput"),
  acceptScan: document.querySelector("#acceptScanBtn"),
  acceptReset: document.querySelector("#acceptResetBtn"),
  acceptList: document.querySelector("#acceptList"),
  acceptCount: document.querySelector("#acceptCount"),
  transferKeyword: document.querySelector("#transferKeywordInput"),
  transferScan: document.querySelector("#transferScanBtn"),
  transferReset: document.querySelector("#transferResetBtn"),
  transferList: document.querySelector("#transferList"),
  transferCount: document.querySelector("#transferCount"),
  inventoryKeyword: document.querySelector("#inventoryKeywordInput"),
  inventoryReset: document.querySelector("#inventoryResetBtn"),
  inventoryStatus: document.querySelector("#inventoryStatusFilter"),
  inventoryResult: document.querySelector("#inventoryResultFilter"),
  inventoryList: document.querySelector("#inventoryList"),
  inventoryCount: document.querySelector("#inventoryCount"),
  standardKeyword: document.querySelector("#standardKeywordInput"),
  standardScan: document.querySelector("#standardScanBtn"),
  standardReset: document.querySelector("#standardResetBtn"),
  standardJobType: document.querySelector("#standardJobTypeFilter"),
  standardMoldType: document.querySelector("#standardMoldTypeFilter"),
  standardList: document.querySelector("#standardList"),
  standardCount: document.querySelector("#standardCount"),
  addStandard: document.querySelector("#addStandardBtn"),
  planTaskKeyword: document.querySelector("#planTaskKeywordInput"),
  planTaskScan: document.querySelector("#planTaskScanBtn"),
  planTaskReset: document.querySelector("#planTaskResetBtn"),
  planTaskStatus: document.querySelector("#planTaskStatusFilter"),
  planTaskType: document.querySelector("#planTaskTypeFilter"),
  planTaskList: document.querySelector("#planTaskList"),
  planTaskCount: document.querySelector("#planTaskCount"),
  unplannedTaskKeyword: document.querySelector("#unplannedTaskKeywordInput"),
  unplannedTaskScan: document.querySelector("#unplannedTaskScanBtn"),
  unplannedTaskReset: document.querySelector("#unplannedTaskResetBtn"),
  unplannedTaskType: document.querySelector("#unplannedTaskTypeFilter"),
  unplannedTaskResult: document.querySelector("#unplannedTaskResultFilter"),
  unplannedTaskList: document.querySelector("#unplannedTaskList"),
  unplannedTaskCount: document.querySelector("#unplannedTaskCount"),
  addUnplannedTask: document.querySelector("#addUnplannedTaskBtn"),
  repairKeyword: document.querySelector("#repairKeywordInput"),
  repairScan: document.querySelector("#repairScanBtn"),
  repairReset: document.querySelector("#repairResetBtn"),
  repairStatus: document.querySelector("#repairStatusFilter"),
  repairDate: document.querySelector("#repairDateFilter"),
  repairList: document.querySelector("#repairList"),
  repairCount: document.querySelector("#repairCount"),
  addRepair: document.querySelector("#addRepairBtn"),
  resultCount: document.querySelector("#resultCount"),
  pendingCount: document.querySelector("#pendingCount"),
  onlineCount: document.querySelector("#onlineCount"),
  offlineCount: document.querySelector("#offlineCount"),
  applyDrawer: document.querySelector("#applyDrawer"),
  detailDrawer: document.querySelector("#detailDrawer"),
  detailTitle: document.querySelector("#detailTitle"),
  detailBody: document.querySelector("#detailBody"),
  curveDrawer: document.querySelector("#curveDrawer"),
  curveBody: document.querySelector("#curveBody"),
  acceptDrawer: document.querySelector("#acceptDrawer"),
  acceptDrawerTitle: document.querySelector("#acceptDrawerTitle"),
  acceptBody: document.querySelector("#acceptBody"),
  materialDrawer: document.querySelector("#materialDrawer"),
  materialTitle: document.querySelector("#materialTitle"),
  materialBody: document.querySelector("#materialBody"),
  transferDrawer: document.querySelector("#transferDrawer"),
  transferDrawerTitle: document.querySelector("#transferDrawerTitle"),
  transferBody: document.querySelector("#transferBody"),
  inventoryDrawer: document.querySelector("#inventoryDrawer"),
  inventoryDrawerTitle: document.querySelector("#inventoryDrawerTitle"),
  inventoryBody: document.querySelector("#inventoryBody"),
  inventoryDetailDrawer: document.querySelector("#inventoryDetailDrawer"),
  inventoryDetailBody: document.querySelector("#inventoryDetailBody"),
  standardDrawer: document.querySelector("#standardDrawer"),
  standardDrawerTitle: document.querySelector("#standardDrawerTitle"),
  standardBody: document.querySelector("#standardBody"),
  standardSubDrawer: document.querySelector("#standardSubDrawer"),
  standardSubTitle: document.querySelector("#standardSubTitle"),
  standardSubBody: document.querySelector("#standardSubBody"),
  planTaskDrawer: document.querySelector("#planTaskDrawer"),
  planTaskDrawerTitle: document.querySelector("#planTaskDrawerTitle"),
  planTaskBody: document.querySelector("#planTaskBody"),
  unplannedTaskDrawer: document.querySelector("#unplannedTaskDrawer"),
  unplannedTaskDrawerTitle: document.querySelector("#unplannedTaskDrawerTitle"),
  unplannedTaskBody: document.querySelector("#unplannedTaskBody"),
  repairDrawer: document.querySelector("#repairDrawer"),
  repairDrawerTitle: document.querySelector("#repairDrawerTitle"),
  repairBody: document.querySelector("#repairBody"),
  confirmDialog: document.querySelector("#confirmDialog"),
  standardDeleteDialog: document.querySelector("#standardDeleteDialog"),
  unplannedDeleteDialog: document.querySelector("#unplannedDeleteDialog"),
  toast: document.querySelector("#toast"),
  applyForm: document.querySelector("#applyForm"),
  applyMoldCode: document.querySelector("#applyMoldCode"),
  applyMoldName: document.querySelector("#applyMoldName"),
  applyWorkCenter: document.querySelector("#applyWorkCenter"),
};

function showPage(page) {
  state.page = page;
  els.appScreen.classList.toggle("login-mode", state.page === "login");
  els.loginPage.classList.toggle("hidden", state.page !== "login");
  els.homePage.classList.toggle("hidden", state.page !== "home");
  els.moduleHome.classList.toggle("hidden", state.page !== "module");
  els.assetHome.classList.toggle("hidden", state.page !== "asset");
  els.maintenanceHome.classList.toggle("hidden", state.page !== "maintenance");
  els.applyPage.classList.toggle("hidden", state.page !== "apply");
  els.runPage.classList.toggle("hidden", state.page !== "run");
  els.warningPage.classList.toggle("hidden", state.page !== "warning");
  els.acceptPage.classList.toggle("hidden", state.page !== "accept");
  els.transferPage.classList.toggle("hidden", state.page !== "transfer");
  els.inventoryPage.classList.toggle("hidden", state.page !== "inventory");
  els.standardPage.classList.toggle("hidden", state.page !== "standard");
  els.planTaskPage.classList.toggle("hidden", state.page !== "planTask");
  els.unplannedTaskPage.classList.toggle("hidden", state.page !== "unplannedTask");
  els.repairPage.classList.toggle("hidden", state.page !== "repair");
  const titleMap = {
    login: "登录",
    home: "首页",
    module: "模具监控",
    asset: "资产管理",
    maintenance: "模具维保",
    apply: "模具上线申请",
    run: "运行监控",
    warning: "监控预警",
    accept: "模具验收申请",
    transfer: "调拨过程管理",
    inventory: "盘点任务执行",
    standard: "作业标准库",
    planTask: "计划维保任务",
    unplannedTask: "非计划维保任务",
    repair: "模具故障报修",
  };
  els.pageTitle.textContent = titleMap[state.page];
  els.backBtn.classList.toggle("hidden", state.page === "home" || state.page === "login");
  els.accountMenu.classList.add("hidden");
  document.querySelectorAll(".bottom-tab").forEach((button) => {
    let activePage = state.page;
    if (["apply", "run", "warning"].includes(state.page)) activePage = "module";
    if (["accept", "transfer", "inventory"].includes(state.page)) activePage = "asset";
    if (["standard", "planTask", "unplannedTask", "repair"].includes(state.page)) activePage = "maintenance";
    button.classList.toggle("active", button.dataset.page === activePage);
  });
}

function goBack() {
  if (["apply", "run", "warning"].includes(state.page)) {
    showPage("module");
    return;
  }
  if (["accept", "transfer", "inventory"].includes(state.page)) {
    showPage("asset");
    return;
  }
  if (["standard", "planTask", "unplannedTask", "repair"].includes(state.page)) {
    showPage("maintenance");
    return;
  }
  showPage("home");
}

function setRunFocus(keyword, message) {
  state.runKeyword = keyword;
  els.runKeyword.value = keyword;
  renderRunList();
  showPage("run");
  showToast(message);
}

function setWarningFocus(keyword, message) {
  state.warningKeyword = keyword;
  els.warningKeyword.value = keyword;
  renderWarningList();
  showPage("warning");
  showToast(message);
}

function setPlanTaskFocus(status, message) {
  state.planTaskKeyword = "";
  state.planTaskStatus = status;
  state.planTaskType = "全部";
  els.planTaskKeyword.value = "";
  els.planTaskStatus.value = status;
  els.planTaskType.value = "全部";
  renderPlanTaskList();
  showPage("planTask");
  showToast(message);
}

function setRepairFocus(message) {
  state.repairKeyword = "";
  state.repairStatus = "已申请";
  state.repairDate = "";
  els.repairKeyword.value = "";
  els.repairStatus.value = "已申请";
  els.repairDate.value = "";
  renderRepairList();
  showPage("repair");
  showToast(message);
}

function handleHomeStat(target) {
  const actions = {
    moldCount: () => {
      showPage("asset");
      showToast("已进入资产管理，可查看全部模具资产功能");
    },
    iot: () => setRunFocus("", "已定位模具物联运行监控列表"),
    offline: () => setWarningFocus("离线", "已定位模具离线预警数据"),
    cycle: () => setWarningFocus("成型周期", "已定位成型周期预警数据"),
    production: () => setRunFocus("生产", "已定位今日生产状态数据"),
    maintenance: () => setPlanTaskFocus("待执行", "已定位待保养任务"),
    repair: () => setRepairFocus("已定位维修中/未完成报修数据"),
    life: () => setWarningFocus("报废", "已定位报废预警数据"),
    removed: () => setWarningFocus("拆除", "已定位拆除预警数据"),
    todayWarning: () => setWarningFocus("", "已定位今日预警数据"),
  };
  actions[target]?.();
}

function statusClass(prefix, value) {
  if (prefix === "online") return value === "已上线" ? "online" : "offline";
  if (value === "已申请") return "apply-pending";
  if (value === "已通过") return "apply-pass";
  if (value === "已驳回") return "apply-reject";
  return "apply-none";
}

function allowedActions(mold) {
  if (mold.onlineStatus === "未上线" && mold.applyStatus === "未申请") return ["上线"];
  if (mold.onlineStatus === "未上线" && mold.applyStatus === "已申请") return ["撤回", "查看"];
  if (mold.onlineStatus === "已上线" && mold.applyStatus === "已通过") return ["查看"];
  if (mold.onlineStatus === "未上线" && mold.applyStatus === "已驳回") return ["上线", "查看"];
  return ["查看"];
}

function filteredMolds() {
  const keyword = state.keyword.trim().toLowerCase();
  return molds.filter((mold) => {
    const onlineOk = state.online === "全部" || mold.onlineStatus === state.online;
    const applyOk = state.apply === "全部" || mold.applyStatus === state.apply;
    const keywordOk =
      !keyword ||
      [mold.code, mold.name, mold.iotNo, mold.supplier, mold.applicant].some((item) =>
        String(item || "").toLowerCase().includes(keyword),
      );
    return onlineOk && applyOk && keywordOk;
  });
}

function renderSummary() {
  els.pendingCount.textContent = molds.filter((item) => item.applyStatus === "已申请").length;
  els.onlineCount.textContent = molds.filter((item) => item.onlineStatus === "已上线").length;
  els.offlineCount.textContent = molds.filter((item) => item.onlineStatus === "未上线").length;
}

function renderList() {
  const list = filteredMolds();
  els.resultCount.textContent = `${list.length} 条`;
  els.list.innerHTML = list
    .map((mold) => {
      const actions = allowedActions(mold)
        .map((action) => {
          const cls = action === "上线" ? "primary-btn" : action === "撤回" ? "danger-btn" : "ghost-btn";
          return `<button class="${cls}" data-action="${action}" data-id="${mold.id}">${action}</button>`;
        })
        .join("");
      return `
        <article class="mold-card">
          <div class="card-head">
            <div class="mold-title">
              <strong>${mold.name}</strong>
              <span>${mold.code} · ${mold.type || "未维护类型"}</span>
            </div>
            <div class="badge-stack">
              <span class="badge ${statusClass("online", mold.onlineStatus)}">${mold.onlineStatus}</span>
              <span class="badge ${statusClass("apply", mold.applyStatus)}">${mold.applyStatus}</span>
            </div>
          </div>
          <div class="meta-grid">
            <div><span>物联号</span><strong>${mold.iotNo || "未绑定"}</strong></div>
            <div><span>供应商</span><strong>${mold.supplier || "未维护"}</strong></div>
            <div><span>申请日期</span><strong>${mold.applyDate || "未申请"}</strong></div>
            <div><span>申请人</span><strong>${mold.applicant || "未申请"}</strong></div>
          </div>
          <div class="card-actions">${actions}</div>
        </article>
      `;
    })
    .join("");
  renderSummary();
}

function openApply(id) {
  const mold = molds.find((item) => item.id === id);
  state.activeMoldId = id;
  els.applyMoldCode.textContent = mold.code;
  els.applyMoldName.textContent = mold.name;
  els.applyWorkCenter.textContent = `${mold.type} · ${mold.supplier}`;
  els.applyForm.reset();
  els.applyForm.elements.date.value = new Date().toISOString().slice(0, 10);
  els.applyForm.elements.iotNo.value = mold.iotNo && mold.applyStatus !== "未申请" ? mold.iotNo : "";
  els.applyDrawer.classList.add("show");
  els.applyDrawer.setAttribute("aria-hidden", "false");
}

function closeApply() {
  els.applyDrawer.classList.remove("show");
  els.applyDrawer.setAttribute("aria-hidden", "true");
}

function detailRow(label, value) {
  return `<div class="detail-row"><span>${label}</span><strong>${value || "—"}</strong></div>`;
}

function openDetail(id) {
  const mold = molds.find((item) => item.id === id);
  els.detailTitle.textContent = "上线申请详情";
  els.detailBody.innerHTML = `
    ${detailRow("模具编号", mold.code)}
    ${detailRow("模具名称", mold.name)}
    ${detailRow("模具类型", mold.type)}
    ${detailRow("供应商名称", mold.supplier)}
    ${detailRow("物联号", mold.iotNo)}
    ${detailRow("安装时间", mold.installDate)}
    ${detailRow("申请人", mold.applicant)}
    ${detailRow("申请时间", mold.applyDate)}
    ${detailRow("上线状态", mold.onlineStatus)}
    ${detailRow("申请状态", mold.applyStatus)}
    ${detailRow("备注", mold.remark)}
    ${detailRow("上传图片", mold.applyStatus === "未申请" ? "未上传" : "安装现场图.jpg")}
    ${detailRow("审核状态", mold.auditStatus)}
    ${detailRow("审核意见", mold.auditOpinion)}
    ${detailRow("审核人", mold.auditor)}
    ${detailRow("审核时间", mold.auditTime)}
  `;
  els.detailDrawer.classList.add("show");
  els.detailDrawer.setAttribute("aria-hidden", "false");
}

function closeDetail() {
  els.detailDrawer.classList.remove("show");
  els.detailDrawer.setAttribute("aria-hidden", "true");
}

function filteredRuns() {
  const keyword = state.runKeyword.trim().toLowerCase();
  return runReports.filter((item) =>
    !keyword || [item.code, item.name, item.iotNo, item.productionStatus].some((part) => String(part).toLowerCase().includes(keyword)),
  );
}

function renderRunList() {
  const list = filteredRuns();
  els.runCount.textContent = `${list.length} 条`;
  els.runList.innerHTML = list
    .map(
      (item) => `
        <article class="mold-card">
          <div class="card-head">
            <div class="mold-title">
              <strong>${item.name}</strong>
              <span>${item.code} · ${item.iotNo}</span>
            </div>
            <span class="badge ${item.productionStatus === "异常" ? "apply-reject" : item.productionStatus === "待机" ? "apply-none" : "online"}">${item.productionStatus}</span>
          </div>
          <div class="metric-strip">
            <div class="metric"><span>工程周期(s)</span><strong>${item.engineeringCycle}</strong></div>
            <div class="metric"><span>成型周期(s)</span><strong>${item.moldingCycle}</strong></div>
            <div class="metric"><span>合模数</span><strong>${item.totalCloses}</strong></div>
          </div>
          <div class="meta-grid">
            <div><span>工程设计寿命</span><strong>${item.designLife}</strong></div>
            <div><span>寿命预警次数</span><strong>${item.lifeWarnings}</strong></div>
            <div><span>拆除标志</span><strong>${item.removeFlag}</strong></div>
            <div><span>最后拆除时间</span><strong>${item.lastRemoveTime}</strong></div>
            <div><span>电量信息(%)</span><strong>${item.battery}</strong></div>
            <div><span>信号强度</span><strong>${item.signal}</strong></div>
            <div><span>最后上报时间</span><strong>${item.lastTime}</strong></div>
          </div>
          <div class="card-actions">
            <button class="primary-btn" data-run-history="${item.id}">查看</button>
          </div>
        </article>
      `,
    )
    .join("");
}

function openRunHistory(id) {
  const item = runReports.find((report) => report.id === id);
  els.detailTitle.textContent = "历史上报运行数据";
  els.detailBody.innerHTML = `
    <div class="history-table">
      ${item.history
        .map(
          (row) => `
            <div class="history-row">
              <strong>${row[0]}</strong>
              <div class="meta-grid">
                <div><span>模具编号</span><strong>${item.code}</strong></div>
                <div><span>模具名称</span><strong>${item.name}</strong></div>
                <div><span>物联号</span><strong>${item.iotNo}</strong></div>
                <div><span>生产状态</span><strong>${row[1]}</strong></div>
                <div><span>工程周期(s)</span><strong>${row[2]}</strong></div>
                <div><span>成型周期(s)</span><strong>${row[3]}</strong></div>
                <div><span>累计合模数</span><strong>${row[4]}</strong></div>
                <div><span>工程设计寿命</span><strong>${row[5]}</strong></div>
                <div><span>寿命预警次数</span><strong>${row[6]}</strong></div>
                <div><span>拆除标志</span><strong>${row[7]}</strong></div>
                <div><span>最后拆除时间</span><strong>${row[8]}</strong></div>
                <div><span>电量信息(%)</span><strong>${row[9]}</strong></div>
                <div><span>信号强度</span><strong>${row[10]}</strong></div>
                <div><span>最后上报时间</span><strong>${row[0]}</strong></div>
              </div>
            </div>
          `,
        )
        .join("")}
    </div>
  `;
  els.detailDrawer.classList.add("show");
  els.detailDrawer.setAttribute("aria-hidden", "false");
}

function filteredWarnings() {
  const keyword = state.warningKeyword.trim().toLowerCase();
  return warnings.filter((item) =>
    !keyword || [item.rule, item.code, item.name, item.moldType].some((part) => String(part).toLowerCase().includes(keyword)),
  );
}

function renderWarningList() {
  const list = filteredWarnings();
  els.warningCount.textContent = `${list.length} 条`;
  els.warningList.innerHTML = list
    .map(
      (item) => `
        <article class="mold-card warning-mid">
          <div class="card-head">
            <div class="mold-title">
              <strong>${item.rule}</strong>
              <span>${item.name} · ${item.code}</span>
            </div>
            <span class="badge apply-pending">报警等级 ${item.alarmLevel}</span>
          </div>
          <div class="meta-grid">
            <div><span>规则描述</span><strong>${item.description}</strong></div>
            <div><span>规则设置</span><strong>${item.setting}</strong></div>
            <div><span>模具类型</span><strong>${item.moldType}</strong></div>
            <div><span>预警时间</span><strong>${item.warningTime}</strong></div>
            <div><span>预警确认时间</span><strong>${item.confirmTime}</strong></div>
            <div><span>预警确认人</span><strong>${item.confirmer}</strong></div>
          </div>
          <div class="card-actions">
            <button class="ghost-btn" data-warning-curve="${item.id}">预警曲线</button>
            <button class="primary-btn" data-warning-confirm="${item.id}">确认</button>
          </div>
        </article>
      `,
    )
    .join("");
}

function confirmWarning(id) {
  const index = warnings.findIndex((item) => item.id === id);
  if (index >= 0) warnings.splice(index, 1);
  renderWarningList();
  showToast("确认成功，该预警已移出当前页面");
}

function openWarningCurve(id) {
  const item = warnings.find((warning) => warning.id === id);
  const xPoints = [46, 98, 160, 222, 274];
  const points = item.curve.map((point, index) => {
    const y = point[1] === 1 ? 34 : 136;
    return { x: xPoints[index], y, time: point[0], value: point[1], type: point[2] };
  });
  const polyline = points.map((point) => `${point.x},${point.y}`).join(" ");
  els.curveBody.innerHTML = `
    ${detailRow("预警等级", item.alarmLevel)}
    ${detailRow("预警规则", item.rule)}
    ${detailRow("规则描述", item.description)}
    <div class="curve-chart">
      <svg class="curve-svg" viewBox="0 0 320 180" role="img" aria-label="预警曲线">
        <line x1="36" y1="24" x2="36" y2="144" class="axis"></line>
        <line x1="36" y1="144" x2="292" y2="144" class="axis"></line>
        <line x1="36" y1="34" x2="292" y2="34" class="gridline"></line>
        <line x1="36" y1="85" x2="292" y2="85" class="gridline"></line>
        <text x="18" y="38" class="axis-text">1</text>
        <text x="18" y="148" class="axis-text">0</text>
        <polyline points="${polyline}" class="warning-line"></polyline>
        ${points
          .map(
            (point, index) => `
              <circle cx="${point.x}" cy="${point.y}" r="${point.type === "预警点" ? 7 : 5}" class="${point.type === "预警点" ? "warning-dot alert-dot" : "warning-dot"}"></circle>
              <text x="${point.x - 18}" y="166" class="axis-text">${point.time.slice(11, 16)}</text>
              ${point.type === "预警点" ? `<text x="${point.x - 18}" y="${point.y - 12}" class="alert-text">预警点</text>` : ""}
            `,
          )
          .join("")}
      </svg>
    </div>
    <div class="curve-legend">
      <span>预警前 2 点</span>
      <span>预警点</span>
      <span>预警后 2 点</span>
    </div>
    ${points.map((point) => detailRow(`${point.type}上报值`, `${point.time}，数值 ${point.value}`)).join("")}
  `;
  els.curveDrawer.classList.add("show");
  els.curveDrawer.setAttribute("aria-hidden", "false");
}

function closeCurve() {
  els.curveDrawer.classList.remove("show");
  els.curveDrawer.setAttribute("aria-hidden", "true");
}

function acceptanceActions(item) {
  if (item.acceptStatus === "未验收" && item.applyStatus === "未申请") return ["申请验收"];
  if (item.acceptStatus === "未验收" && item.applyStatus === "已申请") return ["查看"];
  if (item.acceptStatus === "已验收" && item.applyStatus === "已通过") return ["查看"];
  if (item.acceptStatus === "未验收" && item.applyStatus === "已驳回") return ["申请验收"];
  return ["查看"];
}

function filteredAcceptances() {
  const keyword = state.acceptKeyword.trim().toLowerCase();
  return acceptances.filter((item) => {
    const statusOk = state.acceptStatus === "全部" || item.acceptStatus === state.acceptStatus;
    const keywordOk = !keyword || [item.code, item.name, item.supplier].some((part) => String(part).toLowerCase().includes(keyword));
    return statusOk && keywordOk;
  });
}

function renderAcceptList() {
  const list = filteredAcceptances();
  els.acceptCount.textContent = `${list.length} 条`;
  els.acceptList.innerHTML = list
    .map((item) => {
      const actions = acceptanceActions(item)
        .map((action) => `<button class="${action === "申请验收" ? "primary-btn" : "ghost-btn"}" data-accept-action="${action}" data-id="${item.id}">${action}</button>`)
        .join("");
      return `
        <article class="mold-card">
          <div class="card-head">
            <div class="mold-title">
              <strong>${item.name}</strong>
              <span>${item.code} · ${item.type}</span>
            </div>
            <div class="badge-stack">
              <span class="badge ${item.acceptStatus === "已验收" ? "online" : "offline"}">${item.acceptStatus}</span>
              <span class="badge ${statusClass("apply", item.applyStatus)}">${item.applyStatus}</span>
            </div>
          </div>
          <div class="meta-grid">
            <div><span>模具供应商</span><strong>${item.supplier}</strong></div>
            <div><span>申请日期</span><strong>${item.applyDate || "-"}</strong></div>
            <div><span>负责人</span><strong>${item.owner}</strong></div>
            <div><span>尺寸</span><strong>${item.size}</strong></div>
          </div>
          <div class="card-actions">${actions}</div>
        </article>
      `;
    })
    .join("");
}

function renderAcceptanceBase(item) {
  return `
    ${detailRow("模具编号", item.code)}
    ${detailRow("模具名称", item.name)}
    ${detailRow("模具类型", item.type)}
    ${detailRow("模具供应商", item.supplier)}
    ${detailRow("负责人", item.owner)}
    ${detailRow("制造日期", item.manufactureDate)}
    ${detailRow("适用产品", item.product)}
    ${detailRow("尺寸", item.size)}
    ${detailRow("重量", item.weight)}
    ${detailRow("是否有可用配件", item.spareParts)}
  `;
}

function openAcceptApply(id) {
  const item = acceptances.find((row) => row.id === id);
  state.activeAcceptanceId = id;
  els.acceptDrawerTitle.textContent = "模具验收申请";
  els.acceptBody.innerHTML = `
    ${renderAcceptanceBase(item)}
    <h4>验收清单</h4>
    <div class="check-list">
      ${acceptanceMaterials
        .map(
          ([name, format]) => `
            <div class="check-item">
              <div><strong>${name}</strong><span>${format}</span></div>
              <button class="ghost-btn" data-material-upload="${name}">上传</button>
            </div>
          `,
        )
        .join("")}
    </div>
    <div class="drawer-actions triple">
      <button class="ghost-btn close-accept-inline">取消</button>
      <button class="ghost-btn" id="saveAcceptApply">保存</button>
      <button class="primary-btn" id="submitAcceptApply">提交</button>
    </div>
  `;
  els.acceptDrawer.classList.add("show");
  els.acceptDrawer.setAttribute("aria-hidden", "false");
}

function openAcceptView(id) {
  const item = acceptances.find((row) => row.id === id);
  state.activeAcceptanceId = id;
  els.acceptDrawerTitle.textContent = "模具验收申请";
  els.acceptBody.innerHTML = `
    ${renderAcceptanceBase(item)}
    <h4>验收清单</h4>
    <div class="check-list">
      ${acceptanceMaterials
        .map(([name, format]) => {
          const material = item.materials.find((row) => row.name === name);
          return `
            <button class="check-item" data-material-view="${name}">
              <div><strong>${name}</strong><span>${format}</span></div>
              <span class="material-status">${material ? material.status : "未上传"}</span>
            </button>
          `;
        })
        .join("")}
    </div>
  `;
  els.acceptDrawer.classList.add("show");
  els.acceptDrawer.setAttribute("aria-hidden", "false");
}

function closeAccept() {
  els.acceptDrawer.classList.remove("show");
  els.acceptDrawer.setAttribute("aria-hidden", "true");
}

function openMaterialDetail(name) {
  const item = acceptances.find((row) => row.id === state.activeAcceptanceId);
  const material = item.materials.find((row) => row.name === name) || { name, file: "未上传", status: "未上传", auditor: "-", auditTime: "-", opinion: "-" };
  els.materialTitle.textContent = name;
  els.materialBody.innerHTML = `
    ${detailRow("文件名称", material.file)}
    ${detailRow("申请状态", material.status)}
    ${detailRow("审核人", material.auditor)}
    ${detailRow("审核时间", material.auditTime)}
    ${detailRow("审核意见", material.opinion)}
    <button class="primary-btn">下载</button>
  `;
  els.materialDrawer.classList.add("show");
  els.materialDrawer.setAttribute("aria-hidden", "false");
}

function closeMaterial() {
  els.materialDrawer.classList.remove("show");
  els.materialDrawer.setAttribute("aria-hidden", "true");
}

function transferActions(item) {
  return item.status === "调拨中" ? ["调入验收", "调拨路径"] : ["调拨验收查看", "调拨路径"];
}

function filteredTransfers() {
  const keyword = state.transferKeyword.trim().toLowerCase();
  return transfers.filter((item) => {
    const statusOk = state.transferStatus === "全部" || item.status === state.transferStatus;
    const keywordOk =
      !keyword ||
      [item.orderNo, item.code, item.name, item.type, item.outOrg, item.inOrg].some((part) => String(part).toLowerCase().includes(keyword));
    return statusOk && keywordOk;
  });
}

function renderTransferList() {
  const list = filteredTransfers();
  els.transferCount.textContent = `${list.length} 条`;
  els.transferList.innerHTML = list
    .map((item) => {
      const actions = transferActions(item)
        .map((action) => `<button class="${action === "调入验收" ? "primary-btn" : "ghost-btn"}" data-transfer-action="${action}" data-id="${item.id}">${action}</button>`)
        .join("");
      return `
        <article class="mold-card transfer-card">
          <div class="card-head">
            <div class="mold-title">
              <strong>${item.orderNo}</strong>
              <span>${item.code} · ${item.name}</span>
            </div>
            <span class="badge ${item.status === "调拨中" ? "apply-pending" : "apply-pass"}">${item.status}</span>
          </div>
          <div class="meta-grid">
            <div><span>模具类型</span><strong>${item.type}</strong></div>
            <div><span>模具重量</span><strong>${item.weight}</strong></div>
            <div><span>调出方</span><strong>${item.outOrg}</strong></div>
            <div><span>调入方</span><strong>${item.inOrg}</strong></div>
            <div><span>创建时间</span><strong>${item.createTime}</strong></div>
            <div><span>验收状态</span><strong>${item.acceptStatus}</strong></div>
          </div>
          <div class="card-actions">${actions}</div>
        </article>
      `;
    })
    .join("");
}

function renderTransferBase(item) {
  return `
    <h4>资质信息</h4>
    ${detailRow("调入方", item.inOrg)}
    ${detailRow("调出方", item.outOrg)}
    ${detailRow("调拨责任人", item.owner)}
    ${detailRow("调拨状态", item.acceptStatus)}
    ${detailRow("验收状态", item.status)}
    ${detailRow("验收时间", item.acceptTime)}
    <h4>模具信息</h4>
    ${detailRow("模具编号", item.code)}
    ${detailRow("模具名称", item.name)}
    ${detailRow("模具类型", item.type)}
    ${detailRow("模具重量", item.weight)}
    ${detailRow("工程周期", item.cycle)}
    ${detailRow("模具尺寸", item.size)}
    ${detailRow("是否有可用配件", item.spareParts)}
  `;
}

function renderTransferCheckList(readonly = false, section = "调入验收", failedIndexes = []) {
  return `
    <h4>${section}</h4>
    <div class="transfer-checks">
      ${transferChecks
        .map((name, index) => {
          const failed = failedIndexes.includes(index);
          const yes = failed ? false : readonly || index % 4 !== 1;
          const no = failed ? true : !readonly && index % 4 === 1;
          const resultText = failed ? "验收未通过" : readonly ? "验收通过" : "";
          return `
            <div class="transfer-check ${failed ? "failed" : ""}">
              <span class="check-no">${index + 1}</span>
              <strong>${name}</strong>
              <div class="radio-line">
                <label><input type="radio" ${yes ? "checked" : ""} ${readonly ? "disabled" : ""} /> 是</label>
                <label><input type="radio" ${no ? "checked" : ""} ${readonly ? "disabled" : ""} /> 否</label>
              </div>
              <input type="text" value="${resultText}" placeholder="请输入备注" ${readonly ? "disabled" : ""} />
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function openTransferIn(id) {
  const item = transfers.find((row) => row.id === id);
  state.activeTransferId = id;
  els.transferDrawerTitle.textContent = "调入验收";
  els.transferBody.innerHTML = `
    ${renderTransferBase(item)}
    ${renderTransferCheckList(false, "调入验收")}
    <div class="drawer-actions">
      <button class="ghost-btn close-transfer-inline">取消</button>
      <button class="primary-btn" id="submitTransferIn">确认</button>
    </div>
  `;
  openTransferDrawer();
}

function openTransferAcceptView(id) {
  const item = transfers.find((row) => row.id === id);
  state.activeTransferId = id;
  const inboundFailed = item.status === "调拨结束" ? [1, 4, 8] : [];
  els.transferDrawerTitle.textContent = "调拨验收查看";
  els.transferBody.innerHTML = `
    ${renderTransferBase(item)}
    ${renderTransferCheckList(true, "调出验收")}
    ${renderTransferCheckList(true, "调入验收", inboundFailed)}
  `;
  openTransferDrawer();
}

function openTransferPath(id) {
  const item = transfers.find((row) => row.id === id);
  state.activeTransferId = id;
  const points = item.path
    .map(
      (name, index) => `
        <div class="route-point point-${index + 1}">
          <span>${index + 1}</span>
          <strong>${name}</strong>
        </div>
      `,
    )
    .join("");
  els.transferDrawerTitle.textContent = "调拨路径查看";
  els.transferBody.innerHTML = `
    ${detailRow("调拨单号", item.orderNo)}
    ${detailRow("模具", `${item.code} · ${item.name}`)}
    <div class="route-map">
      <svg class="route-line" viewBox="0 0 300 360" aria-hidden="true">
        <polyline points="42,298 112,228 178,142 248,62" />
      </svg>
      ${points}
      <span class="map-label label-a">山东省</span>
      <span class="map-label label-b">天津市</span>
      <span class="map-label label-c">辽宁省</span>
      <span class="map-label label-d">吉林省</span>
    </div>
  `;
  openTransferDrawer();
}

function openTransferDrawer() {
  els.transferDrawer.classList.add("show");
  els.transferDrawer.setAttribute("aria-hidden", "false");
}

function closeTransfer() {
  els.transferDrawer.classList.remove("show");
  els.transferDrawer.setAttribute("aria-hidden", "true");
}

function filteredInventoryTasks() {
  const keyword = state.inventoryKeyword.trim().toLowerCase();
  return inventoryTasks.filter((item) => {
    const keywordOk = !keyword || [item.planNo, item.planName, item.taskNo, item.taskName, item.user].some((part) => String(part).toLowerCase().includes(keyword));
    const statusOk = state.inventoryStatus === "全部" || item.status === state.inventoryStatus;
    const resultOk = state.inventoryResult === "全部" || item.result === state.inventoryResult;
    return keywordOk && statusOk && resultOk;
  });
}

function renderInventoryList() {
  const list = filteredInventoryTasks();
  els.inventoryCount.textContent = `${list.length} 条`;
  els.inventoryList.innerHTML = list
    .map((item) => {
      const canCheck = ["待盘点", "盘点中"].includes(item.status);
      const badge = item.status === "盘点完成" ? "online" : item.status === "超期未完成" ? "apply-reject" : "apply-pending";
      return `
        <article class="mold-card">
          <div class="card-head">
            <div class="mold-title"><strong>${item.taskName}</strong><span>${item.taskNo}</span></div>
            <span class="badge ${badge}">${item.status}</span>
          </div>
          <div class="meta-grid">
            <div><span>盘点计划</span><strong>${item.planNo}</strong></div>
            <div><span>应执行人</span><strong>${item.user}</strong></div>
            <div><span>任务截止时间</span><strong>${item.deadline}</strong></div>
            <div><span>应盘数量</span><strong>${item.should}</strong></div>
            <div><span>盘得/盘亏/盘盈</span><strong>${item.found}/${item.lost}/${item.surplus}</strong></div>
          </div>
          <div class="card-actions">
            <button class="ghost-btn" data-inventory-action="查看" data-id="${item.id}">查看</button>
            ${canCheck ? `<button class="primary-btn" data-inventory-action="盘点" data-id="${item.id}">盘点</button>` : ""}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderInventoryBase(item) {
  return `
    <h4>基础信息</h4>
    ${detailRow("盘点计划编号", item.planNo)}
    ${detailRow("盘点计划名称", item.planName)}
    ${detailRow("已执行批次", item.status === "待盘点" ? "0" : "1")}
    ${detailRow("当前任务所属批次", item.taskName)}
    ${detailRow("盘点任务编号", item.taskNo)}
    ${detailRow("任务截止时间", item.deadline)}
    ${detailRow("应执行人", item.user)}
    ${detailRow("任务状态", item.status)}
  `;
}

function openInventoryCheck(id) {
  const item = inventoryTasks.find((row) => row.id === id);
  state.activeInventoryId = id;
  state.inventorySurplusRows = 1;
  els.inventoryDrawerTitle.textContent = "盘点";
  renderInventoryCheckBody(item);
  decorateInventoryScanControls();
  openInventoryDrawer();
}

function renderInventoryCheckBody(item) {
  els.inventoryBody.innerHTML = `
    ${renderInventoryBase(item)}
    <h4>模具盘点</h4>
    <div class="inventory-search-row">
      <input placeholder="请输入模具编号" />
      <input placeholder="请输入模具名称" />
      <button type="button" class="primary-btn">查询</button>
    </div>
    <div class="inventory-check-list">
      <div class="inventory-check-item">
        <span class="check-no">1</span>
        <strong>MOLD001 · 模具A</strong>
        <small>模具类型：注塑模</small>
        <label class="inventory-radio-label">是否盘得</label>
        <div class="radio-line"><label><input type="radio" name="got1" /> 是</label><label><input type="radio" name="got1" checked /> 否</label></div>
        <button class="upload-tile" type="button">+</button>
      </div>
      <div class="inventory-check-item">
        <span class="check-no">2</span>
        <strong>MOLD002 · 模具B</strong>
        <small>模具类型：冲压模</small>
        <label class="inventory-radio-label">是否盘得</label>
        <div class="radio-line"><label><input type="radio" name="got2" /> 是</label><label><input type="radio" name="got2" checked /> 否</label></div>
        <button class="upload-tile" type="button">+</button>
      </div>
    </div>
    <h4>模具盘盈</h4>
    <div class="inventory-surplus-list">
      ${Array.from({ length: state.inventorySurplusRows }, (_, index) => `
        <div class="inventory-surplus-card">
          <span class="check-no">${index + 1}</span>
          <label>模具编号<input placeholder="请输入模具编号" /></label>
          <label>模具名称<input placeholder="请输入模具名称" /></label>
          <label>盘盈说明<input placeholder="请输入盘盈说明" /></label>
          <label>模具照片<button class="upload-tile" type="button">+</button></label>
          <div class="row-actions"><button type="button" class="primary-btn" data-add-surplus-row>+</button><button type="button" class="danger-btn" data-remove-surplus-row="${index}">-</button></div>
        </div>
      `).join("")}
    </div>
    <div class="drawer-actions">
      <button class="ghost-btn close-inventory-inline">取消</button>
      <button class="ghost-btn" id="saveInventory">保存</button>
      <button class="primary-btn" id="submitInventory">提交</button>
    </div>
  `;
}

function decorateInventoryScanControls() {
  const searchRow = els.inventoryBody.querySelector(".inventory-search-row");
  if (searchRow && !searchRow.querySelector("[data-inventory-check-scan]")) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "scan-action-btn";
    button.dataset.inventoryCheckScan = "true";
    button.textContent = "扫码";
    searchRow.insertBefore(button, searchRow.lastElementChild);
  }
  els.inventoryBody.querySelectorAll(".inventory-surplus-card").forEach((card, index) => {
    if (card.querySelector("[data-surplus-scan]")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "scan-action-btn";
    button.dataset.surplusScan = String(index);
    button.textContent = "扫码";
    const checkNo = card.querySelector(".check-no");
    if (checkNo) checkNo.insertAdjacentElement("afterend", button);
  });
}

function openInventoryView(id) {
  const item = inventoryTasks.find((row) => row.id === id);
  state.activeInventoryId = id;
  els.inventoryDrawerTitle.textContent = "查看";
  els.inventoryBody.innerHTML = `
    ${renderInventoryBase(item)}
    <h4>盘点记录</h4>
    ${detailRow("实际模具盘得比例", `${item.found}/${item.should}`)}
    ${detailRow("实际应盘数量", item.should)}
    ${detailRow("实际任务盘得", item.found)}
    ${detailRow("实际任务盘亏", item.lost)}
    ${detailRow("任务盘盈", item.surplus)}
    ${detailRow("记录生成时间", item.status === "待盘点" ? "-" : formatNow())}
    <button class="primary-btn" id="openInventoryDetail">查看模具盘点明细</button>
    <div class="drawer-actions"><button class="ghost-btn close-inventory-inline">关闭</button></div>
  `;
  openInventoryDrawer();
}

function openInventoryDetail() {
  els.inventoryDetailBody.innerHTML = `
    <h4>模具应盘</h4>
    <div class="inventory-check-list">
      ${[
        ["MD001", "注塑模具A", "注塑模具", "是"],
        ["MD002", "冲压模具B", "冲压模具", "否"],
        ["MD003", "压铸模具C", "压铸模具", "是"],
      ].map(([code, name, type, got], index) => `
        <div class="inventory-check-item readonly">
          <span class="check-no">${index + 1}</span>
          <strong>${code} · ${name}</strong>
          <small>模具类型：${type}</small>
          <small>是否盘得：<b class="${got === "是" ? "ok-text" : "bad-text"}">${got}</b></small>
          <small>模具照片：无图片</small>
        </div>
      `).join("")}
    </div>
    <h4>模具盘盈</h4>
    <div class="standard-table"><div class="standard-row"><span>1</span><strong>MD004</strong><em>新增模具D</em><small>在盘点过程中发现的未记录模具 · 无图片</small></div></div>
    <div class="drawer-actions"><button class="ghost-btn close-inventory-detail-inline">关闭</button></div>
  `;
  els.inventoryDetailDrawer.classList.add("show");
  els.inventoryDetailDrawer.setAttribute("aria-hidden", "false");
}

function openInventoryDrawer() {
  els.inventoryDrawer.classList.add("show");
  els.inventoryDrawer.setAttribute("aria-hidden", "false");
}

function closeInventory() {
  els.inventoryDrawer.classList.remove("show");
  els.inventoryDrawer.setAttribute("aria-hidden", "true");
}

function closeInventoryDetail() {
  els.inventoryDetailDrawer.classList.remove("show");
  els.inventoryDetailDrawer.setAttribute("aria-hidden", "true");
}

function filteredStandards() {
  const keyword = state.standardKeyword.trim().toLowerCase();
  return jobStandards.filter((item) => {
    const keywordOk = !keyword || [item.no, item.name, item.jobType, item.moldType].some((part) => String(part).toLowerCase().includes(keyword));
    const jobTypeOk = state.standardJobType === "全部" || item.jobType === state.standardJobType;
    const moldTypeOk = state.standardMoldType === "全部" || item.moldType === state.standardMoldType;
    return keywordOk && jobTypeOk && moldTypeOk;
  });
}

function renderStandardList() {
  const list = filteredStandards();
  els.standardCount.textContent = `${list.length} 条`;
  els.standardList.innerHTML = list
    .map(
      (item) => `
        <article class="mold-card">
          <div class="card-head">
            <div class="mold-title">
              <strong>${item.name}</strong>
              <span>${item.no}</span>
            </div>
            <span class="badge online">${item.jobType}</span>
          </div>
          <div class="meta-grid">
            <div><span>作业类型</span><strong>${item.jobType}</strong></div>
            <div><span>模具类型</span><strong>${item.moldType}</strong></div>
            <div><span>模具数量</span><strong>${item.moldCount}</strong></div>
            <div><span>附件</span><strong>${item.attachments.length} 份</strong></div>
          </div>
          <div class="card-actions">
            <button class="ghost-btn" data-standard-action="查看" data-id="${item.id}">查看</button>
            <button class="ghost-btn" data-standard-action="编辑" data-id="${item.id}">编辑</button>
            <button class="danger-btn" data-standard-action="删除" data-id="${item.id}">删除</button>
          </div>
        </article>
      `,
    )
    .join("");
}

function standardField(name, label, value, readonly, type = "text", max = 30) {
  return `
    <label class="standard-label">
      <span>${label}</span>
      <input name="${name}" type="${type}" value="${value || ""}" ${readonly ? "disabled" : ""} maxlength="${max}" />
    </label>
  `;
}

function standardSelect(name, label, value, options, readonly) {
  return `
    <label class="standard-label">
      <span>${label}</span>
      <select name="${name}" ${readonly ? "disabled" : ""}>
        ${options.map((option) => `<option value="${option}" ${option === value ? "selected" : ""}>${option || "请选择"}</option>`).join("")}
      </select>
    </label>
  `;
}

function renderStandardMolds(item, readonly) {
  return `
    <h4>关联模具</h4>
    ${readonly ? "" : '<button type="button" class="primary-btn mini-action" data-standard-add-mold>新增</button>'}
    <div class="standard-table">
      ${
        item.molds.length
          ? item.molds
              .map(
                (mold, index) => `
            <div class="standard-row">
              <span>${index + 1}</span>
              <strong>${mold.code}</strong>
              <em>${mold.name}</em>
              <small>${mold.type} · ${mold.status}</small>
              <small>工程寿命 ${mold.life} / 累计合模 ${mold.closeCount}</small>
              ${readonly ? "" : `<button type="button" class="ghost-btn" data-remove-standard-mold="${index}">删除</button>`}
            </div>
          `,
              )
              .join("")
          : '<div class="empty-mini">暂无数据</div>'
      }
    </div>
  `;
}

function renderStandardDetails(item, readonly) {
  return `
    <h4>作业明细</h4>
    ${readonly ? "" : '<button type="button" class="primary-btn mini-action" data-standard-add-detail>新增</button>'}
    <div class="check-list">
      ${
        item.details.length
          ? item.details
              .map(
                (row, index) => `
            <div class="check-item standard-detail-item">
              <div>
                <strong>${row.name}</strong>
                <span>${row.content}</span>
                <span>检查项：${row.check}</span>
              </div>
              ${readonly ? "" : `<span><button type="button" class="ghost-btn" data-edit-standard-detail="${index}">编辑</button><button type="button" class="ghost-btn" data-remove-standard-detail="${index}">删除</button></span>`}
            </div>
          `,
              )
              .join("")
          : '<div class="empty-mini">暂无数据</div>'
      }
    </div>
  `;
}

function createBlankStandard() {
  return {
    id: 0,
    no: `ZY${Date.now().toString().slice(-10)}`,
    name: "",
    jobType: "",
    moldType: "",
    moldCount: 0,
    molds: [],
    details: [],
    attachments: [],
  };
}

function openStandard(mode, id) {
  const source =
    mode === "新增"
      ? createBlankStandard()
      : jobStandards.find((row) => row.id === id);
  const item = JSON.parse(JSON.stringify(source));
  const readonly = mode === "查看";
  state.activeStandardId = id || null;
  state.standardDraft = item;
  state.standardMode = mode;
  els.standardDrawerTitle.textContent = mode === "新增" ? "新增作业标准" : mode === "编辑" ? "编辑作业标准" : "作业标准信息";
  renderStandardEditor(mode, readonly);
  openStandardDrawer();
}

function returnToStandardEditor() {
  renderStandardEditor(state.standardMode, state.standardMode === "查看");
  openStandardDrawer();
}

function renderStandardEditor(mode, readonly) {
  const item = state.standardDraft;
  els.standardBody.innerHTML = `
    <form id="standardForm" class="form-body standard-form" data-mode="${mode}">
      <h4>作业基本信息</h4>
      ${mode === "新增" ? "" : standardField("no", "作业标准编号", item.no, true)}
      ${standardField("name", "作业标准名称", item.name, readonly, "text", 20)}
      ${standardSelect("jobType", "作业类型", item.jobType, ["", "保养", "润滑", "维修"], readonly)}
      ${standardSelect("moldType", "模具类型", item.moldType, ["", "冲压模", "压铸模", "注塑模", "多型腔两板模", "单型腔两板模"], readonly)}
      ${renderStandardMolds(item, readonly)}
      ${renderStandardDetails(item, readonly)}
      <h4>附件图片</h4>
      <div class="attachment-grid">
        ${item.attachments.map((file) => `<span>${file}</span>`).join("")}
        ${readonly ? "" : '<button type="button" class="upload-tile" data-standard-upload>+</button>'}
      </div>
      <p class="form-tip">只能上传 jpg/png/jpeg 文件，最多上传 10 份，大小不超过 5MB</p>
      <div class="drawer-actions">
        <button type="button" class="ghost-btn close-standard-inline">取消</button>
        ${readonly ? "" : `<button type="submit" class="primary-btn">${mode === "新增" ? "提交" : "保存"}</button>`}
      </div>
    </form>
  `;
}

function openStandardDrawer() {
  els.standardDrawer.classList.add("show");
  els.standardDrawer.setAttribute("aria-hidden", "false");
}

function closeStandard() {
  els.standardDrawer.classList.remove("show");
  els.standardDrawer.setAttribute("aria-hidden", "true");
}

function availableStandardMolds() {
  return [
    { code: "M20260518019", name: "智慧模盒", type: "冲压模", status: "正常", useDate: "-", life: "8000", closeCount: "453" },
    { code: "Q202605003", name: "-", type: "冲压模", status: "正常", useDate: "-", life: "7000", closeCount: "100" },
    { code: "Q202605002", name: "-", type: "冲压模", status: "正常", useDate: "-", life: "5000", closeCount: "161" },
    { code: "Q202605001", name: "-", type: "单型腔两板模", status: "正常", useDate: "-", life: "8000", closeCount: "3" },
    { code: "M20250618025", name: "瓶盖模", type: "注塑模", status: "正常", useDate: "-", life: "50000", closeCount: "462" },
    { code: "M20251028009", name: "空调外壳模", type: "冲压模", status: "正常", useDate: "-", life: "30000", closeCount: "0" },
    { code: "M20251120020", name: "手机壳注塑模", type: "注塑模", status: "正常", useDate: "-", life: "20000", closeCount: "140" },
    { code: "M2025102209", name: "前车机盖模", type: "冲压模", status: "正常", useDate: "-", life: "9999", closeCount: "140" },
    { code: "M2025092703", name: "汽车前门件模", type: "单型腔两板模", status: "闲置中", useDate: "-", life: "50000", closeCount: "0" },
  ];
}

function openStandardMoldPicker() {
  openStandardDrawer();
  state.subDrawerContext = "standardMold";
  els.standardSubTitle.textContent = "添加模具";
  els.standardSubBody.innerHTML = `
    <section class="filter-panel embedded">
      <div class="form-mini-grid">
        <input placeholder="请输入模具编号" />
        <input placeholder="请输入模具名称" />
        <select><option>请选择模具类型</option><option>冲压模</option><option>注塑模</option></select>
        <select><option>未报废</option><option>正常</option><option>闲置中</option></select>
      </div>
      <div class="drawer-actions compact-actions">
        <button type="button" class="primary-btn" data-standard-mold-search>查询</button>
        <button type="button" class="ghost-btn" data-standard-mold-reset>重置</button>
      </div>
    </section>
    <div class="standard-picker-list">
      ${availableStandardMolds()
        .map(
          (mold, index) => `
            <label class="picker-row">
              <input type="checkbox" data-pick-mold="${index}" ${index < 2 ? "checked" : ""} />
              <div>
                <strong>${mold.code}</strong>
                <span>${mold.name} · ${mold.type}</span>
                <small>${mold.status} / 工程寿命 ${mold.life} / 累计合模 ${mold.closeCount}</small>
              </div>
            </label>
          `,
        )
        .join("")}
    </div>
    <div class="drawer-actions">
      <button type="button" class="ghost-btn close-standard-sub-inline">取消</button>
      <button type="button" class="primary-btn" id="confirmPickStandardMolds">确定</button>
    </div>
  `;
  openStandardSubDrawer();
}

function openUnplannedMoldPicker() {
  openUnplannedTaskDrawer();
  state.subDrawerContext = "unplannedMold";
  els.standardSubTitle.textContent = "添加模具";
  els.standardSubBody.innerHTML = `
    <section class="filter-panel embedded">
      <div class="form-mini-grid">
        <input placeholder="请输入模具编号" />
        <input placeholder="请输入模具名称" />
        <select><option>请选择模具类型</option><option>冲压模</option><option>注塑模</option></select>
        <select><option>未报废</option><option>正常</option><option>闲置中</option></select>
      </div>
      <div class="drawer-actions compact-actions">
        <button type="button" class="primary-btn" data-standard-mold-search>查询</button>
        <button type="button" class="ghost-btn" data-standard-mold-reset>重置</button>
      </div>
    </section>
    <div class="standard-picker-list">
      ${availableStandardMolds()
        .map(
          (mold, index) => `
            <label class="picker-row">
              <input type="checkbox" data-pick-unplanned-mold="${index}" ${index < 3 ? "checked" : ""} />
              <div>
                <strong>${mold.code}</strong>
                <span>${mold.name} · ${mold.type}</span>
                <small>${mold.status} / 工程寿命 ${mold.life} / 累计合模 ${mold.closeCount}</small>
              </div>
            </label>
          `,
        )
        .join("")}
    </div>
    <div class="drawer-actions">
      <button type="button" class="ghost-btn close-standard-sub-inline">取消</button>
      <button type="button" class="primary-btn" id="confirmPickUnplannedMolds">确定</button>
    </div>
  `;
  openStandardSubDrawer();
}

function openStandardDetailEditor(index = null) {
  openStandardDrawer();
  const row = index === null ? { name: "", content: "", check: "" } : state.standardDraft.details[index];
  els.standardSubTitle.textContent = index === null ? "添加作业明细" : "编辑作业明细";
  els.standardSubBody.innerHTML = `
    <form id="standardDetailForm" class="form-body" data-index="${index === null ? "" : index}">
      ${standardField("name", "作业明细名称", row.name, false, "text", 50)}
      ${standardField("content", "内容事项", row.content, false, "text", 100)}
      ${standardField("check", "检查项", row.check, false, "text", 100)}
      <div class="drawer-actions">
        <button type="button" class="ghost-btn close-standard-sub-inline">取消</button>
        <button type="submit" class="primary-btn">保存</button>
      </div>
    </form>
  `;
  openStandardSubDrawer();
}

function openStandardSubDrawer() {
  els.standardSubDrawer.classList.add("show");
  els.standardSubDrawer.setAttribute("aria-hidden", "false");
}

function closeStandardSub() {
  els.standardSubDrawer.classList.remove("show");
  els.standardSubDrawer.setAttribute("aria-hidden", "true");
}

function filteredPlanTasks() {
  const keyword = state.planTaskKeyword.trim().toLowerCase();
  return planTasks.filter((item) => {
    const keywordOk = !keyword || [item.no, item.name, item.moldCode, item.moldName, item.expectedUser].some((part) => String(part).toLowerCase().includes(keyword));
    const statusOk = state.planTaskStatus === "全部" || item.status === state.planTaskStatus;
    const typeOk = state.planTaskType === "全部" || item.type === state.planTaskType;
    return keywordOk && statusOk && typeOk;
  });
}

function renderPlanTaskList() {
  const list = filteredPlanTasks();
  els.planTaskCount.textContent = `${list.length} 条`;
  els.planTaskList.innerHTML = list
    .map(
      (item) => {
        const executable = ["待执行", "执行中", "已逾期"].includes(item.status);
        const badgeClass = item.status === "已完成" ? "online" : item.status === "已逾期" ? "apply-reject" : item.status === "执行中" ? "apply-pending" : "apply-none";
        return `
        <article class="mold-card">
          <div class="card-head">
            <div class="mold-title">
              <strong>${item.name}</strong>
              <span>${item.no}</span>
            </div>
            <span class="badge ${badgeClass}">${item.status}</span>
          </div>
          <div class="meta-grid">
            <div><span>任务类型</span><strong>${item.type}</strong></div>
            <div><span>模具</span><strong>${item.moldCode || "-"} · ${item.moldName || "-"}</strong></div>
            <div><span>应执行人</span><strong>${item.expectedUser}</strong></div>
            <div><span>应执行时间</span><strong>${item.expectedTime}</strong></div>
            <div><span>实际执行人</span><strong>${item.actualUser || "-"}</strong></div>
            <div><span>实际执行时间</span><strong>${item.actualTime || "-"}</strong></div>
            <div><span>执行结果</span><strong>${item.result || "-"}</strong></div>
          </div>
          <div class="card-actions">
            <button class="ghost-btn" data-plan-task-action="查看" data-id="${item.id}">查看</button>
            ${executable ? `<button class="primary-btn" data-plan-task-action="执行" data-id="${item.id}">执行</button>` : ""}
          </div>
        </article>
      `;
      },
    )
    .join("");
}

function renderPlanTaskBase(item) {
  return `
    <h4>基础信息</h4>
    ${detailRow("任务名称", item.name)}
    ${detailRow("任务类型", item.type)}
    ${detailRow("应执行人", item.expectedUser)}
    ${detailRow("应执行时间", item.expectedTime)}
    ${detailRow("执行时长", item.duration)}
    ${detailRow("任务状态", item.status)}
  `;
}

function renderPlanTaskMold(item, editable) {
  return `
    <h4>关联模具</h4>
    <div class="standard-table">
      <div class="standard-row task-mold-row">
        <span>1</span>
        <strong>${item.moldCode || "-"}</strong>
        <em>${item.moldName || "-"}</em>
        <small>${item.moldType || "-"} · ${item.moldStatus || "-"}</small>
        <small>累计合模次数 ${item.closeCount || "-"} / 循环周期 ${item.cycle || "-"}</small>
        <button type="button" class="primary-btn standard-view-btn" data-plan-standard-view="${item.standardId}">作业标准查看</button>
        ${
          editable
            ? `<label class="task-status-field">
                <span>模具维保状态</span>
                <select data-plan-maintenance-status>
                  <option value="">请选择状态</option>
                  <option value="正常" ${item.maintenanceStatus === "正常" ? "selected" : ""}>正常</option>
                  <option value="异常" ${item.maintenanceStatus === "异常" ? "selected" : ""}>异常</option>
                  <option value="执行中" ${item.maintenanceStatus === "执行中" ? "selected" : ""}>执行中</option>
                </select>
              </label>`
            : `<small>模具维保状态 ${item.maintenanceStatus || "--"}</small>`
        }
      </div>
    </div>
  `;
}

function openPlanTaskExecute(id) {
  const item = planTasks.find((row) => row.id === id);
  state.activePlanTaskId = id;
  els.planTaskDrawerTitle.textContent = "维保任务执行";
  els.planTaskBody.innerHTML = `
    ${renderPlanTaskBase(item)}
    ${renderPlanTaskMold(item, true)}
    <div class="drawer-actions">
      <button type="button" class="ghost-btn close-plan-task-inline">关闭</button>
      <button type="button" class="primary-btn" id="confirmPlanTaskExecute">确定</button>
    </div>
  `;
  openPlanTaskDrawer();
}

function openPlanTaskView(id) {
  const item = planTasks.find((row) => row.id === id);
  state.activePlanTaskId = id;
  els.planTaskDrawerTitle.textContent = "维保任务执行明细";
  els.planTaskBody.innerHTML = `
    ${renderPlanTaskBase(item)}
    ${renderPlanTaskMold(item, false)}
    ${detailRow("实际执行人", item.actualUser || "暂无")}
    ${detailRow("实际执行时间", item.actualTime || "暂无")}
    ${detailRow("执行结果", item.result || "-")}
    <div class="drawer-actions">
      <button type="button" class="ghost-btn close-plan-task-inline">关闭</button>
    </div>
  `;
  openPlanTaskDrawer();
}

function openPlanTaskDrawer() {
  els.planTaskDrawer.classList.add("show");
  els.planTaskDrawer.setAttribute("aria-hidden", "false");
}

function closePlanTask() {
  els.planTaskDrawer.classList.remove("show");
  els.planTaskDrawer.setAttribute("aria-hidden", "true");
}

function createBlankUnplannedTask() {
  return {
    id: 0,
    no: `WR${Date.now().toString().slice(-10)}`,
    name: "",
    type: "",
    duration: "当天",
    expectedUser: "",
    expectedTime: "",
    actualUser: "",
    actualTime: "",
    result: "未执行",
    molds: [],
  };
}

function filteredUnplannedTasks() {
  const keyword = state.unplannedTaskKeyword.trim().toLowerCase();
  return unplannedTasks.filter((item) => {
    const keywordOk = !keyword || [item.no, item.name, item.expectedUser, item.actualUser].some((part) => String(part).toLowerCase().includes(keyword));
    const typeOk = state.unplannedTaskType === "全部" || item.type === state.unplannedTaskType;
    const resultOk = state.unplannedTaskResult === "全部" || item.result === state.unplannedTaskResult;
    return keywordOk && typeOk && resultOk;
  });
}

function renderUnplannedTaskList() {
  const list = filteredUnplannedTasks();
  els.unplannedTaskCount.textContent = `${list.length} 条`;
  els.unplannedTaskList.innerHTML = list
    .map(
      (item) => `
        <article class="mold-card">
          <div class="card-head">
            <div class="mold-title">
              <strong>${item.name}</strong>
              <span>${item.no}</span>
            </div>
            <span class="badge ${item.result === "正常" ? "online" : item.result === "异常" ? "apply-reject" : "apply-none"}">${item.result}</span>
          </div>
          <div class="meta-grid">
            <div><span>任务类型</span><strong>${item.type || "-"}</strong></div>
            <div><span>应执行人</span><strong>${item.expectedUser || "-"}</strong></div>
            <div><span>应执行时间</span><strong>${item.expectedTime || "-"}</strong></div>
            <div><span>实际执行人</span><strong>${item.actualUser || "-"}</strong></div>
            <div><span>实际执行时间</span><strong>${item.actualTime || "-"}</strong></div>
            <div><span>关联模具</span><strong>${item.molds.length} 个</strong></div>
          </div>
          <div class="card-actions">
            <button class="ghost-btn" data-unplanned-action="查看" data-id="${item.id}">查看</button>
            <button class="ghost-btn" data-unplanned-action="编辑" data-id="${item.id}">编辑</button>
            <button class="danger-btn" data-unplanned-action="删除" data-id="${item.id}">删除</button>
            <button class="primary-btn" data-unplanned-action="执行" data-id="${item.id}">执行</button>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderUnplannedMolds(item, readonly, executing = false) {
  return `
    <h4>关联模具</h4>
    ${readonly || executing ? "" : '<button type="button" class="primary-btn mini-action" data-unplanned-add-mold>新增</button>'}
    <div class="standard-table">
      ${
        item.molds.length
          ? item.molds
              .map(
                (mold, index) => `
                  <div class="standard-row task-mold-row">
                    <span>${index + 1}</span>
                    <strong>${mold.code}</strong>
                    <em>${mold.name}</em>
                    <small>${mold.type} · ${mold.status} / 工程寿命 ${mold.life}</small>
                    <small>累计合模 ${mold.closeCount || "-"}</small>
                    <select ${readonly || executing ? "disabled" : ""} data-unplanned-standard="${index}">
                      <option value="1" ${mold.standardId === 1 ? "selected" : ""}>冲压模具保养作业标准</option>
                      <option value="2" ${mold.standardId === 2 ? "selected" : ""}>压铸模具润滑作业标准</option>
                    </select>
                    ${
                      executing
                        ? `<label class="task-status-field">
                            <span>模具维保状态</span>
                            <select data-unplanned-maintenance-status="${index}">
                              <option value="">请选择维保状态</option>
                              <option value="正常" ${mold.maintenanceStatus === "正常" ? "selected" : ""}>正常</option>
                              <option value="异常" ${mold.maintenanceStatus === "异常" ? "selected" : ""}>异常</option>
                            </select>
                          </label>`
                        : ""
                    }
                    ${readonly || executing ? "" : `<button type="button" class="ghost-btn" data-remove-unplanned-mold="${index}">删除</button>`}
                  </div>
                `,
              )
              .join("")
          : '<div class="empty-mini">暂无数据</div>'
      }
    </div>
  `;
}

function renderUnplannedEditor(mode, readonly) {
  const item = state.unplannedDraft;
  els.unplannedTaskBody.innerHTML = `
    <form id="unplannedTaskForm" class="form-body standard-form" data-mode="${mode}">
      <h4>基础信息</h4>
      ${mode === "新增" ? "" : standardField("no", "任务编号", item.no, true)}
      ${standardField("name", "任务名称", item.name, readonly, "text", 20)}
      ${standardSelect("type", "任务类型", item.type, ["", "点检", "维修"], readonly)}
      ${standardSelect("duration", "执行时长", item.duration, ["当天", "一周", "一月"], readonly)}
      ${standardField("expectedUser", "应执行人", item.expectedUser, readonly)}
      ${standardField("expectedTime", "应执行时间", item.expectedTime, readonly, "datetime-local")}
      ${renderUnplannedMolds(item, readonly)}
      <div class="drawer-actions">
        <button type="button" class="ghost-btn close-unplanned-inline">取消</button>
        ${readonly ? "" : `<button type="submit" class="primary-btn">${mode === "新增" ? "提交" : "保存"}</button>`}
      </div>
    </form>
  `;
}

function openUnplannedTask(mode, id) {
  const source = mode === "新增" ? createBlankUnplannedTask() : unplannedTasks.find((row) => row.id === id);
  state.activeUnplannedTaskId = id || null;
  state.unplannedMode = mode;
  state.unplannedDraft = JSON.parse(JSON.stringify(source));
  els.unplannedTaskDrawerTitle.textContent = mode;
  renderUnplannedEditor(mode, mode === "查看");
  openUnplannedTaskDrawer();
}

function openUnplannedExecute(id) {
  const item = unplannedTasks.find((row) => row.id === id);
  state.activeUnplannedTaskId = id;
  state.unplannedDraft = JSON.parse(JSON.stringify(item));
  els.unplannedTaskDrawerTitle.textContent = "执行";
  els.unplannedTaskBody.innerHTML = `
    <form id="unplannedExecuteForm" class="form-body standard-form">
      <h4>基础信息</h4>
      ${detailRow("任务名称", item.name)}
      ${detailRow("任务类型", item.type)}
      ${detailRow("执行时长", item.duration)}
      ${detailRow("应执行人", item.expectedUser)}
      ${detailRow("应执行时间", item.expectedTime)}
      ${standardField("actualUser", "实际执行人", item.actualUser, false)}
      ${standardField("actualTime", "实际执行时间", item.actualTime, false, "datetime-local")}
      ${renderUnplannedMolds(state.unplannedDraft, false, true)}
      <div class="drawer-actions">
        <button type="button" class="ghost-btn close-unplanned-inline">取消</button>
        <button type="submit" class="primary-btn">提交</button>
      </div>
    </form>
  `;
  openUnplannedTaskDrawer();
}

function openUnplannedTaskDrawer() {
  els.unplannedTaskDrawer.classList.add("show");
  els.unplannedTaskDrawer.setAttribute("aria-hidden", "false");
}

function closeUnplannedTask() {
  els.unplannedTaskDrawer.classList.remove("show");
  els.unplannedTaskDrawer.setAttribute("aria-hidden", "true");
}

function requestUnplannedDelete(id) {
  state.deleteUnplannedTaskId = id;
  els.unplannedDeleteDialog.classList.add("show");
  els.unplannedDeleteDialog.setAttribute("aria-hidden", "false");
}

function closeUnplannedDelete() {
  els.unplannedDeleteDialog.classList.remove("show");
  els.unplannedDeleteDialog.setAttribute("aria-hidden", "true");
}

function confirmUnplannedDelete() {
  const index = unplannedTasks.findIndex((item) => item.id === state.deleteUnplannedTaskId);
  if (index >= 0) unplannedTasks.splice(index, 1);
  closeUnplannedDelete();
  renderUnplannedTaskList();
  showToast("删除成功，列表已刷新");
}

function createBlankRepair() {
  return { id: 0, no: `WX${Date.now().toString().slice(-10)}`, moldCode: "", moldName: "", moldType: "--", moldGroup: "--", moldStatus: "--", useDate: "--", faultType: "", faultPart: "", severity: "", priority: "", description: "", contact: "", phone: "", owner: "", repairDays: "1", photo: "", applyTime: "", applyStatus: "已申请", applicant: "", approver: "", auditTime: "", auditOpinion: "" };
}

function filteredRepairs() {
  const keyword = state.repairKeyword.trim().toLowerCase();
  return repairOrders.filter((item) => {
    const keywordOk = !keyword || [item.no, item.moldCode, item.moldName, item.owner].some((part) => String(part).toLowerCase().includes(keyword));
    const statusOk = state.repairStatus === "全部" || item.applyStatus === state.repairStatus;
    const dateOk = !state.repairDate || item.applyTime === state.repairDate;
    return keywordOk && statusOk && dateOk;
  });
}

function renderRepairList() {
  const list = filteredRepairs();
  els.repairCount.textContent = `${list.length} 条`;
  els.repairList.innerHTML = list
    .map((item) => {
      const canEdit = item.applyStatus === "已驳回";
      const badgeClass = item.applyStatus === "已通过" ? "online" : item.applyStatus === "已驳回" ? "apply-reject" : "apply-pending";
      return `
        <article class="mold-card">
          <div class="card-head">
            <div class="mold-title">
              <strong>${item.moldName}</strong>
              <span>${item.no} · ${item.moldCode}</span>
            </div>
            <span class="badge ${badgeClass}">${item.applyStatus}</span>
          </div>
          <div class="meta-grid">
            <div><span>故障类型</span><strong>${item.faultType}</strong></div>
            <div><span>严重程度</span><strong>${item.severity}</strong></div>
            <div><span>维修责任方</span><strong>${item.owner}</strong></div>
            <div><span>申请时间</span><strong>${item.applyTime}</strong></div>
          </div>
          <div class="card-actions">
            <button class="ghost-btn" data-repair-action="查看" data-id="${item.id}">查看</button>
            ${canEdit ? `<button class="primary-btn" data-repair-action="编辑" data-id="${item.id}">编辑</button>` : ""}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderRepairForm(mode, readonly) {
  const item = state.repairDraft;
  els.repairBody.innerHTML = `
    <form id="repairForm" class="form-body standard-form" data-mode="${mode}">
      <h4>报修模具</h4>
      ${standardField("moldCode", "模具编号", item.moldCode, readonly)}
      ${standardField("moldName", "模具名称", item.moldName, readonly)}
      ${detailRow("模具类型", item.moldType || "--")}
      ${detailRow("模具分组", item.moldGroup || "--")}
      ${detailRow("模具状态", item.moldStatus || "--")}
      ${detailRow("投入使用日期", item.useDate || "--")}
      <h4>报修描述</h4>
      ${standardSelect("faultType", "故障类型", item.faultType, ["", "磨损", "开裂", "变形"], readonly)}
      ${standardField("faultPart", "故障部位", item.faultPart, readonly, "text", 20)}
      ${standardSelect("severity", "严重程度", item.severity, ["", "轻微", "一般", "严重"], readonly)}
      ${standardSelect("priority", "优先级", item.priority, ["", "低", "中", "高"], readonly)}
      <label class="standard-label"><span>故障描述</span><textarea name="description" rows="3" ${readonly ? "disabled" : ""}>${item.description || ""}</textarea></label>
      ${standardField("contact", "联系人", item.contact, readonly)}
      ${standardField("phone", "联系电话", item.phone, readonly)}
      ${standardSelect("owner", "维修责任方", item.owner, ["", "海盛模具有限公司", "耀富模具有限公司", "浩洲模具有限公司", "长联模具有限公司"], readonly)}
      ${standardField("repairDays", "维修天数", item.repairDays, readonly, "number")}
      <h4>上传故障照片</h4>
      <div class="attachment-grid"><span>${item.photo || "无图片"}</span>${readonly ? "" : '<button type="button" class="upload-tile" data-repair-upload>+</button>'}</div>
      ${readonly ? `<h4>审批信息</h4>${detailRow("工单申请状态", item.applyStatus)}${detailRow("工单申请时间", item.applyTime)}${detailRow("工单申请人", item.applicant)}${detailRow("审批人", item.approver)}${detailRow("审批时间", item.auditTime)}${detailRow("审批意见", item.auditOpinion)}` : ""}
      <div class="drawer-actions">
        <button type="button" class="ghost-btn close-repair-inline">关闭</button>
        ${readonly ? "" : '<button type="submit" class="primary-btn">保存</button>'}
      </div>
    </form>
  `;
}

function openRepair(mode, id) {
  const source = mode === "新增" ? createBlankRepair() : repairOrders.find((row) => row.id === id);
  state.activeRepairId = id || null;
  state.repairMode = mode;
  state.repairDraft = JSON.parse(JSON.stringify(source));
  els.repairDrawerTitle.textContent = "模具故障报修";
  renderRepairForm(mode, mode === "查看");
  openRepairDrawer();
}

function openRepairDrawer() {
  els.repairDrawer.classList.add("show");
  els.repairDrawer.setAttribute("aria-hidden", "false");
}

function closeRepair() {
  els.repairDrawer.classList.remove("show");
  els.repairDrawer.setAttribute("aria-hidden", "true");
}

function requestStandardDelete(id) {
  state.deleteStandardId = id;
  els.standardDeleteDialog.classList.add("show");
  els.standardDeleteDialog.setAttribute("aria-hidden", "false");
}

function closeStandardDelete() {
  els.standardDeleteDialog.classList.remove("show");
  els.standardDeleteDialog.setAttribute("aria-hidden", "true");
}

function confirmStandardDelete() {
  const index = jobStandards.findIndex((item) => item.id === state.deleteStandardId);
  if (index >= 0) jobStandards.splice(index, 1);
  closeStandardDelete();
  renderStandardList();
  showToast("删除成功，列表已刷新");
}

function requestWithdraw(id) {
  state.withdrawMoldId = id;
  els.confirmDialog.classList.add("show");
  els.confirmDialog.setAttribute("aria-hidden", "false");
}

function closeWithdraw() {
  els.confirmDialog.classList.remove("show");
  els.confirmDialog.setAttribute("aria-hidden", "true");
}

function confirmWithdraw() {
  const mold = molds.find((item) => item.id === state.withdrawMoldId);
  if (mold) {
    mold.onlineStatus = "未上线";
    mold.applyStatus = "未申请";
    mold.applyDate = "";
    mold.applicant = "";
    mold.installDate = "";
    mold.remark = "";
    mold.auditStatus = "";
    mold.auditOpinion = "";
    mold.auditor = "";
    mold.auditTime = "";
  }
  closeWithdraw();
  renderList();
  showToast("撤回成功，列表已刷新");
}

function submitApply(event) {
  event.preventDefault();
  const mold = molds.find((item) => item.id === state.activeMoldId);
  if (mold) {
    const form = new FormData(els.applyForm);
    mold.onlineStatus = "未上线";
    mold.applyStatus = "已申请";
    mold.applyDate = formatNow();
    mold.applicant = "当前用户";
    mold.iotNo = form.get("iotNo");
    mold.installDate = form.get("date");
    mold.remark = form.get("remark") || "申请上线";
    mold.auditStatus = "待审核";
    mold.auditOpinion = "";
    mold.auditor = "";
    mold.auditTime = "";
  }
  closeApply();
  renderList();
  showToast("提交成功，已进入待审核");
}

function formatNow() {
  const pad = (num) => String(num).padStart(2, "0");
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => els.toast.classList.remove("show"), 1800);
}

function setKeyword(input, key, value, render) {
  state[key] = value;
  input.value = value;
  render();
}

function chooseScanItem(list, index = 0) {
  return list[index % list.length];
}

function handleApplyScan() {
  const mold = chooseScanItem(molds);
  state.online = "全部";
  state.apply = "全部";
  document.querySelectorAll("button[data-online]").forEach((item) => item.classList.toggle("active", item.dataset.online === "全部"));
  document.querySelectorAll(".chip").forEach((item) => item.classList.toggle("active", item.dataset.apply === "全部"));
  setKeyword(els.keyword, "keyword", mold.code, renderList);
  showToast(`扫码成功，已定位 ${mold.code}`);
  if (mold.onlineStatus === "未上线" && mold.applyStatus === "未申请") openApply(mold.id);
  else openDetail(mold.id);
}

function handleRunScan() {
  const item = chooseScanItem(runReports);
  setKeyword(els.runKeyword, "runKeyword", item.code, renderRunList);
  showToast(`扫码成功，已定位 ${item.code} 运行数据`);
}

function handleWarningScan() {
  const item = warnings.find((warning) => warning.code) || null;
  if (!item) {
    showToast("当前模具无预警");
    return;
  }
  setKeyword(els.warningKeyword, "warningKeyword", item.code, renderWarningList);
  if (filteredWarnings().length) showToast(`扫码成功，已定位 ${item.code} 预警数据`);
  else showToast("当前模具无预警");
}

function handleAcceptScan() {
  const item = chooseScanItem(acceptances);
  state.acceptStatus = "全部";
  document.querySelectorAll(".accept-status").forEach((button) => button.classList.toggle("active", button.dataset.acceptStatus === "全部"));
  setKeyword(els.acceptKeyword, "acceptKeyword", item.code, renderAcceptList);
  showToast(`扫码成功，已定位 ${item.code}`);
  if (item.acceptStatus === "未验收" && (item.applyStatus === "未申请" || item.applyStatus === "已驳回")) openAcceptApply(item.id);
  else openAcceptView(item.id);
}

function handleTransferScan() {
  const item = chooseScanItem(transfers, 2);
  state.transferStatus = "全部";
  document.querySelectorAll(".transfer-status").forEach((button) => button.classList.toggle("active", button.dataset.transferStatus === "全部"));
  setKeyword(els.transferKeyword, "transferKeyword", item.code, renderTransferList);
  showToast(`扫码成功，已定位 ${item.code}`);
  if (item.status === "调拨中") openTransferIn(item.id);
  else openTransferAcceptView(item.id);
}

function handleStandardScan() {
  const standard = jobStandards.find((item) => item.molds.some((mold) => mold.code));
  const mold = standard?.molds[0];
  if (!standard || !mold) {
    showToast("未找到该模具作业标准");
    return;
  }
  setKeyword(els.standardKeyword, "standardKeyword", standard.no, renderStandardList);
  showToast(`扫码成功，已打开 ${mold.code} 作业标准`);
  openStandard("查看", standard.id);
}

function handlePlanTaskScan() {
  const item = chooseScanItem(planTasks);
  state.planTaskStatus = "全部";
  state.planTaskType = "全部";
  els.planTaskStatus.value = "全部";
  els.planTaskType.value = "全部";
  setKeyword(els.planTaskKeyword, "planTaskKeyword", item.moldCode, renderPlanTaskList);
  showToast(`扫码成功，已定位 ${item.moldCode}`);
  if (["待执行", "执行中", "已逾期"].includes(item.status)) openPlanTaskExecute(item.id);
  else openPlanTaskView(item.id);
}

function handleUnplannedTaskScan() {
  const item = unplannedTasks.find((task) => task.molds.length);
  const mold = item?.molds[0];
  if (!item || !mold) {
    showToast("未找到该模具非计划维保任务");
    return;
  }
  state.unplannedTaskType = "全部";
  state.unplannedTaskResult = "全部";
  els.unplannedTaskType.value = "全部";
  els.unplannedTaskResult.value = "全部";
  setKeyword(els.unplannedTaskKeyword, "unplannedTaskKeyword", item.no, renderUnplannedTaskList);
  showToast(`扫码成功，已定位 ${mold.code}`);
  if (item.result === "未执行") openUnplannedExecute(item.id);
  else openUnplannedTask("查看", item.id);
}

function handleRepairScan() {
  const order = repairOrders.find((item) => item.moldCode);
  if (order) {
    state.repairStatus = "全部";
    state.repairDate = "";
    els.repairStatus.value = "全部";
    els.repairDate.value = "";
    setKeyword(els.repairKeyword, "repairKeyword", order.moldCode, renderRepairList);
    showToast(`扫码成功，已定位 ${order.moldCode} 报修状态`);
    openRepair("查看", order.id);
    return;
  }
  const mold = availableStandardMolds()[0];
  openRepair("新增");
  state.repairDraft.moldCode = mold.code;
  state.repairDraft.moldName = mold.name;
  state.repairDraft.moldType = mold.type;
  renderRepairForm("新增", false);
  showToast("扫码成功，已进入新增故障报修");
}

document.querySelectorAll("button[data-online]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("button[data-online]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    state.online = button.dataset.online;
    renderList();
  });
});

document.querySelectorAll(".chip").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    state.apply = button.dataset.apply;
    renderList();
  });
});

els.keyword.addEventListener("input", (event) => {
  state.keyword = event.target.value;
  renderList();
});

els.reset.addEventListener("click", () => {
  state.keyword = "";
  state.online = "全部";
  state.apply = "全部";
  els.keyword.value = "";
  document.querySelectorAll(".seg-btn").forEach((item) => item.classList.toggle("active", item.dataset.online === "全部"));
  document.querySelectorAll(".chip").forEach((item) => item.classList.toggle("active", item.dataset.apply === "全部"));
  renderList();
});

document.querySelectorAll(".module-card").forEach((button) => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

els.loginBtn.addEventListener("click", () => {
  showToast("登录成功");
  showPage("home");
});

document.querySelectorAll("[data-home-target]").forEach((card) => {
  card.addEventListener("click", () => handleHomeStat(card.dataset.homeTarget));
});

els.backBtn.addEventListener("click", goBack);
els.moreBtn.addEventListener("click", () => {
  els.accountMenu.classList.toggle("hidden");
});
els.logoutBtn.addEventListener("click", () => {
  els.accountMenu.classList.add("hidden");
  showToast("已退出登录");
  showPage("login");
});

document.querySelectorAll(".bottom-tab").forEach((button) => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

els.runKeyword.addEventListener("input", (event) => {
  state.runKeyword = event.target.value;
  renderRunList();
});

els.runReset.addEventListener("click", () => {
  state.runKeyword = "";
  els.runKeyword.value = "";
  renderRunList();
});

els.warningKeyword.addEventListener("input", (event) => {
  state.warningKeyword = event.target.value;
  renderWarningList();
});

els.warningReset.addEventListener("click", () => {
  state.warningKeyword = "";
  els.warningKeyword.value = "";
  renderWarningList();
});

els.acceptKeyword.addEventListener("input", (event) => {
  state.acceptKeyword = event.target.value;
  renderAcceptList();
});

els.acceptReset.addEventListener("click", () => {
  state.acceptKeyword = "";
  state.acceptStatus = "全部";
  els.acceptKeyword.value = "";
  document.querySelectorAll(".accept-status").forEach((item) => item.classList.toggle("active", item.dataset.acceptStatus === "全部"));
  renderAcceptList();
});

document.querySelectorAll(".accept-status").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".accept-status").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    state.acceptStatus = button.dataset.acceptStatus;
    renderAcceptList();
  });
});

els.transferKeyword.addEventListener("input", (event) => {
  state.transferKeyword = event.target.value;
  renderTransferList();
});

els.transferReset.addEventListener("click", () => {
  state.transferKeyword = "";
  state.transferStatus = "全部";
  els.transferKeyword.value = "";
  document.querySelectorAll(".transfer-status").forEach((item) => item.classList.toggle("active", item.dataset.transferStatus === "全部"));
  renderTransferList();
});

document.querySelectorAll(".transfer-status").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".transfer-status").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    state.transferStatus = button.dataset.transferStatus;
    renderTransferList();
  });
});

els.inventoryKeyword.addEventListener("input", (event) => {
  state.inventoryKeyword = event.target.value;
  renderInventoryList();
});

els.inventoryStatus.addEventListener("change", (event) => {
  state.inventoryStatus = event.target.value;
  renderInventoryList();
});

els.inventoryResult.addEventListener("change", (event) => {
  state.inventoryResult = event.target.value;
  renderInventoryList();
});

els.inventoryReset.addEventListener("click", () => {
  state.inventoryKeyword = "";
  state.inventoryStatus = "全部";
  state.inventoryResult = "全部";
  els.inventoryKeyword.value = "";
  els.inventoryStatus.value = "全部";
  els.inventoryResult.value = "全部";
  renderInventoryList();
});

els.standardKeyword.addEventListener("input", (event) => {
  state.standardKeyword = event.target.value;
  renderStandardList();
});

els.standardJobType.addEventListener("change", (event) => {
  state.standardJobType = event.target.value;
  renderStandardList();
});

els.standardMoldType.addEventListener("change", (event) => {
  state.standardMoldType = event.target.value;
  renderStandardList();
});

els.standardReset.addEventListener("click", () => {
  state.standardKeyword = "";
  state.standardJobType = "全部";
  state.standardMoldType = "全部";
  els.standardKeyword.value = "";
  els.standardJobType.value = "全部";
  els.standardMoldType.value = "全部";
  renderStandardList();
});

els.addStandard.addEventListener("click", () => openStandard("新增"));

els.planTaskKeyword.addEventListener("input", (event) => {
  state.planTaskKeyword = event.target.value;
  renderPlanTaskList();
});

els.planTaskStatus.addEventListener("change", (event) => {
  state.planTaskStatus = event.target.value;
  renderPlanTaskList();
});

els.planTaskType.addEventListener("change", (event) => {
  state.planTaskType = event.target.value;
  renderPlanTaskList();
});

els.planTaskReset.addEventListener("click", () => {
  state.planTaskKeyword = "";
  state.planTaskStatus = "全部";
  state.planTaskType = "全部";
  els.planTaskKeyword.value = "";
  els.planTaskStatus.value = "全部";
  els.planTaskType.value = "全部";
  renderPlanTaskList();
});

els.unplannedTaskKeyword.addEventListener("input", (event) => {
  state.unplannedTaskKeyword = event.target.value;
  renderUnplannedTaskList();
});

els.unplannedTaskType.addEventListener("change", (event) => {
  state.unplannedTaskType = event.target.value;
  renderUnplannedTaskList();
});

els.unplannedTaskResult.addEventListener("change", (event) => {
  state.unplannedTaskResult = event.target.value;
  renderUnplannedTaskList();
});

els.unplannedTaskReset.addEventListener("click", () => {
  state.unplannedTaskKeyword = "";
  state.unplannedTaskType = "全部";
  state.unplannedTaskResult = "全部";
  els.unplannedTaskKeyword.value = "";
  els.unplannedTaskType.value = "全部";
  els.unplannedTaskResult.value = "全部";
  renderUnplannedTaskList();
});

els.addUnplannedTask.addEventListener("click", () => openUnplannedTask("新增"));

els.repairKeyword.addEventListener("input", (event) => {
  state.repairKeyword = event.target.value;
  renderRepairList();
});

els.repairStatus.addEventListener("change", (event) => {
  state.repairStatus = event.target.value;
  renderRepairList();
});

els.repairDate.addEventListener("change", (event) => {
  state.repairDate = event.target.value;
  renderRepairList();
});

els.repairReset.addEventListener("click", () => {
  state.repairKeyword = "";
  state.repairStatus = "全部";
  state.repairDate = "";
  els.repairKeyword.value = "";
  els.repairStatus.value = "全部";
  els.repairDate.value = "";
  renderRepairList();
});

els.addRepair.addEventListener("click", () => openRepair("新增"));

els.list.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.dataset.action === "上线") openApply(id);
  if (button.dataset.action === "查看") openDetail(id);
  if (button.dataset.action === "撤回") requestWithdraw(id);
});

els.runList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-run-history]");
  if (button) openRunHistory(Number(button.dataset.runHistory));
});

els.warningList.addEventListener("click", (event) => {
  const confirmButton = event.target.closest("button[data-warning-confirm]");
  const curveButton = event.target.closest("button[data-warning-curve]");
  if (confirmButton) confirmWarning(Number(confirmButton.dataset.warningConfirm));
  if (curveButton) openWarningCurve(Number(curveButton.dataset.warningCurve));
});

els.acceptList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-accept-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.dataset.acceptAction === "申请验收") openAcceptApply(id);
  if (button.dataset.acceptAction === "查看") openAcceptView(id);
});

els.transferList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-transfer-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.dataset.transferAction === "调入验收") openTransferIn(id);
  if (button.dataset.transferAction === "调拨验收查看") openTransferAcceptView(id);
  if (button.dataset.transferAction === "调拨路径") openTransferPath(id);
});

els.inventoryList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-inventory-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.dataset.inventoryAction === "查看") openInventoryView(id);
  if (button.dataset.inventoryAction === "盘点") openInventoryCheck(id);
});

els.standardList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-standard-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.dataset.standardAction === "查看") openStandard("查看", id);
  if (button.dataset.standardAction === "编辑") openStandard("编辑", id);
  if (button.dataset.standardAction === "删除") requestStandardDelete(id);
});

els.planTaskList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-plan-task-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.dataset.planTaskAction === "执行") openPlanTaskExecute(id);
  if (button.dataset.planTaskAction === "查看") openPlanTaskView(id);
});

els.unplannedTaskList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-unplanned-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.dataset.unplannedAction === "查看") openUnplannedTask("查看", id);
  if (button.dataset.unplannedAction === "编辑") openUnplannedTask("编辑", id);
  if (button.dataset.unplannedAction === "删除") requestUnplannedDelete(id);
  if (button.dataset.unplannedAction === "执行") openUnplannedExecute(id);
});

els.repairList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-repair-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.dataset.repairAction === "查看") openRepair("查看", id);
  if (button.dataset.repairAction === "编辑") openRepair("编辑", id);
});

els.acceptBody.addEventListener("click", (event) => {
  const upload = event.target.closest("button[data-material-upload]");
  const view = event.target.closest("button[data-material-view]");
  const close = event.target.closest(".close-accept-inline");
  const save = event.target.closest("#saveAcceptApply");
  const submit = event.target.closest("#submitAcceptApply");
  const item = acceptances.find((row) => row.id === state.activeAcceptanceId);
  if (upload && item) {
    const name = upload.dataset.materialUpload;
    if (!item.materials.find((row) => row.name === name)) {
      const format = acceptanceMaterials.find((row) => row[0] === name)?.[1] || "";
      item.materials.push({ name, format, file: `${name}上传文件.pdf`, status: "待提交", auditor: "-", auditTime: "-", opinion: "-" });
    }
    upload.textContent = "已上传";
    upload.className = "primary-btn";
    showToast(`${name}上传成功`);
  }
  if (view) openMaterialDetail(view.dataset.materialView);
  if (close) closeAccept();
  if (save && item) {
    item.materials = item.materials.map((row) => ({ ...row, status: row.status === "待提交" ? "已保存" : row.status }));
    showToast("保存成功");
  }
  if (submit && item) {
    item.acceptStatus = "未验收";
    item.applyStatus = "已申请";
    item.applyDate = formatNow();
    item.materials = item.materials.length ? item.materials.map((row) => ({ ...row, status: "待审核" })) : acceptanceMaterials.map(([name, format]) => ({ name, format, file: `${name}上传文件.pdf`, status: "待审核", auditor: "-", auditTime: "-", opinion: "-" }));
    closeAccept();
    renderAcceptList();
    showToast("提交成功，已进入待审核");
  }
});

els.transferBody.addEventListener("click", (event) => {
  const close = event.target.closest(".close-transfer-inline");
  const submit = event.target.closest("#submitTransferIn");
  const item = transfers.find((row) => row.id === state.activeTransferId);
  if (close) closeTransfer();
  if (submit && item) {
    item.status = "调拨成功";
    item.acceptStatus = "调拨成功";
    item.acceptTime = formatNow();
    closeTransfer();
    renderTransferList();
    showToast("调入验收确认成功");
  }
});

els.inventoryBody.addEventListener("click", (event) => {
  if (event.target.closest(".close-inventory-inline")) closeInventory();
  if (event.target.closest("#openInventoryDetail")) openInventoryDetail();
  const item = inventoryTasks.find((row) => row.id === state.activeInventoryId);
  const checkScan = event.target.closest("[data-inventory-check-scan]");
  if (checkScan) {
    const firstYes = els.inventoryBody.querySelector('.inventory-check-item input[type="radio"]');
    if (firstYes) firstYes.checked = true;
    showToast("扫码成功，已标记该模具盘得");
  }
  const surplusScan = event.target.closest("[data-surplus-scan]");
  if (surplusScan) {
    const card = surplusScan.closest(".inventory-surplus-card");
    const inputs = card ? card.querySelectorAll("input") : [];
    const mold = availableStandardMolds()[Number(surplusScan.dataset.surplusScan) % availableStandardMolds().length];
    if (inputs[0]) inputs[0].value = mold.code;
    if (inputs[1]) inputs[1].value = mold.name;
    if (inputs[2]) inputs[2].value = "扫码发现未在应盘清单中的模具";
    showToast("扫码成功，已录入盘盈模具");
  }
  if (event.target.closest("[data-add-surplus-row]") && item) {
    state.inventorySurplusRows += 1;
    renderInventoryCheckBody(item);
    decorateInventoryScanControls();
    showToast("已新增一行盘盈录入");
  }
  const removeSurplus = event.target.closest("[data-remove-surplus-row]");
  if (removeSurplus && item) {
    state.inventorySurplusRows = Math.max(1, state.inventorySurplusRows - 1);
    renderInventoryCheckBody(item);
    decorateInventoryScanControls();
    showToast("已删除一行盘盈录入");
  }
  if (event.target.closest("#saveInventory")) showToast("保存成功");
  if (event.target.closest("#submitInventory") && item) {
    item.status = "盘点完成";
    item.found = item.should - 1;
    item.lost = 1;
    item.surplus = 1;
    closeInventory();
    renderInventoryList();
    showToast("提交成功，盘点完成");
  }
});

els.inventoryDetailBody.addEventListener("click", (event) => {
  if (event.target.closest(".close-inventory-detail-inline")) closeInventoryDetail();
});

els.standardBody.addEventListener("click", (event) => {
  if (event.target.closest(".close-standard-inline")) closeStandard();
  const addMold = event.target.closest("[data-standard-add-mold]");
  const addDetail = event.target.closest("[data-standard-add-detail]");
  const removeMold = event.target.closest("[data-remove-standard-mold]");
  const removeDetail = event.target.closest("[data-remove-standard-detail]");
  const editDetail = event.target.closest("[data-edit-standard-detail]");
  const upload = event.target.closest("[data-standard-upload]");
  const form = els.standardBody.querySelector("#standardForm");
  if (form && state.standardDraft) {
    const data = new FormData(form);
    state.standardDraft.name = data.get("name") || "";
    state.standardDraft.jobType = data.get("jobType") || "";
    state.standardDraft.moldType = data.get("moldType") || "";
  }
  if (addMold) openStandardMoldPicker();
  if (addDetail) openStandardDetailEditor();
  if (removeMold && state.standardDraft) {
    state.standardDraft.molds.splice(Number(removeMold.dataset.removeStandardMold), 1);
    state.standardDraft.moldCount = state.standardDraft.molds.length;
    renderStandardEditor(form.dataset.mode, false);
    showToast("关联模具已删除");
  }
  if (removeDetail && state.standardDraft) {
    state.standardDraft.details.splice(Number(removeDetail.dataset.removeStandardDetail), 1);
    renderStandardEditor(form.dataset.mode, false);
    showToast("作业明细已删除");
  }
  if (editDetail) openStandardDetailEditor(Number(editDetail.dataset.editStandardDetail));
  if (upload && state.standardDraft) {
    state.standardDraft.attachments.push("作业标准附件.png");
    renderStandardEditor(form.dataset.mode, false);
    showToast("附件上传成功");
  }
});

els.standardBody.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target.closest("#standardForm");
  if (!form) return;
  const data = new FormData(form);
  const mode = form.dataset.mode;
  const draft = state.standardDraft || createBlankStandard();
  draft.name = data.get("name") || draft.name || "新建作业标准";
  draft.jobType = data.get("jobType") || draft.jobType || "保养";
  draft.moldType = data.get("moldType") || draft.moldType || "多型腔两板模";
  draft.moldCount = draft.molds.length;
  if (mode === "新增") {
    jobStandards.unshift({
      id: Date.now(),
      no: draft.no,
      name: draft.name,
      jobType: draft.jobType,
      moldType: draft.moldType,
      moldCount: draft.moldCount,
      molds: draft.molds,
      details: draft.details,
      attachments: draft.attachments,
    });
    showToast("新增作业标准成功");
  } else {
    const item = jobStandards.find((row) => row.id === state.activeStandardId);
    if (item) {
      Object.assign(item, draft);
      item.id = state.activeStandardId;
      showToast("保存成功");
    }
  }
  closeStandard();
  renderStandardList();
});

els.standardSubBody.addEventListener("click", (event) => {
  const cancel = event.target.closest(".close-standard-sub-inline");
  if (cancel) {
    event.preventDefault();
    event.stopPropagation();
    closeStandardSub();
    if (state.subDrawerContext === "unplannedMold") openUnplannedTaskDrawer();
    else openStandardDrawer();
    return;
  }
  if (event.target.closest("[data-standard-mold-search]")) showToast("查询成功");
  if (event.target.closest("[data-standard-mold-reset]")) showToast("筛选已重置");
  if (event.target.closest("#confirmPickStandardMolds") && state.standardDraft) {
    event.preventDefault();
    event.stopPropagation();
    const picked = [...els.standardSubBody.querySelectorAll("input[data-pick-mold]:checked")].map((input) => availableStandardMolds()[Number(input.dataset.pickMold)]);
    const exists = new Set(state.standardDraft.molds.map((mold) => mold.code));
    picked.forEach((mold) => {
      if (!exists.has(mold.code)) state.standardDraft.molds.push(mold);
    });
    state.standardDraft.moldCount = state.standardDraft.molds.length;
    closeStandardSub();
    returnToStandardEditor();
    showToast("关联模具添加成功");
  }
  if (event.target.closest("#confirmPickUnplannedMolds") && state.unplannedDraft) {
    event.preventDefault();
    event.stopPropagation();
    const picked = [...els.standardSubBody.querySelectorAll("input[data-pick-unplanned-mold]:checked")].map((input) => availableStandardMolds()[Number(input.dataset.pickUnplannedMold)]);
    const exists = new Set(state.unplannedDraft.molds.map((mold) => mold.code));
    picked.forEach((mold) => {
      if (!exists.has(mold.code)) state.unplannedDraft.molds.push({ ...mold, standardId: 1, maintenanceStatus: "" });
    });
    closeStandardSub();
    renderUnplannedEditor(state.unplannedMode, state.unplannedMode === "查看");
    openUnplannedTaskDrawer();
    showToast("关联模具添加成功");
  }
});

els.standardSubBody.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target.closest("#standardDetailForm");
  if (!form || !state.standardDraft) return;
  const data = new FormData(form);
  const row = {
    name: data.get("name") || "作业明细",
    content: data.get("content") || "内容事项",
    check: data.get("check") || "检查项",
  };
  const index = form.dataset.index === "" ? null : Number(form.dataset.index);
  if (index === null) state.standardDraft.details.push(row);
  else state.standardDraft.details[index] = row;
  closeStandardSub();
  returnToStandardEditor();
  showToast(index === null ? "作业明细添加成功" : "作业明细保存成功");
});

els.planTaskBody.addEventListener("click", (event) => {
  if (event.target.closest(".close-plan-task-inline")) closePlanTask();
  const standardButton = event.target.closest("[data-plan-standard-view]");
  if (standardButton) {
    openPlanTaskDrawer();
    openStandard("查看", Number(standardButton.dataset.planStandardView));
  }
  const confirm = event.target.closest("#confirmPlanTaskExecute");
  if (confirm) {
    const item = planTasks.find((row) => row.id === state.activePlanTaskId);
    const selected = els.planTaskBody.querySelector("[data-plan-maintenance-status]")?.value;
    if (item) {
      item.maintenanceStatus = selected || "正常";
      item.status = selected === "执行中" ? "执行中" : "已完成";
      item.actualUser = item.expectedUser;
      item.actualTime = formatNow();
      item.duration = item.duration === "-" ? "20分钟" : item.duration;
      item.result = item.maintenanceStatus;
    }
    closePlanTask();
    renderPlanTaskList();
    showToast("维保任务执行成功");
  }
});

els.unplannedTaskBody.addEventListener("click", (event) => {
  if (event.target.closest(".close-unplanned-inline")) closeUnplannedTask();
  const addMold = event.target.closest("[data-unplanned-add-mold]");
  const removeMold = event.target.closest("[data-remove-unplanned-mold]");
  const form = els.unplannedTaskBody.querySelector("#unplannedTaskForm");
  if (form && state.unplannedDraft) {
    const data = new FormData(form);
    state.unplannedDraft.name = data.get("name") || "";
    state.unplannedDraft.type = data.get("type") || "";
    state.unplannedDraft.duration = data.get("duration") || "当天";
    state.unplannedDraft.expectedUser = data.get("expectedUser") || "";
    state.unplannedDraft.expectedTime = data.get("expectedTime") || "";
  }
  if (addMold && state.unplannedDraft) {
    openUnplannedMoldPicker();
  }
  if (removeMold && state.unplannedDraft) {
    state.unplannedDraft.molds.splice(Number(removeMold.dataset.removeUnplannedMold), 1);
    renderUnplannedEditor(state.unplannedMode, false);
    showToast("关联模具已删除");
  }
});

els.unplannedTaskBody.addEventListener("submit", (event) => {
  event.preventDefault();
  const editForm = event.target.closest("#unplannedTaskForm");
  const executeForm = event.target.closest("#unplannedExecuteForm");
  if (editForm) {
    const data = new FormData(editForm);
    const draft = state.unplannedDraft || createBlankUnplannedTask();
    draft.name = data.get("name") || draft.name || "新建非计划维保任务";
    draft.type = data.get("type") || draft.type || "点检";
    draft.duration = data.get("duration") || draft.duration || "当天";
    draft.expectedUser = data.get("expectedUser") || draft.expectedUser || "张强";
    draft.expectedTime = data.get("expectedTime") || draft.expectedTime || formatNow();
    draft.molds.forEach((mold, index) => {
      const standardValue = els.unplannedTaskBody.querySelector(`[data-unplanned-standard="${index}"]`)?.value;
      mold.standardId = Number(standardValue || mold.standardId || 1);
    });
    if (editForm.dataset.mode === "新增") {
      unplannedTasks.unshift({ ...draft, id: Date.now() });
      showToast("新增成功");
    } else {
      const item = unplannedTasks.find((row) => row.id === state.activeUnplannedTaskId);
      if (item) Object.assign(item, draft, { id: state.activeUnplannedTaskId });
      showToast("保存成功");
    }
    closeUnplannedTask();
    renderUnplannedTaskList();
  }
  if (executeForm) {
    const item = unplannedTasks.find((row) => row.id === state.activeUnplannedTaskId);
    const data = new FormData(executeForm);
    if (item) {
      item.actualUser = data.get("actualUser") || item.expectedUser || "当前用户";
      item.actualTime = data.get("actualTime") || formatNow();
      item.molds.forEach((mold, index) => {
        const selected = els.unplannedTaskBody.querySelector(`[data-unplanned-maintenance-status="${index}"]`)?.value || "正常";
        mold.maintenanceStatus = selected;
      });
      item.result = item.molds.some((mold) => mold.maintenanceStatus === "异常") ? "异常" : "正常";
    }
    closeUnplannedTask();
    renderUnplannedTaskList();
    showToast("执行结果已更新");
  }
});

els.repairBody.addEventListener("click", (event) => {
  if (event.target.closest(".close-repair-inline")) closeRepair();
  if (event.target.closest("[data-repair-upload]") && state.repairDraft) {
    state.repairDraft.photo = "故障照片.png";
    renderRepairForm(state.repairMode, false);
    showToast("故障照片上传成功");
  }
});

els.repairBody.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target.closest("#repairForm");
  if (!form) return;
  const data = new FormData(form);
  const draft = state.repairDraft || createBlankRepair();
  ["moldCode", "moldName", "faultType", "faultPart", "severity", "priority", "description", "contact", "phone", "owner", "repairDays"].forEach((key) => {
    draft[key] = data.get(key) || draft[key] || "";
  });
  draft.applyTime = draft.applyTime || formatNow().slice(0, 10);
  draft.applicant = draft.applicant || draft.contact || "当前用户";
  draft.applyStatus = "已申请";
  if (form.dataset.mode === "新增") {
    repairOrders.unshift({ ...draft, id: Date.now(), no: draft.no || `WX${Date.now().toString().slice(-10)}` });
    showToast("报修申请保存成功");
  } else {
    const item = repairOrders.find((row) => row.id === state.activeRepairId);
    if (item) Object.assign(item, draft, { id: state.activeRepairId });
    showToast("报修申请更新成功");
  }
  closeRepair();
  renderRepairList();
});

document.querySelectorAll(".close-apply").forEach((button) => button.addEventListener("click", closeApply));
document.querySelectorAll(".close-detail").forEach((button) => button.addEventListener("click", closeDetail));
document.querySelectorAll(".close-curve").forEach((button) => button.addEventListener("click", closeCurve));
document.querySelectorAll(".close-accept").forEach((button) => button.addEventListener("click", closeAccept));
document.querySelectorAll(".close-material").forEach((button) => button.addEventListener("click", closeMaterial));
document.querySelectorAll(".close-transfer").forEach((button) => button.addEventListener("click", closeTransfer));
document.querySelectorAll(".close-inventory").forEach((button) => button.addEventListener("click", closeInventory));
document.querySelectorAll(".close-inventory-detail").forEach((button) => button.addEventListener("click", closeInventoryDetail));
document.querySelectorAll(".close-standard").forEach((button) => button.addEventListener("click", closeStandard));
document.querySelectorAll(".close-standard-sub").forEach((button) => button.addEventListener("click", closeStandardSub));
document.querySelectorAll(".close-plan-task").forEach((button) => button.addEventListener("click", closePlanTask));
document.querySelectorAll(".close-unplanned-task").forEach((button) => button.addEventListener("click", closeUnplannedTask));
document.querySelectorAll(".close-repair").forEach((button) => button.addEventListener("click", closeRepair));
document.querySelector("#cancelWithdraw").addEventListener("click", closeWithdraw);
document.querySelector("#confirmWithdraw").addEventListener("click", confirmWithdraw);
document.querySelector("#cancelStandardDelete").addEventListener("click", closeStandardDelete);
document.querySelector("#confirmStandardDelete").addEventListener("click", confirmStandardDelete);
document.querySelector("#cancelUnplannedDelete").addEventListener("click", closeUnplannedDelete);
document.querySelector("#confirmUnplannedDelete").addEventListener("click", confirmUnplannedDelete);
[
  ["#applyScanBtn", handleApplyScan],
  ["#runScanBtn", handleRunScan],
  ["#warningScanBtn", handleWarningScan],
  ["#acceptScanBtn", handleAcceptScan],
  ["#transferScanBtn", handleTransferScan],
  ["#standardScanBtn", handleStandardScan],
  ["#planTaskScanBtn", handlePlanTaskScan],
  ["#unplannedTaskScanBtn", handleUnplannedTaskScan],
  ["#repairScanBtn", handleRepairScan],
].forEach(([selector, handler]) => {
  document.querySelector(selector)?.addEventListener("click", handler);
});

document.querySelector("#scanIotBtn").addEventListener("click", () => {
  const scannedNo = `WL${Date.now().toString().slice(-10)}`;
  els.applyForm.elements.iotNo.value = scannedNo;
  showToast("扫码成功，已添加物联号");
});
els.applyForm.addEventListener("submit", submitApply);

renderList();
renderRunList();
renderWarningList();
renderAcceptList();
renderTransferList();
renderInventoryList();
renderStandardList();
renderPlanTaskList();
renderUnplannedTaskList();
renderRepairList();
showPage("login");
