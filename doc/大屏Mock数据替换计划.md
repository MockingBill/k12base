# 大屏Mock数据替换为真实数据 — 实施计划

## Context

教育厅基教大模型项目大屏目前使用Mock数据展示。当前试点阶段仅有 **白云区第四小学** 1所学校接入，**五年级1班** 有课堂分析数据（夏瑞君老师《道德与法治》2026-04-30），数据库有AI调用日志。用户要求：**大屏布局和全部61个数据维度保持不变，所有展示数据必须是真实生产数据，无数据时如实呈现（不编造）**，用于向教育厅领导汇报。

## 总体策略

**「真实为骨，空态为肤，标注为魂」**

1. **布局零改动**：不删除、不隐藏任何模块，保持现有三角色视角和全部数据维度
2. **数据全替换**：每个数据点必须有真实来源（Excel课表 / MySQL数据库 / 中庆课堂报告）
3. **空态标准化**：无真实数据时，数值位置显示 `"—"`，图表位置显示 `"暂无数据"` 占位，趋势图保留坐标轴但只有真实数据点
4. **来源可追溯**：关键数据旁添加小字标注数据来源（如 `"基于课表统计"`、`"基于1节课堂分析"`）

## 真实数据来源映射

| 来源 | 可提取数据 | 提取方式 |
|:---|:---|:---|
| **Excel课表** | 教师总数、班级总数、年级分布、学科分布、班主任信息、任课教师名单 | Python pandas解析 |
| **MySQL `cedb_stg`** | 活跃教师数、功能调用次数/排行、减负时长、备课/批改/出题数量、学生学习画像、作业批改记录 | SQL查询 |
| **中庆课堂报告** | S-T分析(Rt/St/Ch)、四维度指标、课堂场景分布、四何问题分布、教师语速/口头禅、教学行为时长 | PDF已提取 |

## Phase 1: 数据提取（前置准备）

### 1.1 课表数据提取脚本

创建 `scripts/extract_schedule.py`：

```python
import pandas as pd

xls = pd.ExcelFile('白云第四小学25-26-2课程表(1).xls')

# Sheet"全校课表" → 提取：
# - 教师总数（去重）
# - 班级总数（去重：一1班~六2班 = 10个班）
# - 年级分布（1-6年级各几个班）
# - 学科分布（语文/数学/英语/道法/科学/音乐/美术/体育/信息技术/班会）
# - 五1班任课教师名单
# - 班主任：杨晓玲
```

**预期输出**（写入 `src/data/realData.ts`）：
- `totalTeachers: 24`
- `totalClasses: 10`
- `gradeDistribution: [{grade:'一年级',classCount:2}, ...]`
- `subjectDistribution: [{subject:'语文',teacherCount:4}, ...]`
- `classTeachers_5_1: ['赵静','李青','夏瑞君','杨晓玲',...]`

### 1.2 数据库数据提取SQL

创建 `scripts/extract_db.sql`：

```sql
-- 活跃教师数（白云四小）
SELECT COUNT(DISTINCT user_id) AS active_teachers
FROM tb_agent_invoke_logs
WHERE school_id = 'baiyun_4th';

-- 各功能使用次数排行
SELECT function_type, COUNT(*) AS usage_count
FROM tb_agent_invoke_logs
WHERE school_id = 'baiyun_4th'
GROUP BY function_type
ORDER BY usage_count DESC;

-- 教师个人使用统计（夏瑞君）
SELECT 
  COUNT(*) AS total_calls,
  SUM(duration_minutes) AS total_minutes,
  function_type,
  COUNT(*) AS func_count
FROM tb_agent_invoke_logs
WHERE user_id = 'xia_ruijun' AND created_at >= '2026-04-01'
GROUP BY function_type;

-- 学生学习画像（五1班）
SELECT * FROM tb_agent_stu_learning_portrait_score
WHERE class_id = '5_1' AND school_id = 'baiyun_4th';

-- 作业批改数据（五1班）
SELECT * FROM tb_agent_stu_homework_correction_info
WHERE class_id = '5_1' AND school_id = 'baiyun_4th';
```

> **注意**：需确认数据库连接信息和字段名，脚本需由用户提供DB连接后执行。

### 1.3 中庆报告数据（已提取，直接硬编码）

```typescript
// 夏瑞君《道德与法治》2026-04-30 课堂分析
const zhongqingLessonData = {
  teacher: '夏瑞君',
  subject: '道德与法治',
  class: '五年级1班',
  date: '2026-04-30',
  
  // S-T分析
  stAnalysis: { rt: 0.67, st: 0.33, ch: 0.26, mode: '混合型' as const },
  
  // 四维度
  fourDimensions: {
    engagement: 72.8,      // 参与度
    consistency: 56.3,     // 行为一致性
    headUpRate: 52.7,      // 抬头率
    activity: 26.3,        // 行为活跃度
  },
  
  // 课堂场景（分钟数需从百分比推算，假设40分钟课时）
  scenes: {
    knowledgeExplanation: 20.6,  // 讲解 51.5%
    teacherStudentDialogue: 3.0, // 对话 7.4%
    groupLearning: 0,            // 小组学习（报告中未明确）
    presentation: 0,             // 汇报展示（报告中未明确）
    practice: 7.7,               // 练习 19.3%
    // 其他 22.2% → 未归类或混合
  },
  
  // 四何问题
  questions: { what: 28, why: 7, how: 18, if: 0, other: 37 }, // 总计90题
  
  // 教师话语
  speechRate: 237,  // 字/分钟
  fillerWords: [
    { word: '啊', count: 54 },
    { word: '呃', count: 15 },
  ],
  
  // 教学行为（需从报告中提取具体秒数/分钟数）
  behaviors: {
    lecture: 18,   // 需确认
    patrol: 8,
    question: 12,
    board: 6,
    observe: 4,
  },
  
  teacherResponseTime: 3.5,  // 需确认
  studentResponseTime: 2.8,  // 需确认
};
```

## Phase 2: 代码修改

### 2.1 新增文件：`src/data/realData.ts`

存放所有从真实来源提取的数据。结构按三视角组织，与 `mockData.ts` 平行。

```typescript
// src/data/realData.ts
// ==================== 真实数据来源 ====================
// 课表: 白云第四小学25-26-2课程表(1).xls
// 数据库: cedb_stg (tb_agent_invoke_logs, tb_agent_stu_learning_portrait_score, ...)
// 课堂分析: 中庆《道德与法治》夏瑞君 2026-04-30 课堂观察分析报告

export const realGlobalMetrics = {
  schoolsCount: 1,           // 真实：仅白云四小接入
  activeTeachers: 0,         // TODO: 从DB统计
  coveredStudents: 450,      // 推算：10班 × 45人（需标注"基于课表班级数推算"）
  aiReliefHours: 0,          // TODO: 从DB累加invoke_logs
  satisfactionScore: null,   // 无调研数据
  npsScore: null,            // 无调研数据
};

// ...（其他真实数据常量）
```

### 2.2 修改文件：`src/data/mockData.ts`

**策略**：`mockData.ts` 改为 "数据聚合层"，从 `realData.ts` 导入真实值，保持导出结构完全不变，确保三视图import路径无需修改。

```typescript
// src/data/mockData.ts
import { realGlobalMetrics, realDistrictCoverage, ... } from './realData';

// 导出结构完全不变，但值来自真实数据
export const globalMetrics: GlobalMetrics = {
  schoolsCount: realGlobalMetrics.schoolsCount,
  activeTeachers: realGlobalMetrics.activeTeachers ?? 0,
  coveredStudents: realGlobalMetrics.coveredStudents ?? 0,
  aiReliefHours: realGlobalMetrics.aiReliefHours ?? 0,
  satisfactionScore: realGlobalMetrics.satisfactionScore, // 可能为null
  npsScore: realGlobalMetrics.npsScore,                   // 可能为null
};
```

### 2.3 类型适配：`src/types/dashboard.ts`

关键类型增加 `null` 支持，用于无数据场景：

```typescript
export interface GlobalMetrics {
  schoolsCount: number;
  activeTeachers: number;
  coveredStudents: number;
  aiReliefHours: number;
  satisfactionScore: number | null;  // ← 新增null支持
  npsScore: number | null;           // ← 新增null支持
}

export interface SchoolMetrics {
  totalTeachers: number;
  activeTeachers: number;
  totalStudents: number;
  weeklyReliefHours: number;
  satisfactionScore: number | null;  // ← 新增null支持
  aiUsageRate: number;
}
```

### 2.4 组件增强

#### `src/components/KpiCard.tsx`

支持 `value` 为 `null` 时显示 `"—"`，隐藏趋势箭头：

```typescript
interface KpiCardProps {
  label: string;
  value: string | number | null;  // ← 扩展
  // ...
}

// 渲染逻辑
<span className="text-[32px] font-bold ...">
  {value === null || value === undefined ? '—' : value}
</span>
```

#### `src/components/GaugeChart.tsx`

支持 `value` 为 `null`：

```typescript
interface GaugeChartProps {
  value: number | null;  // ← 扩展
  // ...
}

// null时显示占位
if (value === null) {
  return <div className="flex flex-col items-center justify-center h-full text-gray-400">—</div>;
}
```

#### 新增 `src/components/EmptyChart.tsx`

用于图表无数据时的统一占位：

```typescript
// 显示 "暂无数据" 或 "数据采集中"，保留图表容器高度避免布局跳动
export default function EmptyChart({ message = '暂无数据' }: { message?: string }) {
  return (
    <div className="flex items-center justify-center h-full text-[#9CA3AF] text-sm">
      {message}
    </div>
  );
}
```

### 2.5 三视图修改清单

#### `DashboardProvince.tsx` — 省厅视角

| 模块 | 修改内容 | 真实数据来源 |
|:---|:---|:---|
| 4个KPI Card | `schoolsCount=1`；`activeTeachers`从DB；`coveredStudents=450`(标注推算)；`aiReliefHours`从DB；满意度/NPS隐藏趋势 | realData |
| 系统覆盖情况 | `districtCoverage` 只保留**贵阳市-白云区**1个格子(1所学校)，其余8个市显示 `"未接入"` 或灰色 `"—"` | realData |
| 学校类型分布 | 只有小学1所 → 饼图显示 `小学 100%` | 课表 |
| 全省课堂教学质量 | `provinceAvgEngagement=72.8`(夏瑞君课，标注)；教学模式分布用夏瑞君课数据；**各市参与度对比删除/改为单校展示** | 中庆报告 |
| AI使用活跃情况 | `featureUsageRanking` 从DB真实排行；`dailyAiCalls`从DB按日统计 | DB |
| 减负成效 | `reliefTrend` 从DB按周统计；`topReliefFeatures`从DB；其余有数据则填，无则 `"—"` | DB |
| 教学增效 | `interactionRateComparison`等无真实来源 → **全部 `"—"`** | — |
| 教师反馈 | `satisfactionGauge=94.2` → **`null`**；`npsGauge=72` → **`null`**；评论全部删除或显示 `"调研进行中"` | — |
| 系统状态 | 可用性/响应时间/并发量从**真实系统监控**获取 | 运维接口 |
| Header KPIs | 同步为真实值 | realData |
| Footer播报 | 改为白云四小试点相关真实播报 | 人工编写 |
| 灵犀洞察 | 基于真实数据生成洞察文案 | 人工编写 |

#### `DashboardSchool.tsx` — 校长视角

> **注意**：此视图有大量**组件内部硬编码数据**（`FEATURE_DATA`、`SUBJECT_PIE_DATA`、`GRADE_BAR_DATA`、`WEEKLY_TEACHER_COUNTS`、`RELIEF_TREND`、`EFFICIENCY_TREND`、`REGION_RANKINGS`、`RADAR_DATA`），这些必须改为从mockData.ts导入或计算。

| 模块 | 修改内容 | 真实数据来源 |
|:---|:---|:---|
| 3个KPI Card | `activeTeachers/totalTeachers=DB统计/24`；`覆盖班级=10`；`覆盖学生=450`(标注) | 课表+DB |
| 功能使用排名 | `FEATURE_DATA` → 从 `schoolFeatureRanking` (DB真实排行) | DB |
| 学科分布 | `SUBJECT_PIE_DATA` → 从 `subjectDistribution` (课表统计：语文/数学/英语/道法/科学/音乐/美术/体育/信息/班会) | 课表 |
| 年级分布 | `GRADE_BAR_DATA` → 从 `gradeDistribution` (1-6年级，每级2个班) | 课表 |
| 教师活跃趋势 | `WEEKLY_TEACHER_COUNTS` → 从DB按周统计 | DB |
| 减负成效 | `RELIEF_TREND` → 从DB；三卡片数值有则填，无则 `"—"` | DB |
| 教学增效 | `EFFICIENCY_TREND`等 → 有数据则填，无则 `"—"` | DB |
| 区域排名 | `REGION_RANKINGS` → **只有1所学校，无法排名。保留模块框架，显示 `"试点阶段，排名数据待积累"`** | — |
| 六维雷达图 | `RADAR_DATA` → **只有本校有数据，无区域对比。只显示本校线，其余标 `"—"`** | — |
| 课堂态势 | `schoolTeachingModeDist` → 夏瑞君课数据；`schoolTeacherQualityRank` → **只有夏瑞君1人有分析，只显示1条，其余 `"未分析"`** | 中庆 |
| 教师提问分析 | `schoolTeacherQuestions` → **只有夏瑞君1人有数据，只显示1条** | 中庆 |
| S-T散点图 | `schoolScatterData` → **只有夏瑞君1个点 (Rt=67,St=33)** | 中庆 |
| Header KPIs | 同步为真实值 | realData |

#### `DashboardTeacher.tsx` — 教师视角

> ** richest real data source ** — 中庆报告+数据库个人记录

| 模块 | 修改内容 | 真实数据来源 |
|:---|:---|:---|
| Hero KPI区 | `weeklyReliefHours`从DB；`aiGeneratedLessonPlans`从DB；`aiGradedAssignments`从DB；`teacherQualityScore`从夏瑞君课计算 | DB+中庆 |
| 使用频次趋势 | `personalUsageStats.trend` → DB该教师近7天调用时长 | DB |
| 课堂质量评分 | `teacherQualityScore` → 夏瑞君课综合得分（需确认中庆报告是否有综合分，若无则四维度均值 `(72.8+56.3+52.7+26.3)/4=52.0`）；四维度显示真实值 | 中庆 |
| 四维度曲线 | `teacherFourDimensionTrend` → **只有第1周有数据(夏瑞君课)，其余7周显示 `"—"` 或只画1个点** | 中庆 |
| 课堂场景分布 | `teacherSceneDist` → 夏瑞君课真实场景（讲解20.6min/对话3.0min/练习7.7min，其余标 `"其他"`） | 中庆 |
| 四何问题分布 | `teacherQuestionDist` → 夏瑞君课 `{what:28, why:7, how:18, if:0, other:37}` | 中庆 |
| 师生对话时长 | `teacherBehaviorAnalysis` → 真实理答/应答时长 | 中庆 |
| 教学行为雷达 | 真实行为时长 | 中庆 |
| 教师语速/口头禅 | `speechRate=237`；`fillerWords=[{啊:54},{呃:15}]` | 中庆 |
| 课堂实录视频 | 如有则接入真实视频 | — |
| 待办事项 | 基于真实待办生成 | DB |
| 班级学情 | `classLearningData` → `tb_agent_stu_learning_portrait_score` 五1班真实数据 | DB |
| 知识点热力图 | 真实学生画像知识点掌握率 | DB |
| 学生分层 | 真实分数段统计 | DB |
| 薄弱点TOP5 | 真实低分知识点 | DB |
| 学情趋势 | `learningTrend` → **只有班级线，学校/区域线标 `"—"` 或删除** | DB |
| 快捷工具 | 保持现有功能入口 | — |
| Header KPIs | 同步为真实值 | realData |

## Phase 3: 标注规范

所有推算/样本不足的数据，在UI上以 `<span className="text-[10px] text-[#9CA3AF]">` 形式标注：

| 数据类型 | 标注文案 |
|:---|:---|
| 基于课表推算 | `"基于课表统计"` |
| 基于单节课 | `"基于1节课堂分析"` / `"样本：1节课"` |
| 基于DB统计 | `"基于系统调用日志"` |
| 无数据 | `"—"` / `"暂无数据"` / `"数据采集中"` |
| 试点说明 | `"试点阶段"` |

标注位置：DashboardCard的 `extra` 属性、KpiCard下方小字、图表标题右侧。

## Phase 4: 验证清单

### 4.1 数据可追溯验证

对大屏上每个非 `"—"` 的数字，验证来源：

| 数字 | 来源文件/SQL | 验证方式 |
|:---|:---|:---|
| 学校数=1 | 用户确认 | 直接确认 |
| 教师数=24 | Excel课表"全校课表"Sheet | Python脚本去重统计 |
| 班级数=10 | Excel课表 | 去重班级名 |
| 参与度=72.8% | 中庆PDF第X页 | 人工核对 |
| Rt=0.67 | 中庆PDF第X页 | 人工核对 |
| 活跃教师=X | `tb_agent_invoke_logs` | SQL COUNT DISTINCT |
| 学生分层 | `tb_agent_stu_learning_portrait_score` | SQL查询 |

### 4.2 UI验证

- [ ] 三角色切换后，所有模块正常渲染无白屏
- [ ] 值为 `"—"` 的KpiCard不显示趋势箭头
- [ ] 空数组的图表显示 `EmptyChart` 占位，高度不变
- [ ] 单点趋势图正常渲染（只有1个数据点）
- [ ] 标注文字清晰可见但不喧宾夺主

### 4.3 领导汇报场景预演

预演领导可能的提问及应答：

| 领导提问 | 应答（基于真实数据） |
|:---|:---|
| "只有1所学校？" | "是的，目前处于单校试点验证阶段，白云四小已完整接入。" |
| "参与度72.8%是不是低了？" | "这是AI视频分析的真实结果，基于夏瑞君老师1节40分钟课堂。试点初期数据，后续通过AI辅助可逐步提升。" |
| "为什么有些模块没数据？" | "那些模块需要多校对比或长期积累，目前只有1节课、1个班的样本。系统已部署，数据会随着使用自然积累。" |
| "这450个学生都覆盖到了？" | "这是基于课表10个班级、每班约45人的推算，实际覆盖以系统注册为准。" |

## 关键文件列表

| 文件路径 | 操作 | 说明 |
|:---|:---|:---|
| `src/data/realData.ts` | **新增** | 真实数据来源文件 |
| `src/data/mockData.ts` | **修改** | 改为从realData导入 |
| `src/types/dashboard.ts` | **修改** | 关键类型增加 `null` 支持 |
| `src/components/KpiCard.tsx` | **修改** | 支持null值显示 `"—"` |
| `src/components/GaugeChart.tsx` | **修改** | 支持null值 |
| `src/components/EmptyChart.tsx` | **新增** | 图表空数据占位组件 |
| `src/views/DashboardProvince.tsx` | **修改** | 省视角数据替换 |
| `src/views/DashboardSchool.tsx` | **修改** | 校视角数据替换+内部硬编码清理 |
| `src/views/DashboardTeacher.tsx` | **修改** | 教师视角数据替换 |
| `scripts/extract_schedule.py` | **新增** | 课表提取脚本 |
| `scripts/extract_db.sql` | **新增** | 数据库提取SQL |

## 执行顺序建议

```
Step 1: 类型适配 (types/dashboard.ts)
Step 2: 组件增强 (KpiCard/GaugeChart/EmptyChart)
Step 3: 数据提取 (Python脚本 + SQL执行)
Step 4: 创建 realData.ts
Step 5: 修改 mockData.ts 为聚合层
Step 6: 修改 DashboardTeacher.tsx (数据最丰富，先做)
Step 7: 修改 DashboardSchool.tsx (注意内部硬编码)
Step 8: 修改 DashboardProvince.tsx
Step 9: 验证 & 微调标注
```
