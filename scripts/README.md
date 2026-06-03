# 数据库数据提取脚本

## 概述

这些脚本用于从 `cedb_stg` 数据库提取真实数据，填充到大屏的 `realData.ts` 中。

## 文件说明

| 文件 | 说明 |
|------|------|
| `extract_db.sql` | SQL查询脚本，可直接在MySQL客户端执行 |
| `extract_db.py` | Python自动化提取脚本，输出JSON |

## 使用方法

### 方法一：直接执行SQL（推荐）

1. 连接数据库：
```bash
mysql -h 192.168.0.30 -u root -p cedb_stg
```

2. 执行SQL脚本：
```sql
source extract_db.sql
```

3. 将查询结果填入 `src/data/realData.ts`

### 方法二：Python自动提取

1. 安装依赖：
```bash
pip install pymysql
```

2. 修改配置：
编辑 `extract_db.py`，设置数据库密码：
```python
DB_CONFIG = {
    'host': '192.168.0.30',
    'port': 3306,
    'user': 'root',
    'password': '你的密码',  # <-- 修改这里
    'database': 'cedb_stg',
    ...
}
```

3. 运行脚本：
```bash
cd scripts
python extract_db.py
```

4. 查看输出：
```bash
cat output/dashboard_data.json
```

## 数据映射表

| 大屏数据 | 数据库表 | SQL/Python 对应 |
|---------|---------|----------------|
| activeTeachers | tb_agent_invoke_logs | COUNT(DISTINCT req_user_id) |
| aiReliefHours | tb_agent_invoke_logs | SUM(TIMESTAMPDIFF(MINUTE, ...)) / 60 |
| featureUsageRanking | tb_agent_invoke_logs | GROUP BY req_path |
| dailyAiCalls | tb_agent_invoke_logs | GROUP BY DATE(invoke_time) |
| weeklyReliefHours | tb_agent_invoke_logs | 夏瑞君近7天时长 |
| aiGeneratedLessonPlans | tb_agent_lesson_plan | COUNT(*) WHERE create_by_name='夏瑞君' |
| aiGradedAssignments | tb_agent_stu_homework_correction_info | COUNT(*) WHERE class_id='5_1' |
| classLearningData | tb_agent_stu_learning_portrait_score | WHERE class_id='5_1' |

## 注意事项

1. **字段名确认**：执行SQL前先运行第9条（DESCRIBE），确认实际字段名与脚本一致
2. **教师ID确认**：执行第8条获取所有教师列表，确认夏瑞君的 `req_user_id`
3. **班级ID确认**：确认五1班在数据库中的 `class_id`
4. **school_id**：目前脚本未按学校过滤，如需单校统计，请确认表中有 school_id 字段

## 数据提取后操作

提取完成后，将数据填入 `src/data/realData.ts` 中对应的字段：

```typescript
// 示例：填入活跃教师数
export const realGlobalMetrics = {
  activeTeachers: 5,  // <-- 填入数据库查询结果
  ...
};
```

然后刷新浏览器即可看到更新后的数据。
