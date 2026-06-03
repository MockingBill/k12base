#!/usr/bin/env python3
"""
数据库数据提取脚本
从 cedb_stg 数据库提取大屏所需的真实数据

使用方法:
1. 修改 DB_CONFIG 配置（用户名、密码）
2. 运行: python extract_db.py
3. 输出: output/dashboard_data.json
"""

import json
import os
from datetime import datetime, timedelta
from collections import Counter

try:
    import pymysql
except ImportError:
    print("请先安装 pymysql: pip install pymysql")
    raise

# ============================================================
# 数据库配置（请修改为你的数据库连接信息）
# ============================================================
DB_CONFIG = {
    'host': '192.168.0.30',
    'port': 3306,
    'user': 'root',      # 修改为你的用户名
    'password': '',      # 修改为你的密码
    'database': 'cedb_stg',
    'charset': 'utf8mb4',
    'cursorclass': pymysql.cursors.DictCursor,
}

# 试点学校信息
PILOT_SCHOOL = {
    'school_id': 'baiyun_4th',  # 需确认数据库中白云四小的实际ID
    'school_name': '白云区第四小学',
    'teacher_name': '夏瑞君',
    'teacher_id': 'xia_ruijun',  # 需确认实际user_id
    'class_id': '5_1',
    'class_name': '五年级1班',
}

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), 'output')


def connect_db():
    """连接数据库"""
    return pymysql.connect(**DB_CONFIG)


def extract_active_teachers(cursor):
    """提取活跃教师数"""
    # 方案1: 如果有school_id字段
    # sql = """
    #     SELECT COUNT(DISTINCT req_user_id) AS active_teachers
    #     FROM tb_agent_invoke_logs
    #     WHERE school_id = %s AND req_user_id IS NOT NULL AND req_user_id != ''
    # """
    # cursor.execute(sql, (PILOT_SCHOOL['school_id'],))

    # 方案2: 如果没有school_id，按教师名统计（需先确认夏瑞君等教师的req_user_id）
    sql = """
        SELECT COUNT(DISTINCT req_user_id) AS active_teachers,
               COUNT(DISTINCT req_user_name) AS active_names
        FROM tb_agent_invoke_logs
        WHERE req_user_id IS NOT NULL AND req_user_id != ''
          AND req_user_name IS NOT NULL AND req_user_name != ''
    """
    cursor.execute(sql)
    result = cursor.fetchone()
    return {
        'activeTeachers': result['active_teachers'] if result else 0,
        'activeNames': result['active_names'] if result else 0,
    }


def extract_feature_ranking(cursor):
    """提取功能使用排行"""
    # 按请求路径分组统计
    sql = """
        SELECT
            req_path,
            COUNT(*) AS usage_count
        FROM tb_agent_invoke_logs
        WHERE req_path IS NOT NULL
          AND invoke_time >= DATE_SUB(NOW(), INTERVAL 30 DAY)
        GROUP BY req_path
        ORDER BY usage_count DESC
        LIMIT 10
    """
    cursor.execute(sql)
    results = cursor.fetchall()

    # 路径 -> 功能名映射
    path_to_feature = {
        '/api/agent/generate': '智能出题',
        '/edu_courseware/generate': 'AI备课',
        '/edu_courseware/generate/stream': 'AI备课',
        '/api/chat': 'AI问答',
        '/edu_grader/api/grading/homework/grade': '作业批改',
        '/edu-cp/api/v3/portrait/query': '学情分析',
    }

    feature_counts = Counter()
    for row in results:
        path = row['req_path']
        feature = path_to_feature.get(path, path)
        feature_counts[feature] += row['usage_count']

    # 标准化输出
    all_features = ['AI备课', '智能批改', '学情分析', '智能出题', 'AI问答', '作业批改']
    max_count = max(feature_counts.values()) if feature_counts else 1

    ranking = []
    for feature in all_features:
        count = feature_counts.get(feature, 0)
        ranking.append({
            'name': feature,
            'usage': round(count / max_count * 100, 1) if max_count > 0 else 0,
            'count': count,
        })

    return sorted(ranking, key=lambda x: -x['count'])


def extract_daily_calls(cursor):
    """提取日均AI调用次数（近30天）"""
    sql = """
        SELECT
            DATE(invoke_time) AS date,
            COUNT(*) AS calls
        FROM tb_agent_invoke_logs
        WHERE invoke_time >= DATE_SUB(NOW(), INTERVAL 30 DAY)
        GROUP BY DATE(invoke_time)
        ORDER BY date
    """
    cursor.execute(sql)
    results = cursor.fetchall()

    return [
        {'date': row['date'].strftime('%m-%d') if row['date'] else '', 'calls': row['calls']}
        for row in results
    ]


def extract_teacher_stats(cursor, teacher_name=None):
    """提取教师个人使用统计"""
    teacher_name = teacher_name or PILOT_SCHOOL['teacher_name']

    # 本周使用时长（从end_time - invoke_time计算，单位分钟）
    sql = """
        SELECT
            COUNT(*) AS total_calls,
            SUM(TIMESTAMPDIFF(MINUTE, invoke_time, end_time)) AS total_minutes
        FROM tb_agent_invoke_logs
        WHERE req_user_name = %s
          AND invoke_time >= DATE_SUB(NOW(), INTERVAL 7 DAY)
          AND state = 2
    """
    cursor.execute(sql, (teacher_name,))
    result = cursor.fetchone()

    # 各功能使用次数
    sql2 = """
        SELECT
            req_path,
            COUNT(*) AS count
        FROM tb_agent_invoke_logs
        WHERE req_user_name = %s
          AND invoke_time >= DATE_SUB(NOW(), INTERVAL 7 DAY)
        GROUP BY req_path
        ORDER BY count DESC
    """
    cursor.execute(sql2, (teacher_name,))
    feature_counts = cursor.fetchall()

    return {
        'weeklyReliefHours': round((result['total_minutes'] or 0) / 60, 1),
        'weeklyUsageMinutes': result['total_minutes'] or 0,
        'totalCalls': result['total_calls'] or 0,
        'featureCounts': feature_counts,
    }


def extract_lesson_plans(cursor, teacher_name=None):
    """提取教案生成数量"""
    teacher_name = teacher_name or PILOT_SCHOOL['teacher_name']

    sql = """
        SELECT COUNT(*) AS count
        FROM tb_agent_lesson_plan
        WHERE create_by_name = %s
          AND create_time >= DATE_SUB(NOW(), INTERVAL 7 DAY)
    """
    cursor.execute(sql, (teacher_name,))
    result = cursor.fetchone()

    return result['count'] if result else 0


def extract_homework_stats(cursor, class_id=None):
    """提取作业批改数据"""
    # 五1班作业批改记录
    sql = """
        SELECT COUNT(*) AS graded_count
        FROM tb_agent_stu_homework_correction_info
        WHERE class_id = %s
          AND correction_status = 1
          AND create_time >= DATE_SUB(NOW(), INTERVAL 7 DAY)
    """
    cursor.execute(sql, (class_id or PILOT_SCHOOL['class_id'],))
    result = cursor.fetchone()

    return result['graded_count'] if result else 0


def extract_class_learning(cursor, class_id=None):
    """提取班级学情数据"""
    class_id = class_id or PILOT_SCHOOL['class_id']

    # 学生成绩数据
    sql = """
        SELECT
            student_name,
            total_score,
            score_level,
            subject_name,
            knowledge_point
        FROM tb_agent_stu_learning_portrait_score
        WHERE class_id = %s
        ORDER BY total_score DESC
    """
    cursor.execute(sql, (class_id,))
    results = cursor.fetchall()

    if not results:
        return None

    # 计算学生分层
    scores = [r['total_score'] for r in results if r['total_score'] is not None]
    total = len(scores)
    if total == 0:
        return None

    # 简单分层（基于分数）
    excellent = len([s for s in scores if s >= 90])
    good = len([s for s in scores if 80 <= s < 90])
    medium = len([s for s in scores if 60 <= s < 80])
    low = len([s for s in scores if s < 60])

    # 薄弱知识点（按知识点平均分排序）
    kp_scores = {}
    for r in results:
        kp = r.get('knowledge_point') or '未知'
        score = r.get('total_score')
        if score is not None:
            if kp not in kp_scores:
                kp_scores[kp] = []
            kp_scores[kp].append(score)

    weak_points = sorted(
        [
            {
                'knowledgePoint': kp,
                'masteryRate': round(sum(scores) / len(scores), 1),
            }
            for kp, scores in kp_scores.items()
        ],
        key=lambda x: x['masteryRate']
    )[:5]

    return {
        'studentCount': total,
        'studentLayers': [
            {'layer': '优秀', 'count': excellent, 'percentage': round(excellent / total * 100, 1)},
            {'layer': '良好', 'count': good, 'percentage': round(good / total * 100, 1)},
            {'layer': '中等', 'count': medium, 'percentage': round(medium / total * 100, 1)},
            {'layer': '待提升', 'count': low, 'percentage': round(low / total * 100, 1)},
        ],
        'weakPointsTop5': weak_points,
    }


def main():
    """主函数"""
    print("=" * 60)
    print("智课AI大屏 - 数据库数据提取")
    print("=" * 60)
    print(f"数据库: {DB_CONFIG['host']}:{DB_CONFIG['port']}/{DB_CONFIG['database']}")
    print(f"试点学校: {PILOT_SCHOOL['school_name']}")
    print()

    # 检查配置
    if not DB_CONFIG['password']:
        print("⚠️  警告: 请在脚本中设置数据库密码 (DB_CONFIG['password'])")
        print()

    try:
        conn = connect_db()
        cursor = conn.cursor()
        print("✅ 数据库连接成功")
        print()
    except Exception as e:
        print(f"❌ 数据库连接失败: {e}")
        return

    data = {}

    # 1. 活跃教师数
    print("📊 提取活跃教师数...")
    data['teacherStats'] = extract_active_teachers(cursor)
    print(f"   活跃教师: {data['teacherStats']['activeTeachers']} 人")

    # 2. 功能使用排行
    print("📊 提取功能使用排行...")
    data['featureRanking'] = extract_feature_ranking(cursor)
    for item in data['featureRanking'][:3]:
        print(f"   {item['name']}: {item['count']} 次 ({item['usage']}%)")

    # 3. 日均AI调用
    print("📊 提取日均AI调用...")
    data['dailyCalls'] = extract_daily_calls(cursor)
    print(f"   近30天有 {len(data['dailyCalls'])} 天有调用记录")

    # 4. 教师个人统计
    print(f"📊 提取教师 {PILOT_SCHOOL['teacher_name']} 使用统计...")
    data['personalStats'] = extract_teacher_stats(cursor)
    print(f"   本周使用: {data['personalStats']['weeklyReliefHours']} 小时")

    # 5. 教案生成
    print("📊 提取教案生成数量...")
    data['lessonPlans'] = extract_lesson_plans(cursor)
    print(f"   本周生成: {data['lessonPlans']} 份")

    # 6. 作业批改
    print("📊 提取作业批改数据...")
    data['homeworkGraded'] = extract_homework_stats(cursor)
    print(f"   本周批改: {data['homeworkGraded']} 份")

    # 7. 班级学情
    print("📊 提取班级学情数据...")
    data['classLearning'] = extract_class_learning(cursor)
    if data['classLearning']:
        print(f"   学生人数: {data['classLearning']['studentCount']}")
        for layer in data['classLearning']['studentLayers']:
            print(f"   {layer['layer']}: {layer['count']}人 ({layer['percentage']}%)")
    else:
        print("   ⚠️  暂无学情数据")

    # 保存结果
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    output_file = os.path.join(OUTPUT_DIR, 'dashboard_data.json')
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    print()
    print("=" * 60)
    print(f"✅ 数据提取完成！")
    print(f"📁 输出文件: {output_file}")
    print("=" * 60)

    cursor.close()
    conn.close()


if __name__ == '__main__':
    main()
