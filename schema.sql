-- 多设备同步：只存加密后的数据，服务器看不到内容
CREATE TABLE IF NOT EXISTS vault (
  id TEXT PRIMARY KEY,        -- SHA-256(同步码)
  v INTEGER NOT NULL,         -- 版本号，每次写入 +1
  iv TEXT NOT NULL,
  data TEXT NOT NULL,         -- AES-GCM 密文（base64，压缩后加密）
  updated INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS blob (
  vid TEXT NOT NULL,
  bid TEXT NOT NULL,          -- 图片 id
  iv TEXT NOT NULL,
  data TEXT NOT NULL,
  updated INTEGER NOT NULL,
  PRIMARY KEY (vid, bid)
);
-- 免费额度计数（V1.0）：k = 类型:月份:设备匿名ID 或 类型:月份:ip哈希；不存任何健康内容
CREATE TABLE IF NOT EXISTS quota (
  k TEXT PRIMARY KEY,
  n INTEGER NOT NULL,
  updated INTEGER NOT NULL
);
-- 会员意向登记（V1.0 不收费，只记数和可选联系方式）
CREATE TABLE IF NOT EXISTS interest (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  did TEXT NOT NULL,
  contact TEXT,
  at INTEGER NOT NULL
);
-- 访问统计（按天汇总计数）：k = 日期|类型|国家|语言|来源网站|渠道；不存 IP、设备 ID 或健康内容
CREATE TABLE IF NOT EXISTS stats (
  k TEXT PRIMARY KEY,
  n INTEGER NOT NULL,
  updated INTEGER NOT NULL
);
