#!/bin/sh
# 看访问统计（近 14 天，按天/类型/国家/语言/来源汇总）。用法：sh tools/stats.sh [天数]
D=${1:-14}
SINCE=$(date -d "-$D days" +%Y-%m-%d 2>/dev/null || date -v-"$D"d +%Y-%m-%d)
npx wrangler@3 d1 execute family-health-sync --remote --command "
SELECT substr(k,1,10) AS day,
  SUM(CASE WHEN k LIKE '%|pv|%' THEN n END) AS pv, SUM(CASE WHEN k LIKE '%|dau|%' THEN n END) AS devices,
  SUM(CASE WHEN k LIKE '%|new|%' THEN n END) AS new_devices, SUM(CASE WHEN k LIKE '%|rec|%' THEN n END) AS records,
  SUM(CASE WHEN k LIKE '%|ask|%' THEN n END) AS asks, SUM(CASE WHEN k LIKE '%|visit|%' THEN n END) AS visit_sheets
FROM stats WHERE substr(k,1,10) >= '$SINCE' GROUP BY day ORDER BY day DESC;
SELECT substr(k, instr(k,'|pv|')+4) AS 'country|lang|ref|src', SUM(n) AS pv FROM stats
WHERE k LIKE '%|pv|%' AND substr(k,1,10) >= '$SINCE' GROUP BY 1 ORDER BY pv DESC LIMIT 30;"
