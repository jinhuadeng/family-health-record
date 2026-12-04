// 家人健康簿 · English UI layer. Loaded only when the server picks English (by IP / ?lang=en).
// It translates what is shown on screen; stored data (field keys, enum values) stays unchanged,
// so Chinese and English devices can sync with each other.
(function () {
  const E = window.HB_EMER || '112';
  const D = {
    // install
    '下载到手机桌面': 'Add to phone home screen', '下载到电脑桌面': 'Install on this computer', '下载到桌面': 'Add to home screen', '下载': 'Install',
    '像 App 一样，点图标就打开；免费、不用应用商店': 'Opens like an app from an icon. Free, no app store needed.',
    '已经在桌面上了': 'Already on your home screen', '已下载到桌面，以后点图标就能打开': 'Installed. Open it from the icon next time.',
    '先用浏览器打开': 'Open in your browser first', '里不能直接下载到桌面。': " can't add to home screen directly.", '微信': 'WeChat', '这个 App': 'This app',
    '点右上角 ': 'Tap ', ' 选 ': 'Choose ', '「在浏览器打开」': '"Open in browser"', '（会用 Safari 打开）': ' (opens in Safari)',
    '在浏览器里再点一次 ': 'In the browser, tap ', '「下载」': '"Install"', '复制网址，自己粘到浏览器': 'Copy link to paste into a browser', '知道了': 'Got it',
    '添加到主屏幕': 'Add to Home Screen', '苹果手机要手动加一下，只需 3 步：': 'On iPhone, add it manually in 3 steps:',
    '先用 ': 'First open this link in ', ' 打开这个网址': '', '点屏幕下方的分享按钮 ': 'Tap the Share button ', '（方框带向上箭头）': ' (square with an up arrow)',
    '往下滑，选 ': 'Scroll down and choose ', '「添加到主屏幕」': '"Add to Home Screen"', '点右上角 ': 'Tap ', '「添加」': '"Add"', '，桌面就有「健康簿」图标了': ' and the icon appears on your home screen',
    '这个浏览器要从菜单里加：': 'In this browser, use the menu:', '点浏览器的菜单（右上角 ': 'Open the browser menu (', ' 或下方 ': ' or ', '）': ')',
    '选 ': 'Choose ', '「添加到桌面」': '"Add to Home screen"', ' 或 ': ' or ', '「安装应用」': '"Install app"', '（有的叫「添加到主屏幕」）': '',
    '如果没有这个选项，换 ': "If it's not there, open it in ", ' 浏览器打开再试': ' and try again', '用 ': 'Open in ', '点地址栏右边的 ': 'Click the ', '安装图标 ⊕': 'install icon ⊕',
    '，或菜单 → ': ' in the address bar, or menu → ', '「安装家人健康簿」': '"Install Family Health Record"',
    '资料存在本机。已经在这里记过的，装好后到「我的 → 家人同步」用同步码带过去，或先在「备份」里导出。': 'Your data stays on this device. If you already logged entries here, move them over after installing with a sync code (Me → Family sync), or export a backup first.',
    // nav / brand
    '家人健康簿': 'Family Health Record', '今天': 'Today', '时间线': 'Timeline', '就医单': 'Visit sheet', '我的': 'Me', '家人': 'Family',
    '返回': 'Back', '宇华科技': 'Yuhua Tech',
    // storage
    '保存失败：': 'Save failed: ', '。请先在「我的 → 备份」里导出。': '. Please export a backup first under "Me → Backup".',
    '这台设备快存满了，先在「我的 → 备份」里导出。': 'This device is almost full. Export a backup under "Me → Backup" first.',
    '家属填写': 'Entered by family', '医生告知': 'Told by doctor', '病历记载': 'From medical records',
    // emergency
    '胸痛/胸闷': 'Chest pain / tightness', '大汗/冷汗': 'Heavy / cold sweat', '呼吸困难/发绀': 'Trouble breathing / blue lips',
    '意识改变/晕厥': 'Confusion / fainting', '抽搐': 'Seizure', '疑似卒中表现': 'Possible stroke signs', '出血': 'Bleeding',
    '突发剧烈头痛': 'Sudden severe headache', '严重过敏': 'Severe allergic reaction', '中毒/自伤风险': 'Poisoning / self-harm risk',
    '严重外伤/意外': 'Serious injury / accident', '心跳异常': 'Abnormal heartbeat', '超高热': 'Very high fever',
    '可能需要立即处理': 'This may need help right now', '你点了拨打 120': `You tapped Call ${E}`,
    '现在拨打 120': `Call ${E} now`, '，说清：地址、谁、出了什么事、几点开始、现在清醒吗': ' and say: the address, who it is, what happened, when it started, and whether they are awake',
    '别让病人独自走动；不要自行喂药、喂水或进食（除非医生、调度员指导）': 'Don\'t let them walk alone; don\'t give medicine, water or food unless a doctor or dispatcher tells you to',
    '记下开始时间；带上医保卡和正在吃的药': 'Note the start time; bring their insurance card and current medicines',
    '拨打 120': `Call ${E}`, '📞 拨打 120': `📞 Call ${E}`, '交接摘要': 'Handover summary',
    '规则来源：常见急症警示词，尚未经临床审核；不能排除未列出的危险情况，拿不准直接拨 120。': `Based on common emergency warning words, not clinically reviewed; it can't rule out dangers not listed. If unsure, call ${E}.`,
    '你写的原话已保存在本机。': 'What you wrote is saved on this device.', '关闭，继续刚才的操作': 'Close and continue', '关闭': 'Close',
    '【交接摘要】': '[Handover summary] ', '患者：': 'Patient: ', '现在情况：': 'Now: ', '（未填写）': '(not filled in)', '既往史：': 'History: ',
    '未填写': 'not filled in', '正在用药：': 'Current medicines: ', '过敏史：': 'Allergies: ', '近期医生意见：': 'Recent doctor advice: ',
    '（家属整理，供医务人员参考）': '(Compiled by family, for medical staff)', '复制': 'Copy',
    // fields
    '血压心率': 'Blood pressure', '血糖': 'Blood sugar', '用药': 'Medicine', '早饭': 'Breakfast', '午饭': 'Lunch', '晚饭': 'Dinner',
    '大便': 'Bowel', '小便': 'Urine', '睡眠': 'Sleep', '活动': 'Activity', '不舒服': 'Discomfort', '其他': 'Other',
    '数值': 'Number', '有/无': 'Yes/No', '0–10 分': '0–10 score', '文字': 'Text', '心率': 'Heart rate', '已吃': 'Taken', '夜醒': 'woke',
    '高压': 'Systolic', '低压': 'Diastolic', '备注，如躺着测 / 站起来测': 'Note, e.g. lying down / standing',
    '空腹': 'Fasting', '餐前': 'Before meal', '餐后2小时': '2h after meal', '睡前': 'Bedtime', '随机': 'Random',
    '一种药记一条。': 'One entry per medicine.', '药名': 'Medicine name', '剂量，如 1 片': 'Dose, e.g. 1 tablet', '漏吃': 'Missed', '没吃': 'Not taken',
    '备注，如饭后吃、医生让停': 'Note, e.g. after meals, doctor said stop', '正常': 'Normal', '偏少': 'Less', '偏多': 'More',
    '吃了什么（可选）': 'What they ate (optional)', '次数（没有填 0）': 'Times (0 if none)', '异常': 'Abnormal', '如稀、黑、带血': 'e.g. loose, black, bloody',
    '如次数多、尿痛': 'e.g. frequent, painful', '好': 'Good', '一般': 'OK', '差': 'Poor', '夜醒次数': 'Times woke up', '几点睡、几点醒': 'Bedtime, wake time',
    '如扶着走了 10 分钟': 'e.g. walked 10 min with support', '归不进上面各项的，都可以写在这里': 'Anything that doesn\'t fit above goes here',
    '哪里不舒服，如头晕': 'What\'s wrong, e.g. dizziness', '程度 0–10：': 'Severity 0–10: ', '如坐起来加重': 'e.g. worse when sitting up',
    '备注': 'Note', '有': 'Yes', '无': 'No', '备注，如次数、程度': 'Note, e.g. how often, how bad', '写下情况': 'Describe it',
    '修改': 'Edit', '记一条': 'Add entry', '如 08:30 或 午饭后': 'e.g. 08:30 or after lunch', '保存': 'Save', '取消': 'Cancel',
    '记录人：': 'Recorded by: ', '未知': 'Unknown', '还没填内容': 'Nothing filled in yet', '手填': 'Manual', '已改': 'Updated', '已记 1 条': 'Saved 1 entry',
    '头晕': 'Dizziness', '观察迁移': 'Migrated', '建议，需医生确认': 'suggestion, needs doctor confirmation',
    '年龄': 'Age', '既往史': 'History', '过敏史': 'Allergies', '识别不清': 'Unclear',
    // network
    '服务暂时繁忙，请稍后重试': 'Service is busy, please try again later', '请求太频繁，请稍后再试': 'Too many requests, please try again shortly',
    '已取消': 'Cancelled', '网络不通，请稍后重试': 'No connection, please try again later', 'AI 服务暂时繁忙，请稍后重试': 'AI service is busy, please try again later',
    '本月免费次数已用完': 'This month\'s free uses are used up', '请刷新页面后再试': 'Please refresh the page and try again',
    '未同步': 'Not synced', '同步中…': 'Syncing…', '同步失败': 'Sync failed', '已同步': 'Synced', '暂停': 'Paused', '我 ·': 'Me ·',
    '没有网络：可以继续记，联网后再整理': 'Offline: keep logging, it will be organized when you\'re back online',
    // onboarding
    '给照顾父母的你：每天记一笔，看医生前一页纸讲清楚。': 'For people caring for a parent: log a line a day, and show the doctor one clear page.',
    '资料只存在这台设备里；多台设备同步时只传加密后的内容。不做诊断，紧急情况请直接拨 120。': `Your data stays on this device; syncing only sends encrypted data. Not a diagnosis tool — in an emergency, call ${E}.`,
    '这一版界面换新了，你以前的资料都还在。先给这台设备起个称呼。': 'The app has a new look and all your data is still here. First, give this device a name.',
    '你在照顾谁？': 'Who are you caring for?', '如：爸爸、妈妈': 'e.g. Dad, Mom', '你自己怎么称呼？（必填）': 'Your name (required)',
    '如：小文（家人会看到这条是谁记的）': 'e.g. Amy (family will see who logged each entry)', '填个称呼，家人能看到是谁记的。': 'Add a name so family can see who logged what.',
    '填个称呼，家人能看到是谁记的': 'Add a name so family can see who logged what', '开始': 'Start', '我已有同步码（家人已经在用）': 'I have a sync code (family already uses it)',
    // today
    '按住，说一句': 'Hold and speak', '血压、血糖、吃饭、吃药、哪里不舒服、医生说了什么': 'Blood pressure, blood sugar, meals, medicines, symptoms, what the doctor said',
    '⌨ 打字': '⌨ Type', '打字': 'Type', '📷 拍照 / 截图': '📷 Photo / screenshot', '拍照 / 截图': 'Photo / screenshot',
    '血压': 'Blood pressure', '达标': 'On target', '高于目标': 'Above target', '今天未记（≠ 没发生）': 'Not logged today (≠ didn\'t happen)',
    '血糖 · 近 7 天达标': 'Blood sugar · on target, last 7 days', '偏高': 'High', '还没有血糖记录': 'No blood sugar records yet', '目标': 'Target',
    '都吃了': 'All taken', '有漏吃': 'Some missed', '今天未记': 'Not logged today', '今天记了': 'Logged today', '今天还没记': 'Nothing logged today',
    '按住上面的按钮说一句，就有第一条了': 'Hold the button above and say one sentence to make your first entry', '待核对': 'To check',
    '条待核对（识别不清或日期不确定），不进统计和就医单 ·': 'to check (unclear or date uncertain); not counted in stats or the visit sheet ·',
    '去核对 ›': 'Check ›', '过敏史没填 → 去填（未填 ≠ 没有）': 'Allergies not filled in → add them (blank ≠ none)', '关注「': 'Watching "',
    '」：今天还没记 ·': '": not logged today ·', '记一下 ›': 'Log it ›', '· 准备就医单 ›': '· Prepare visit sheet ›', '已过期': 'Overdue',
    '问 AI': 'Ask AI', '本月剩余': 'Left this month', '想问什么？如：晚饭后血糖高怎么办': 'What do you want to ask? e.g. Blood sugar is high after dinner — what should we do?',
    '本工具只做记录和整理，不做诊断；AI 内容都需要医生确认。': 'This tool only records and organizes; it doesn\'t diagnose. Any AI content needs a doctor\'s confirmation.',
    '已完成': 'Done',
    // timeline
    '全部': 'All', '指标': 'Readings', '资料': 'Documents', '医生': 'Doctor', '症状': 'Symptoms', '（待整理）': '(to organize)',
    '动态血糖': 'CGM', '血糖截图': 'Glucose screenshot', '平均': 'avg', '（异常': '(abnormal ', '项）': ')', '已核对': 'Checked', '问：': 'Q: ',
    '（等联网后发送）': '(will send when online)', '血糖 · 近 7 天': 'Blood sugar · last 7 days', '指尖血糖达标': 'Fingerstick on target',
    '动态血糖平均': 'CGM average', '，达标': ', on target', '昨天': 'Yesterday', '还没有记录。记的每一条都会按时间排在这里': 'No entries yet. Everything you log appears here in time order',
    '没有待核对的，都核对过了': 'Nothing left to check', '这个分类还没有记录': 'Nothing in this category yet', '记一笔': 'Log something',
    '血糖曲线': 'Blood sugar curve', '这条记录已不存在': 'This entry no longer exists', '原话：': 'Original words: ', '未知（旧记录）': 'Unknown (older entry)',
    '· 状态：': '· Status: ', '已确认': 'Confirmed', '· 来源：': '· Source: ', '现在整理这段原话': 'Organize these words now', '核对无误': 'Looks right',
    '删除': 'Delete', '已删除': 'Deleted', '医生意见': 'Doctor\'s advice', '就医': 'Visit', '检查': 'Test', '报告': 'Report', '语音': 'Voice', '提醒': 'Reminder', '记录': 'Log',
    // trend
    '血糖 · 近 14 天': 'Blood sugar · last 14 days', '平均（指尖': 'Average (fingerstick', '目标 <': 'Target <', '在': 'In', '的比例': '',
    '目标 >': 'Target >', '餐后': 'After meals', '记满 3 次就能看到趋势': 'Log 3 readings to see a trend', '记满 3 天就能看到趋势': 'Log 3 days to see a trend',
    '说一句「空腹血糖 7.2」，或拍动态血糖截图': 'Say "fasting blood sugar 7.2", or snap a CGM screenshot', '动态血糖每日汇总': 'CGM daily summary',
    '日期': 'Date', '最低': 'Min', '最高': 'Max', '血压 · 近 14 天': 'Blood pressure · last 14 days', '平均（': 'Average (', '达标次数': 'On target',
    '还没有血压记录': 'No blood pressure records yet', '我们的目标': 'Our targets', '默认值': 'Default', '请先问医生，再按医生说的改。': 'Ask the doctor first, then change these to what they say.',
    '血压高压 <': 'Systolic <', '血压低压 <': 'Diastolic <', '血糖范围下限': 'Blood sugar range low', '血糖范围上限': 'Blood sugar range high',
    '平均血糖 <': 'Average blood sugar <', '范围内时间 > %': 'Time in range > %', '餐后血糖 <': 'After-meal blood sugar <', '保存目标': 'Save targets', '目标已保存': 'Targets saved',
    // ask
    '本月免费次数已用完。问题可以先存下来，下月或开通会员后再问。': 'This month\'s free questions are used up. Save the question and ask next month or with membership.',
    '了解会员': 'About membership', '需要联网才能问 AI；问题会先保存，联网后自动发送。': 'Asking AI needs a connection; the question is saved and sent when you\'re online.',
    '如：晚饭后血糖总在 11–13，怎么办？': 'e.g. Blood sugar is always 11–13 after dinner — what should we do?',
    '会带上：基本信息、目标、近 14 天的记录和资料。': 'Includes: basic info, targets, and the last 14 days of entries and documents.',
    '问 GPT': 'Ask GPT', '请更多模型交叉看': 'Have more models cross-check', '会员': 'Member', '、Gemini、DeepSeek 分别看，再合成，保留分歧': ', Gemini and DeepSeek each answer, then combine, keeping disagreements',
    '问过的': 'Asked before', '等联网后发送': 'Will send when online', '先写下问题': 'Write a question first',
    '这不是急症，只是想问问？': 'Not an emergency, just a question?', '比如问的是以前发生过的事。': 'For example, it\'s about something that already happened.',
    '继续问 AI': 'Ask AI anyway', '不问了': 'Don\'t ask', '问题已保存，联网后自动发送': 'Question saved; it will be sent when you\'re online',
    '正在看资料…': 'Reading the records…', '还在整理，可以先去做别的，好了会出现在「时间线 → AI」': 'Still working. You can do something else; the answer will appear under "Timeline → AI"',
    '。问题已保存。': '. The question is saved.', '查看 / 重试': 'View / retry', '之前保存的问题已有回答': 'A saved question has been answered',
    '结论': 'Answer', '依据': 'Based on', '还需要知道': 'Also need to know', '建议问医生': 'Ask the doctor', '已加入': 'Added', '加入就医单': 'Add to visit sheet',
    '出现这些立即就医': 'Get care right away if', '之后每天留意「': 'Watch "', '已加关注': 'Watching', '加为关注项': 'Watch daily',
    '回答 · AI 推断，请医生确认': 'answer · AI inference, confirm with a doctor', '找不到这个问题': 'Question not found', '等联网后自动发送。': 'Will send when online.',
    '本月免费次数已用完。': 'This month\'s free uses are used up.', '没有回答成功': 'No answer', '重试': 'Retry',
    '这是旧版的多模型分析结果（只读）。': 'This is a multi-model analysis from the old version (read-only).', '下一步': 'Next steps', '待医生确认': 'For the doctor to confirm',
    '给医生的摘要': 'Summary for the doctor', '个模型参与 · AI 推断，请医生确认': 'models · AI inference, confirm with a doctor', '这次分析没有完成': 'This analysis did not finish',
    '删除这个问题': 'Delete this question', '已加关注项：': 'Now watching: ', '已加入就医单要问的问题': 'Added to questions for the doctor',
    // visit sheet
    '天：平均': 'days: avg', '· 范围内': '· in range', '指尖血糖': 'Fingerstick', '次：平均': 'readings: avg', '· 在': '· in', '的': '', '· 餐后': '· after meals',
    '上次就诊以来': 'Since last visit', '近 7 天': 'Last 7 days', '近 14 天': 'Last 14 days', '近 30 天': 'Last 30 days', '就医沟通单': 'Doctor visit sheet',
    '性别未填': 'sex not set', '年龄未填': 'age not set', '· 家属整理': '· compiled by family', '过敏：': 'Allergies: ', '这次为什么来': 'Reason for this visit',
    '一两句话，如：晚饭后血糖偏高；走路后头晕，坐下能缓解': 'One or two sentences, e.g. blood sugar high after dinner; dizzy after walking, better when sitting',
    '目标与达标': 'Targets and results', '· 达标': '· on target', '目标：血压 <': 'Targets: BP <', '；血糖': '; blood sugar', '，平均 <': ', average <', '，餐后 <': ', after meals <',
    '（默认值）': '(defaults)', '这段时间没有血压、血糖记录': 'No blood pressure or blood sugar records in this period', '正在用的药': 'Current medicines',
    '这段时间的不舒服': 'Symptoms in this period', '医生说过': 'What doctors said', '已核对的检查': 'Checked test results', '另有': 'Plus', '项未核对，未列入': 'unchecked items, not listed',
    '这次最想问医生': 'Top questions for the doctor', '上移': 'Move up', '下移': 'Move down', '还没有。可以从下面的建议里加，或自己写。': 'None yet. Add from the suggestions below, or write your own.',
    '＋ 自己写一个问题': '+ Write a question', '加': 'Add', '家属记录整理，AI 内容已标注，仅供医生参考。': 'Compiled from family records; AI content is marked. For the doctor\'s reference only.',
    '打印 / 存 PDF': 'Print / save PDF', '发给家人': 'Send to family', '复制文字': 'Copy text', '看完了，清空问题': 'Visit done — clear questions', '已清空': 'Cleared',
    '需要联网才能发给家人': 'Sending to family needs a connection', '已同步，家人打开「就医单」就能看到': 'Synced — family will see it under "Visit sheet"',
    // me
    '＋ 添加家人': '+ Add family member', '· 过敏': '· allergies', '当前': 'Current', '切换 ›': 'Switch ›', '档案与目标': 'Profile and targets',
    '既往史 · 用药 · 过敏 · 血压血糖目标 · 关注项 · 记录项 ›': 'History · medicines · allergies · targets · watch list · log fields ›', '本设备称呼': 'This device\'s name',
    '改': 'Edit', '你记的每一条都会显示这个称呼': 'Every entry you log shows this name', '和家人同步': 'Sync with family', '已开启': 'On', '暂停（没有网络）': 'Paused (offline)',
    '未开启': 'Off', '记录过的人：': 'People who logged: ', '会员与次数': 'Membership and usage', '本月：问 AI 已用': 'This month: AI questions used', '· 截图识别': '· screenshot reads',
    '备份': 'Backup', '资料存在这台设备的浏览器里，换手机或清缓存前请先导出。': 'Data lives in this device\'s browser. Export before changing phones or clearing the cache.',
    '导出备份': 'Export backup', '导入备份': 'Import backup', '隐私与说明': 'Privacy and notes',
    '资料只在本机；同步只存密文，服务器看不到内容。本工具不做诊断，AI 内容都需医生确认，紧急情况拨 120。代码开源：github.com/jinhuadeng/family-health-record': `Data stays on this device; sync stores only encrypted data the server can't read. Not a diagnosis tool; AI content needs a doctor's confirmation. In an emergency call ${E}. Open source: github.com/jinhuadeng/family-health-record`,
    '删除「': 'Delete all data for "', '」的全部资料': '"', '只影响以后记的；以前的记录保留原来的称呼。': 'Only affects future entries; earlier entries keep the old name.',
    '已切换到': 'Switched to', '切换家人': 'Switch family member', '切换': 'Switch', '添加家人': 'Add family member', '如：爸爸、妈妈、奶奶': 'e.g. Dad, Mom, Grandma', '添加': 'Add',
    '会删除：记录、资料照片、AI 问答、就医单问题。已开启同步的话，其他设备上也会删除。': 'This deletes entries, document photos, AI answers and visit questions. With sync on, it is deleted on other devices too.',
    '无法恢复': 'This cannot be undone', '，建议先导出备份。': '; export a backup first.', '输入「': 'Type "', '」确认': '" to confirm', '先导出备份': 'Export backup first',
    '· 档案': '· Profile', '称呼': 'Name', '性别': 'Sex', '男': 'Male', '女': 'Female', '过敏史（没有就写「无」，不知道就空着）': 'Allergies (write "None" if none; leave blank if unknown)',
    '正在用的药（药名、剂量、怎么吃）': 'Current medicines (name, dose, how taken)', '既往史（慢病、手术等）': 'History (chronic conditions, surgeries, etc.)',
    '以上信息来自': 'This info comes from', '保存档案': 'Save profile', '血压 / 血糖目标': 'Blood pressure / blood sugar targets', '已设置': 'Set',
    '默认值，请先问医生': 'Defaults — ask the doctor first', '关注项': 'Watch list',
    '这段时间每天要留意的，如 头晕、晚饭后血糖。「今天」页会提醒没记的。': 'Things to watch daily for now, e.g. dizziness, after-dinner blood sugar. "Today" reminds you if not logged.',
    '还没有': 'None yet', '如：头晕': 'e.g. dizziness', '记录项': 'Log fields', '默认': 'Default', '项；可以加这段时间要特别记的，比如体温、腿肿。': 'fields; add extra ones for now, e.g. temperature, leg swelling.',
    '删': 'Del', '名称，如 体温': 'Name, e.g. temperature', '单位（数值时填，如 ℃）': 'Unit (for numbers, e.g. °C)', '加上': 'Add', '已保存': 'Saved', '已删除关注项': 'Removed from watch list',
    '已经有「': 'Already have "', '」了': '"', '已加记录项：': 'Added log field: ', '删除这个记录项？已经记下的内容会保留在时间线里。': 'Delete this log field? Existing entries stay in the timeline.',
    // membership
    '免费': 'Free', '每月问 AI': 'Ask AI', '张 · 记录、时间线、趋势、就医单、家人同步都不限': 'screenshots per month · logging, timeline, trends, visit sheet and family sync are unlimited',
    '本月已用：问 AI': 'Used this month: AI questions', '价格待定': 'Price TBD',
    '问 AI 不限次数 · 多个模型交叉看、保留分歧 · 截图识别不限 · 长期趋势报告': 'Unlimited AI questions · multi-model cross-check · unlimited screenshot reading · long-term trend reports',
    '联系方式（可选，开通时通知你）': 'Contact (optional, we\'ll tell you when it opens)', '微信号或邮箱': 'Email', '开通时通知我': 'Notify me',
    '现在还不能付费，先登记意向；支付会在下一版接入。': 'Payment isn\'t available yet — register interest; payment comes in the next version.',
    '需要联网才能登记': 'Registering needs a connection', '已登记，开通时通知你': 'Registered — we\'ll let you know', '登记失败，请稍后再试': 'Registration failed, please try again',
    // record sheet
    '说': 'Speak', '拍照': 'Photo', '手动': 'Manual', '按住说话，或点一下开始': 'Hold to talk, or tap to start', '说完松开；点一下的话，说完再点停止': 'Release when done; if you tapped, tap again to stop',
    '可以这样说：': 'You could say:', '「早上血压 132/78，空腹血糖 7.2，药都吃了。下午走了 20 分钟有点头晕，坐下就好了。」': '"Morning BP 132/78, fasting blood sugar 7.2, took all medicines. Walked 20 minutes this afternoon, a bit dizzy, fine after sitting down."',
    '随便写，像发微信一样。如：早上血压 135/80，空腹血糖 7.2；下午复诊，医生说两周后再查。': 'Write freely, like a text message. e.g. Morning BP 135/80, fasting sugar 7.2; follow-up visit this afternoon, doctor said recheck in two weeks.',
    '整理': 'Organize', '能识别：化验单、检查报告、处方、出院小结、血糖仪 / 动态血糖 App 截图（可多选）': 'Reads: lab results, test reports, prescriptions, discharge summaries, glucose meter / CGM app screenshots (multiple allowed)',
    '本月免费识别已用完，可以先只存图片。': 'Free reads for this month are used up; you can save the image only.', '没有网络：图片先存本机，联网后识别。': 'Offline: images are saved here and read when online.',
    '拍照 / 选图': 'Take / choose photo', '或粘贴文字（出院小结、化验单文字）': 'Or paste text (discharge summary, lab text)', '把文字粘贴在这里': 'Paste text here', '识别': 'Read',
    '选一项，直接填数字：': 'Pick one and enter numbers:', '· 时间：现在（说「昨天」「今早」会自动换算）': '· Time: now (saying "yesterday" or "this morning" is converted automatically)',
    '这个浏览器不支持录音，请打字，或用输入法的语音键': 'This browser can\'t record. Please type, or use your keyboard\'s mic.',
    '没有麦克风权限：请在浏览器设置里允许。也可以先打字。': 'No microphone permission: allow it in browser settings, or type instead.', '打不开麦克风，可以先打字': 'Can\'t open the microphone; you can type instead',
    '正在听…': 'Listening…', '松开或点这里结束': 'Release or tap here to finish', '最长 2 分钟': 'Up to 2 minutes', '说完了': 'Done',
    '没录到声音，再说一次，或改用打字': 'No sound recorded. Try again, or type.', '没有网络，语音要联网才能转文字；可以先打字': 'Offline: voice needs a connection to transcribe; you can type',
    '正在听写…': 'Transcribing…', '没听清': 'Didn\'t catch that', '，可以打字或再说一次': '; type it or try again', '已存原话，联网后整理': 'Saved your words; will organize when online',
    '整理中…': 'Organizing…', '整理失败': 'Couldn\'t organize', '服务暂时繁忙，整理失败。原话没丢：可以重试，或先只存原话、以后再整理。': 'The service is busy and organizing failed. Your words are safe: retry, or save them now and organize later.',
    '你说的原话': 'What you said', '只存原话': 'Save words only',
    '血压具体是多少？高压、低压和心率分别是几？': 'What exactly was the blood pressure? Systolic, diastolic and heart rate?', '只写「正常」，医生没法比较前后变化。': 'Just "normal" doesn\'t let the doctor compare over time.',
    '血糖具体是多少？是空腹还是餐后测的？': 'What exactly was the blood sugar? Fasting or after a meal?', '要具体数值才能看出趋势。': 'Exact numbers are needed to see a trend.',
    '医生怎么说？诊断、开了什么药、什么时候复诊？': 'What did the doctor say? Diagnosis, medicines, next visit?', '医生的结论是最重要的记录。': 'The doctor\'s conclusion is the most important record.',
    '现在几分？0 分不难受，10 分最难受。': 'How bad now, 0–10? 0 = fine, 10 = worst.', '用分数记录，前后几天才好比较。': 'Scores make it easy to compare across days.',
    '可能需要紧急处理': 'May need urgent care', '整理好了，确认一下': 'Organized — please check', '不对的取消勾选。记录人：': 'Untick anything wrong. Recorded by: ',
    '拆出': 'Split into', '条没看准，已标「待核对」：保存后不进统计和就医单，之后可以核对': 'unclear — marked "To check": not counted in stats or the visit sheet until checked',
    '截止': 'due', '没整理出条目，可以只存原话。': 'Nothing to organize; you can save the words only.', '补充一个问题（可跳过）': 'One more question (optional)',
    '打字回答': 'Type your answer', '回答': 'Answer', '（跳过）': '(skipped)', '跳过': 'Skip', '全部保存': 'Save all', '放弃': 'Discard', '（补充，回答「': '(Follow-up, answer to "',
    '已记': 'Saved', '没有勾选，什么都没存': 'Nothing ticked, nothing saved', '原话还在待核对里': 'Your words are still in "To check"', '已存原话，可以以后再整理': 'Words saved; organize later',
    '需要联网才能整理': 'Organizing needs a connection', '图片打不开': 'Can\'t open the image', '图片打不开，换一张试试': 'Can\'t open the image, try another',
    '正在识别': 'Reading', '第': '#', '张里': 'images:', '识别失败，图片已保存，可稍后重试': 'Reading failed; image saved, retry later', '需要联网才能识别': 'Reading needs a connection',
    '本月免费识别已用完': 'Free reads for this month are used up', '正在识别…': 'Reading…', '识别失败，可以稍后重试': 'Reading failed, try again later',
    '动态血糖截图': 'CGM screenshot', '未命名资料': 'Untitled document', '看不清，请对照原图': 'Unclear — compare with the original', '核对资料': 'Check document', '（还有': '(',
    '标题': 'Title', '识别为：': 'Read as: ', '动态血糖 ·': 'CGM ·', '天汇总': 'day summary', '的动态血糖已存过，这张是重复的吗？': ' CGM is already saved. Is this a duplicate?',
    '已跳过重复截图': 'Skipped duplicate screenshot', '仍然保存': 'Save anyway', '正常（已折叠）': 'Normal (folded)', '没有识别出关键项，可以只存图片。': 'No key items found; you can save the image only.',
    '全部无误，保存': 'All correct, save', '先保存，稍后核对': 'Save now, check later', '只存图片': 'Save image only', '已保存图片': 'Image saved', '已保存：动态血糖': 'Saved: CGM',
    '已保存：': 'Saved: ', '图片（待识别）': 'Image (to read)', '这份资料已不存在': 'This document no longer exists', '日期未知': 'Date unknown', '· 导入': '· imported',
    '· 记录人': '· by', '资料原图': 'Original image', '这张图还没识别。': 'This image hasn\'t been read yet.', '本月免费识别已用完。': 'Free reads for this month are used up.',
    '现在识别': 'Read now', '关键项（': 'Key items (', '原文': 'Original text', '删除这份资料': 'Delete this document', '找不到原图': 'Original image not found',
    '名称': 'Name', '值': 'Value', '单位': 'Unit', '原文：': 'Original: ', '保存（标为已核对）': 'Save (mark as checked)', '删除这份资料？': 'Delete this document?',
    '」和它的': '" and its', '个关键项、原图都会删除。': 'key items and image will be deleted.',
    '备份已下载': 'Backup downloaded', '导入': 'Import', '位家人的资料？': 'family members\' data?', '其中': 'Of these,',
    '位这里已有，会合并：只补上缺的内容，不删除这里已有的。': 'already exist here and will be merged: only missing items are added, nothing here is deleted.',
    '已导入': 'Imported', '文件不对，请选择从这里导出的备份': 'Wrong file — choose a backup exported from here',
    // sync
    '上传失败': 'Upload failed', '同步码不对，解不开云端资料': 'Wrong sync code — can\'t decrypt the cloud data', '同步失败，资料仍在本机，稍后自动重试': 'Sync failed; data is still on this device and will retry',
    '暂停：没有网络': 'Paused: offline', '开启后，兄弟姐妹的手机也能看、也能记，每条显示是谁记的。资料先在这台设备上': 'When on, your siblings\' phones can see and log too, and each entry shows who logged it. Data is',
    '加密': 'encrypted', '再上传，服务器上只有乱码。': 'on this device before upload; the server only sees gibberish.',
    '我是第一个用的': 'I\'m the first to use it', '生成同步码，把这台设备的资料加密上传。': 'Create a sync code and upload this device\'s data, encrypted.', '开启同步': 'Turn on sync',
    '需要联网': 'Needs a connection', '家人已经在用了': 'Family already uses it', '用家人发来的同步链接打开，或输入同步码。': 'Open the sync link a family member sent, or enter the sync code.',
    '输入同步码': 'Enter sync code', '正在同步…': 'Syncing…', '（上次': '(last', '每次保存后自动同步；打开、切回网页时也会同步。': 'Syncs after every save, and when you open or return to the page.',
    '让家人加入': 'Invite family', '把同步链接用微信发给家人，打开后填上称呼就能一起记。': 'Send the sync link to family; they open it, add a name, and can log too.',
    '链接就是钥匙，不要发给外人': 'The link is the key — don\'t send it to anyone else', '；丢了无法找回（服务器看不到内容）。': '; if lost it can\'t be recovered (the server can\'t see the content).',
    '复制同步链接': 'Copy sync link', '同步码：': 'Sync code: ', '显示同步链接': 'Show sync link', '立即同步': 'Sync now', '在这台设备上关闭同步': 'Turn off sync on this device',
    '正在加密上传…': 'Encrypting and uploading…', '加入家人的同步': 'Join family sync', '在家人手机「我的 → 和家人同步」里能看到同步链接或同步码。': 'The link or code is on a family member\'s phone under "Me → Sync with family".',
    '同步码': 'Sync code', '你的称呼（必填）': 'Your name (required)', '如：小明': 'e.g. Sam', '你记的每一条都会显示这个称呼。': 'Every entry you log shows this name.',
    '需要联网才能加入同步；也可以先不同步，直接开始。': 'Joining needs a connection; you can also start without syncing.', '加入': 'Join',
    '同步码不对，请再核对一下': 'Wrong sync code, please check it', '需要联网才能加入同步': 'Joining sync needs a connection', '加入同步': 'Join sync',
    '这台设备上已经有': 'This device already has', '位家人、': 'family members,', '条资料。加入后：': 'entries. After joining:', '合并（推荐）': 'Merge (recommended)',
    '两边的资料都保留。': 'Both sides are kept.', '合并': 'Merge', '用家人的资料替换这台设备': 'Replace this device with the family\'s data',
    '会先自动下载一份本机备份，再换成云端的资料。': 'A backup of this device is downloaded first, then replaced with the cloud data.', '替换': 'Replace',
    '正在拉取资料…': 'Fetching data…', '同步失败，资料仍在本机，稍后再试': 'Sync failed; data is still on this device, try again later', '已加入，资料已同步': 'Joined and synced',
    '在这台设备上关闭同步？': 'Turn off sync on this device?', '本机资料保留，云端资料也保留，其他设备不受影响。以后要再加入，需要家人的同步码。': 'Data here and in the cloud is kept, other devices are unaffected. To rejoin you\'ll need the family\'s sync code.',
    '已关闭同步': 'Sync turned off', '关闭同步': 'Turn off sync', '这台设备已经在同步了': 'This device is already syncing', '这台设备已经用另一个同步码在同步，要换成新的吗？': 'This device syncs with a different code. Switch to the new one?',
    '撤销': 'Undo', '已撤销': 'Undone', '已复制，可以粘贴到微信': 'Copied — paste it into a message', '复制下面的文字：': 'Copy the text below:',
    '这个浏览器不支持网页语音，请用输入法键盘上的🎤': 'This browser doesn\'t support web speech; use the 🎤 on your keyboard', '请说话…': 'Please speak…',
    '没听清，靠近一点再说，或用输入法的语音键': 'Didn\'t catch that — move closer and try again, or use your keyboard\'s mic',
    '化验单': 'Lab result', '检查报告': 'Test report', '处方': 'Prescription', '出院小结': 'Discharge summary', '病历': 'Medical record', '血糖仪': 'Glucose meter',
    '偏低': 'Low', '未检查': 'Not tested', '空白': 'Blank', '医嘱': 'Doctor\'s order', '诊断': 'Diagnosis', '药物': 'Medicine', '过敏': 'Allergy',
  };
  // number patterns (after phrase replacement)
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const R = [
    [/(\d+)\s*月\s*(\d+)\s*日/g, (m, a, b) => MON[a - 1] + ' ' + b],
    [/今天\s*·\s*/g, 'Today · '],
    [/(\d+)\s*分钟/g, '$1 min'], [/(\d+(?:\.\d+)?)\s*岁/g, '$1 y/o'], [/(\d+)\s*条/g, '$1'], [/(\d+)\s*次/g, '$1×'],
    [/(\d+)\s*天/g, '$1 days'], [/(\d+)\s*张/g, '$1 images'], [/(\d+)\s*项/g, '$1 items'], [/(\d+)\s*位/g, '$1'], [/(\d+)\s*分/g, '$1'],
    [/(^|[\s·])女(?=[\s·]|$)/g, '$1Female'], [/(^|[\s·])男(?=[\s·]|$)/g, '$1Male'],
    [/Left this month\s*(\d+)×/g, '$1 left this month'],
    [/(^|\s)在\s/g, '$1in '], [/\s的\s/g, ' '], [/(^|\s)说$/, '$1Speak'],
    [/星期([日一二三四五六])/g, (m, a) => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']['日一二三四五六'.indexOf(a)]],
  ];
  const PUNCT = [[/：/g, ': '], [/，/g, ', '], [/；/g, '; '], [/。/g, '. '], [/（/g, ' ('], [/）/g, ') '], [/[「」]/g, '"'], [/、/g, ', '], [/？/g, '? '], [/！/g, '! '], [/\s{2,}/g, ' ']];
  const CJK = /[一-鿿]/;
  const keys = Object.keys(D).filter(k => [...k].length >= 2).sort((a, b) => b.length - a.length);
  const cache = new Map();
  function tr(s) {
    if (!s || !CJK.test(s)) return s;
    if (cache.has(s)) return cache.get(s);
    const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0], t = s.trim();
    let out;
    if (Object.prototype.hasOwnProperty.call(D, t)) out = D[t];
    else {
      out = t;
      for (const k of keys) if (out.includes(k)) out = out.split(k).join(D[k]);
      for (const [re, to] of R) out = out.replace(re, to);
      if (!CJK.test(out)) { for (const [re, to] of PUNCT) out = out.replace(re, to); out = out.trim(); }
    }
    out = lead + out + trail;
    if (cache.size < 5000) cache.set(s, out);
    return out;
  }
  function trText(s) { return String(s ?? '').split('\n').map(l => tr(l)).join('\n'); }
  const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  function walk(root) {
    if (root.nodeType === 3) { const v = tr(root.nodeValue); if (v !== root.nodeValue) root.nodeValue = v; return; }
    if (root.nodeType !== 1 || root.closest?.('[data-raw]')) return;
    if (root.tagName === 'SCRIPT' || root.tagName === 'STYLE' || root.tagName === 'TEXTAREA') {
      if (root.tagName === 'TEXTAREA' && root.placeholder) { const w = tr(root.placeholder); if (w !== root.placeholder) root.placeholder = w; }
      return;
    }
    for (const a of ATTRS) if (root.hasAttribute?.(a)) { const v = root.getAttribute(a), w = tr(v); if (w !== v) root.setAttribute(a, w); }
    if (root.tagName === 'A' && /^tel:120$/.test(root.getAttribute('href') || '')) root.setAttribute('href', 'tel:' + E);
    for (const c of root.childNodes) walk(c);
  }
  window.HB_tr = tr; window.HB_trText = trText;
  const A = window.alert.bind(window), C = window.confirm.bind(window), P = window.prompt.bind(window);
  window.alert = m => A(trText(m)); window.confirm = m => C(trText(m)); window.prompt = (m, d) => P(trText(m), d);
  function start() {
    walk(document.body);
    new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') walk(m.target); else m.addedNodes.forEach(walk); if (m.type === 'attributes') walk(m.target); } })
      .observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
