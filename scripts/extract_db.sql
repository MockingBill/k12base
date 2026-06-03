-- ============================================================
-- 智课AI大屏 - 数据库提取SQL
-- 数据库: cedb_stg
-- 服务器: 192.168.0.30:3306
-- ============================================================

-- ----------------------------------------------------------
-- 1. 活跃教师数
-- ----------------------------------------------------------
SELECT
    COUNT(DISTINCT req_user_id) AS active_teachers,
    COUNT(DISTINCT req_user_name) AS active_names
FROM tb_agent_invoke_logs
WHERE req_user_id IS NOT NULL
  AND req_user_id != ''
  AND req_user_name IS NOT NULL
  AND req_user_name != '';

-- ----------------------------------------------------------
-- 2. 功能使用排行（近30天）
-- ----------------------------------------------------------
SELECT
    req_path,
    COUNT(*) AS usage_count
FROM tb_agent_invoke_logs
WHERE req_path IS NOT NULL
  AND invoke_time >= DATE_SUB(NOW(), INTERVAL 30 DAY)
GROUP BY req_path
ORDER BY usage_count DESC
LIMIT 10;

-- ----------------------------------------------------------
-- 3. 日均AI调用（近30天）
-- ----------------------------------------------------------
SELECT
    DATE(invoke_time) AS date,
    COUNT(*) AS calls
FROM tb_agent_invoke_logs
WHERE invoke_time >= DATE_SUB(NOW(), INTERVAL 30 DAY)
GROUP BY DATE(invoke_time)
ORDER BY date;

-- ----------------------------------------------------------
-- 4. 教师个人使用统计（夏瑞君 - 近7天）
-- ----------------------------------------------------------
SELECT
    COUNT(*) AS total_calls,
    SUM(TIMESTAMPDIFF(MINUTE, invoke_time, end_time)) AS total_minutes
FROM tb_agent_invoke_logs
WHERE req_user_name = '夏瑞君'
  AND invoke_time >= DATE_SUB(NOW(), INTERVAL 7 DAY)
  AND state = 2;

-- 夏瑞君各功能使用次数
SELECT
    req_path,
    COUNT(*) AS count
FROM tb_agent_invoke_logs
WHERE req_user_name = '夏瑞君'
  AND invoke_time >= DATE_SUB(NOW(), INTERVAL 7 DAY)
GROUP BY req_path
ORDER BY count DESC;

-- ----------------------------------------------------------
-- 5. 教案生成数量（夏瑞君 - 近7天）
-- ----------------------------------------------------------
SELECT COUNT(*) AS lesson_plan_count
FROM tb_agent_lesson_plan
WHERE create_by_name = '夏瑞君'
  AND create_time >= DATE_SUB(NOW(), INTERVAL 7 DAY);

-- ----------------------------------------------------------
-- 6. 作业批改数据（五1班 - 近7天）
-- ----------------------------------------------------------
-- 请先确认tb_agent_stu_homework_correction_info表的字段名
SELECT COUNT(*) AS graded_count
FROM tb_agent_stu_homework_correction_info
WHERE class_id = '5_1'
  AND correction_status = 1
  AND create_time >= DATE_SUB(NOW(), INTERVAL 7 DAY);

-- ----------------------------------------------------------
-- 7. 班级学情数据（五1班）
-- ----------------------------------------------------------
-- 学生成绩
SELECT
    student_name,
    total_score,
    score_level
FROM tb_agent_stu_learning_portrait_score
WHERE class_id = '5_1'
ORDER BY total_score DESC;

-- 知识点掌握情况
SELECT
    knowledge_point,
    AVG(total_score) AS avg_score,
    COUNT(*) AS student_count
FROM tb_agent_stu_learning_portrait_score
WHERE class_id = '5_1'
  AND knowledge_point IS NOT NULL
GROUP BY knowledge_point
ORDER BY avg_score ASC
LIMIT 10;

-- ----------------------------------------------------------
-- 8. 所有教师列表（确认req_user_name）
-- ----------------------------------------------------------
SELECT DISTINCT req_user_name, req_user_id
FROM tb_agent_invoke_logs
WHERE req_user_name IS NOT NULL
  AND req_user_name != ''
ORDER BY req_user_name;

-- ----------------------------------------------------------
-- 9. 表结构查看（确认字段名）
-- ----------------------------------------------------------
DESCRIBE tb_agent_invoke_logs;
DESCRIBE tb_agent_stu_learning_portrait_score;
DESCRIBE tb_agent_stu_homework_correction_info;
DESCRIBE tb_agent_lesson_plan;
