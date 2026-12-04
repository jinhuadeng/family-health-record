# 家人健康簿 · Family Health Record

**A free, privacy-first personal health record (PHR) for family caregivers.** Log blood pressure, blood glucose, meals, medications and symptoms by voice; snap photos of lab reports and medical records; get an auto-built illness timeline and a one-page summary to bring to the doctor. Data stays in your browser; optional multi-device sync is end-to-end encrypted. Includes `tools/medical-brief`, a script that turns a JSON file into a doctor-visit brief, illness timeline (PDF/Excel) and CGM (continuous glucose monitoring) summary. Chinese UI. Not a medical device.

给照顾老人或病人的家属用的健康记录网页：说一句话就能记下每天的血压、血糖、饮食、用药和不舒服；拍照整理化验单和病历；自动排成病程时间线；看医生前一键生成就医摘要。

线上版：<https://health.xiaowen.ai/>，免费、免登录。

> 只做记录和整理，不是医疗器械，不做诊断。胸痛、说话不清、一侧手脚无力、意识不清等紧急情况，请直接拨打 120。

## 宣传片（2 分钟）

[![家人健康簿宣传片](docs/promo-cover.jpg)](https://github.com/jinhuadeng/family-health-record/releases/download/v1.0/family-health-record-promo-zh.mp4)

点图片播放 / 下载（1080p，22 MB）。片中资料均为虚构示例。

## 截图

<table>
<tr>
<td align="center"><img src="public/screenshots/home.jpg" width="180" alt="今天"><br>今天：按住说一句就能记，达标一眼看到</td>
<td align="center"><img src="public/screenshots/timeline.jpg" width="180" alt="时间线"><br>时间线：每条标出是谁记的</td>
<td align="center"><img src="public/screenshots/trend.jpg" width="180" alt="趋势"><br>趋势：血压血糖对照目标</td>
</tr>
<tr>
<td align="center"><img src="public/screenshots/ask.jpg" width="180" alt="问 AI"><br>问 AI：结论 + 依据 + 该问医生什么</td>
<td align="center"><img src="public/screenshots/summary.jpg" width="180" alt="就医沟通单"><br>就医沟通单：一页纸给医生看</td>
<td></td>
</tr>
</table>

截图中的「妈妈（示例）」是虚构病人，资料都是编的。

## V1.0 有什么

- **今天**：按住说话 / 打字 / 拍照三种记法；一段话自动拆成多条（血压、血糖、吃饭、吃药、不舒服、医生说的话），拿不准的标「待核对」，不进统计。
- **时间线**：按天排列，可按指标 / 资料 / 医生 / 症状 / AI / 待核对筛选；每条显示记录人，删错了能撤销。
- **趋势与目标**：血压、血糖（含动态血糖截图识别）对照目标值；目标默认值只是起点，页面提示先问医生再改。
- **问 AI**：带上近 14 天记录回答，固定给出结论、依据、还需要知道什么、建议问医生、出现哪些情况立即就医。
- **就医沟通单**：选「上次就诊以来 / 近 7·14·30 天」，自动汇总达标情况、用药、不舒服、医生说过的话、这次最想问的问题（可排序），可打印或分享。
- **紧急情况拦截**：记录或提问里出现胸痛、说话不清、一侧无力等词，先弹出「拨打 120」提示。
- **家人同步**：兄弟姐妹的手机都能看、都能记，每条带记录人。
- **中英双语**：按访问者所在地自动选语言（中国大陆/港澳台或中文浏览器 → 中文，其他 → English），`?lang=zh` / `?lang=en` 可手动切换，「我的」页也能切。英文界面急救电话按国家显示（美国 911、英国 999、澳洲 000，其他 112）；数据格式不变，中英文设备可以互相同步。

## 特点

- **资料默认只存在用户自己的浏览器里**，服务器不落库。旧版资料升级时先在本机备份一份，只增不删。
- **多设备同步可选**：同步码在本机派生密钥，AES-GCM 加密后再上传，服务器只存密文（见 `schema.sql`）。
- **免费额度**：每台设备每月问 AI 5 次、截图识别 20 张；记录、时间线、趋势、就医单、同步不限。额度按设备匿名 ID + IP 哈希计数，不存任何健康内容。
- **多模型交叉看**（会员功能，默认关闭）：设 `MULTI_MODEL=on` 后开启。
- **访问统计**：只记按天汇总的计数（访问、当天设备、新设备、记录、提问、就医单；国家、语言、来源网站、`utm_source`），不记 IP、设备 ID 或任何健康内容。`sh tools/stats.sh` 查看。

## 目录

```
public/index.html    单页前端
public/i18n-en.js    英文界面（只有英文访问者加载）
src/worker.js        Cloudflare Worker：静态页 + 模型代理 + 加密同步 + 限流
schema.sql           D1 表结构（只存密文）
tools/medical-brief  病历整理工具：JSON → 就诊沟通单 / 病程时间线 / 动态血糖汇总 PDF
```

## 自己部署

需要 Cloudflare 账号和 Node.js。

```bash
npm i -g wrangler
wrangler d1 create family-health-sync          # 把返回的 database_id 填进 wrangler.toml
wrangler d1 execute family-health-sync --remote --file=schema.sql
cp .dev.vars.example .dev.vars                 # 本地开发用，填你自己的 key
wrangler secret put HK_KEY                      # 线上密钥
wrangler secret put DS_KEY
wrangler deploy
```

部署前请改掉 `wrangler.toml` 里的 `routes`（自定义域名）和 `database_id`。模型和接口地址在 `src/worker.js` 顶部的 `SLOTS` 里，可以换成你自己的服务商。

**调用模型会产生费用**，部署后请自己设置限额。Worker 里已经按 IP 做了每分钟 40 次的限流，另有每月免费额度（`src/worker.js` 里的 `LIMITS`）。

从旧版升级的部署：再跑一次 `schema.sql` 即可（只新增 `quota`、`interest` 两张表，不动已有数据）。

## 请作者喝杯咖啡

这个工具免费、开源。如果它帮到了你和家人，可以用微信扫码赞赏，支持服务器和 AI 费用。

If this helped your family, you can buy the author a coffee via WeChat:

<img src="docs/wechat-reward.png" width="200" alt="微信赞赏码 WeChat reward code">

## 许可证

MIT
