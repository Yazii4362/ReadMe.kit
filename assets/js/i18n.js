/* ═══════════════════════════════════════════════════════════════════
   ReadMe.kit — i18n.js
   KO (default) · EN · ZH   ·   data-i18n / data-i18n-ph / data-i18n-title / data-i18n-doctitle
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const DICT = {
    /* ───────────── shared chrome ───────────── */
    'nav.gallery':      { en: 'Gallery', zh: '模板库', ko: '갤러리' },
    'nav.builder':      { en: 'Builder', zh: '生成器', ko: '빌더' },
    'nav.about':        { en: 'About', zh: '关于', ko: '소개' },
    'nav.guide':        { en: 'Notion Guide', zh: 'Notion 指南', ko: '노션 가이드' },
    'nav.cta':          { en: 'Open Builder', zh: '打开生成器', ko: '위젯 만들기' },
    'nav.ctaArrow':     { en: 'Open Builder →', zh: '打开生成器 →', ko: '위젯 만들기 →' },
    'footer.tagline':   { en: 'Free GitHub profile README widgets — no sign-up, no code.', zh: '免费的 GitHub 个人主页 README 小组件——无需注册，无需代码。', ko: '회원가입 없는 무료 GitHub 프로필 README 위젯 빌더.' },
    'footer.product':   { en: 'Product', zh: '产品', ko: '제품' },
    'footer.legal':     { en: 'Legal', zh: '条款', ko: '약관' },
    'footer.privacy':   { en: 'Privacy Policy', zh: '隐私政策', ko: '개인정보처리방침' },
    'footer.terms':     { en: 'Terms of Use', zh: '使用条款', ko: '이용약관' },
    'footer.about':     { en: 'About', zh: '关于', ko: '소개' },
    'footer.rights':    { en: '© 2026 ReadMe.kit · Free forever', zh: '© 2026 ReadMe.kit · 永久免费', ko: '© 2026 ReadMe.kit · 영구 무료' },
    'footer.ads':       { en: 'Ads keep ReadMe.kit free', zh: '广告让 ReadMe.kit 保持免费', ko: '광고로 ReadMe.kit을 무료로 유지합니다' },
    'ad.label':         { en: 'Sponsored', zh: '广告', ko: '광고' },
    'common.free':      { en: '100% Free', zh: '100% 免费', ko: '완전 무료' },
    'common.copy':      { en: 'Copy', zh: '复制', ko: '복사' },
    'common.copied':    { en: 'Copied!', zh: '已复制！', ko: '복사됨!' },

    /* ───────────── landing ───────────── */
    'hero.eyebrow':     { en: 'GitHub Profile README Generator & Widget Studio', zh: 'GitHub 个人主页 README 生成器 & 小组件工作室', ko: 'GitHub 프로필 README 제너레이터 & 위젯 스튜디오' },
    'hero.h1a':         { en: 'Your GitHub README,', zh: '让你的 GitHub README', ko: 'GitHub README를,' },
    'hero.h1b':         { en: 'designed in 60 seconds.', zh: '60 秒内设计好。', ko: '60초 만에 디자인하세요.' },
    'hero.desc':        { en: '121 designer-made profile widgets — stats cards, tech-stack badges, MBTI badges, banners and link hubs. Pick a template, type your name, paste one line of Markdown. Free forever, no sign-up.', zh: '121 款设计师打造的个人主页小组件——数据卡、技术栈徽章、MBTI 徽章、横幅与链接中心。选模板、填名字、粘贴一行 Markdown 即可。永久免费，无需注册。', ko: '디자이너가 만든 121가지 프로필 위젯 — 스탯 카드, 기술 스택 배지, MBTI 배지, 배너, 링크 허브. 템플릿을 고르고 이름을 넣어 Markdown 한 줄만 붙이면 끝. 회원가입 없이 영구 무료.' },
    'hero.cta1':        { en: 'Start building — free →', zh: '立即开始 — 免费 →', ko: '무료로 시작하기 →' },
    'hero.cta2':        { en: 'Browse 121 templates', zh: '浏览 121 款模板', ko: '121개 템플릿 보기' },
    'hero.trust1':      { en: '100% free for all widgets & themes', zh: '所有小组件与主题 100% 免费', ko: '모든 위젯·테마 100% 무료' },
    'hero.trust2':      { en: 'No sign-up', zh: '无需注册', ko: '회원가입 없음' },
    'hero.trust3':      { en: 'GitHub + Notion', zh: '支持 GitHub + Notion', ko: 'GitHub + Notion 지원' },
    'hero.trust4':      { en: 'One line of Markdown', zh: '一行 Markdown', ko: 'Markdown 한 줄' },
    'hero.pill1':       { en: 'Currently Coding', zh: '正在写代码', ko: '현재 코딩 중' },
    'hero.pill2':       { en: '🌙 Night Shift', zh: '🌙 夜班模式', ko: '🌙 밤샘 모드' },
    'showcase.label':   { en: 'Widget System', zh: '小组件体系', ko: '위젯 시스템' },
    'showcase.title':   { en: 'Widgets that speak for you', zh: '替你发声的小组件', ko: '나를 대신 말해 주는 위젯' },
    'showcase.desc':    { en: 'Live SVGs rendered by our own edge function. Every colour, icon and badge is a real option in the builder — what you see is exactly what lands in your README.', zh: '全部由我们自己的边缘函数实时渲染的 SVG。每个颜色、图标与徽章都能在生成器中修改——所见即所得。', ko: '자체 함수가 실시간으로 렌더링하는 SVG. 색상·아이콘·배지는 모두 빌더에서 바꿀 수 있고, 보이는 그대로 README에 들어갑니다.' },
    'gallery.label':    { en: 'Template Gallery', zh: '模板库', ko: '템플릿 갤러리' },
    'gallery.title':    { en: 'Pick a look, make it yours', zh: '挑一个风格，做成你的', ko: '마음에 드는 스타일을 골라 나만의 것으로' },
    'gallery.desc':     { en: '121 templates across stats, tech badges, profiles, links, banners, creative cards and identity badges.', zh: '121 款模板，涵盖数据、技术徽章、个人资料、链接、横幅、创意卡与身份徽章。', ko: '스탯·기술 배지·프로필·링크·배너·크리에이티브·아이덴티티까지 121개 템플릿.' },
    'gallery.all':      { en: 'View all 121 templates →', zh: '查看全部 121 款模板 →', ko: '121개 템플릿 전체 보기 →' },
    'gallery.use':      { en: 'Use this widget →', zh: '使用这个小组件 →', ko: '이 위젯 사용하기 →' },
    'gallery.search':   { en: 'Search templates (e.g. Stats, Coffee, MBTI…)', zh: '搜索模板（如：Stats、Coffee、MBTI…）', ko: '템플릿 검색 (예: Stats, Coffee, MBTI…)' },
    'gallery.count':    { en: '{n} templates shown', zh: '显示 {n} 款模板', ko: '{n}개 템플릿 표시 중' },
    'gallery.empty':    { en: 'No template matches your search. Try “stats”, “banner” or “MBTI”.', zh: '没有匹配的模板，试试 “stats”、“banner” 或 “MBTI”。', ko: '검색과 일치하는 템플릿이 없습니다. "stats", "banner", "MBTI"를 검색해 보세요.' },
    'cat.all':          { en: 'All', zh: '全部', ko: '전체' },
    'cat.stats':        { en: 'Stats', zh: '数据', ko: 'Stats' },
    'cat.tech':         { en: 'Tech', zh: '技术', ko: 'Tech' },
    'cat.profile':      { en: 'Profile', zh: '资料', ko: 'Profile' },
    'cat.links':        { en: 'Links', zh: '链接', ko: 'Links' },
    'cat.banner':       { en: 'Banner', zh: '横幅', ko: 'Banner' },
    'cat.creative':     { en: 'Creative', zh: '创意', ko: 'Creative' },
    'cat.sticker':      { en: 'Y2K Sticker', zh: 'Y2K 贴纸', ko: 'Y2K 스티커' },
    'cat.vibe':         { en: 'Vibe', zh: '气质', ko: 'Vibe ✨' },
    'cat.identity':     { en: 'Identity', zh: '身份', ko: 'Identity 🪪' },
    'how.label':        { en: 'How it works', zh: '使用方法', ko: '사용 방법' },
    'how.title':        { en: 'Three steps to a better README', zh: '三步让 README 焕然一新', ko: '세 단계면 README가 달라집니다' },
    'how.s1t':          { en: 'Pick a template', zh: '选择模板', ko: '템플릿 고르기' },
    'how.s1d':          { en: 'Browse 121 templates in the gallery and open one in the builder.', zh: '在模板库中浏览 121 款模板，点开即可进入生成器。', ko: '갤러리에서 121개 템플릿 중 하나를 골라 빌더로 엽니다.' },
    'how.s2t':          { en: 'Type your details', zh: '填写你的信息', ko: '내 정보 입력하기' },
    'how.s2d':          { en: 'Your name, role, stats, badges, links. The preview re-renders live as you type.', zh: '名字、职位、数据、徽章、链接——输入时预览实时刷新。', ko: '이름, 직무, 스탯, 배지, 링크를 입력하면 프리뷰가 실시간으로 다시 그려집니다.' },
    'how.s3t':          { en: 'Copy & paste', zh: '复制并粘贴', ko: '복사해서 붙여넣기' },
    'how.s3d':          { en: 'One tap copies Markdown or HTML. Paste it into your GitHub README and you are done.', zh: '一键复制 Markdown 或 HTML，粘贴到 GitHub README 就完成了。', ko: '한 번 누르면 Markdown 또는 HTML이 복사됩니다. GitHub README에 붙여넣으면 끝.' },
    'plat.label':       { en: 'Works everywhere', zh: '随处可用', ko: '어디든 붙어요' },
    'plat.title':       { en: 'GitHub, Notion, anywhere an image fits', zh: 'GitHub、Notion，任何能放图片的地方', ko: 'GitHub, Notion, 이미지가 들어가는 곳 어디든' },
    'plat.gh':          { en: 'GitHub README', zh: 'GitHub README', ko: 'GitHub README' },
    'plat.ghd':         { en: 'Paste the Markdown line into your profile README (username/username). The SVG is served fresh from our edge function — no Actions, no build step.', zh: '把这行 Markdown 粘贴到个人主页 README（用户名/用户名）。SVG 由我们的边缘函数即时提供——无需 Actions，无需构建。', ko: '프로필 README(username/username)에 Markdown 한 줄을 붙여넣으세요. SVG는 자체 함수가 즉시 제공합니다 — Actions도 빌드도 필요 없습니다.' },
    'plat.notion':      { en: 'Notion page', zh: 'Notion 页面', ko: 'Notion 페이지' },
    'plat.notiond':     { en: 'Type /embed and paste the widget URL. Great for portfolio pages and personal wikis.', zh: '输入 /embed 并粘贴小组件链接，非常适合作品集与个人知识库。', ko: '/embed 명령에 위젯 URL을 붙여넣으세요. 포트폴리오와 개인 위키에 잘 어울립니다.' },
    'cta.label':        { en: 'Start now', zh: '立即开始', ko: '지금 시작' },
    'cta.title':        { en: 'Your README deserves better', zh: '你的 README 值得更好', ko: 'README가 더 잘 나올 수 있습니다' },
    'cta.desc':         { en: 'Free, instant, no account. 121 widgets and every theme unlocked.', zh: '免费、即时、无需账号。121 款小组件与全部主题全部解锁。', ko: '무료, 즉시, 계정 불필요. 121개 위젯과 모든 테마가 열려 있습니다.' },
    'cta.note':         { en: '100% free · No sign-up · GitHub + Notion ready', zh: '100% 免费 · 无需注册 · 支持 GitHub + Notion', ko: '100% 무료 · 회원가입 없음 · GitHub + Notion 지원' },

    /* ───────────── gallery page ───────────── */
    'gal.title':        { en: 'Profile Widget Gallery', zh: '个人主页小组件模板库', ko: '프로필 위젯 갤러리' },
    'gal.desc':         { en: '121 designer-made GitHub README widgets — stats cards, tech-stack badges, MBTI badges, banners, link hubs and more. Every one is editable in the builder and copies as Markdown in one tap.', zh: '121 款设计师打造的 GitHub README 小组件——数据卡、技术栈徽章、MBTI 徽章、横幅、链接中心等。全部可在生成器中编辑，一键复制 Markdown。', ko: '121개의 GitHub README 위젯 — 스탯 카드, 기술 스택 배지, MBTI 배지, 배너, 링크 허브까지. 모두 빌더에서 편집하고 한 번에 Markdown으로 복사할 수 있어요.' },
    'gal.eyebrow':      { en: 'PREMIUM WIDGETS · 100% FREE', zh: '精选小组件 · 100% 免费', ko: 'PREMIUM WIDGETS · 100% FREE' },

    /* ───────────── builder ───────────── */
    'b.title':          { en: 'Widget Studio', zh: '小组件工作室', ko: '위젯 스튜디오' },
    'b.back':           { en: '← Gallery', zh: '← 模板库', ko: '← 갤러리' },
    'b.tab.templates':  { en: 'Templates', zh: '模板', ko: '템플릿' },
    'b.tab.style':      { en: 'Style', zh: '样式', ko: '스타일' },
    'b.tab.blocks':     { en: 'Content', zh: '内容', ko: '블록' },
    'b.preset':         { en: 'Templates', zh: '模板', ko: '프리셋 테마' },
    'b.style':          { en: 'Card style', zh: '卡片样式', ko: '카드 스타일' },
    'b.accent':         { en: 'Accent colour', zh: '强调色', ko: '액센트 색상' },
    'b.addBlock':       { en: 'Add block', zh: '添加区块', ko: '블록 추가' },
    'b.activeBlocks':   { en: 'Blocks', zh: '当前区块', ko: '활성 블록' },
    'b.activeHint':     { en: 'Edit or reorder with ↑ ↓', zh: '用 ↑ ↓ 调整顺序并编辑', ko: '↑ ↓로 순서 변경·편집' },
    'b.style.glass':    { en: 'Glass', zh: '玻璃', ko: 'Glass' },
    'b.style.dark':     { en: 'Dark', zh: '暗色', ko: 'Dark' },
    'b.style.neu':      { en: 'Soft', zh: '新拟态', ko: 'Soft' },
    'b.style.border':   { en: 'Border', zh: '描边', ko: 'Border' },
    'b.style.gradient': { en: 'Gradient', zh: '渐变', ko: 'Gradient' },
    'b.style.minimal':  { en: 'Minimal', zh: '极简', ko: 'Minimal' },
    'b.grad.sunset':    { en: 'Sunset', zh: '日落', ko: 'Sunset' },
    'b.grad.ocean':     { en: 'Ocean', zh: '海洋', ko: 'Ocean' },
    'b.grad.forest':    { en: 'Forest', zh: '森林', ko: 'Forest' },
    'b.grad.candy':     { en: 'Candy', zh: '糖果', ko: 'Candy' },
    'b.grad.midnight':  { en: 'Midnight', zh: '午夜', ko: 'Midnight' },
    'b.grad.aurora':    { en: 'Aurora', zh: '极光', ko: 'Aurora' },
    'b.block.core':     { en: 'Core', zh: '基础', ko: '기본' },
    'b.block.data':     { en: 'Data', zh: '数据', ko: '데이터' },
    'b.block.badge':    { en: 'Badges', zh: '徽章', ko: '배지' },
    'b.block.links':    { en: 'Links', zh: '链接', ko: 'Links' },
    'b.block.extra':    { en: 'Extras', zh: '扩展', ko: '확장' },
    'b.blk.avatar':     { en: 'Emoji avatar', zh: '表情头像', ko: '이모지 아바타' },
    'b.blk.name':       { en: 'Name / role', zh: '名字 / 职位', ko: '이름 / 직무' },
    'b.blk.bio':        { en: 'Bio', zh: '简介', ko: '소개글' },
    'b.blk.stats':      { en: 'Stats', zh: '数据', ko: 'Stats 숫자' },
    'b.blk.badge':      { en: 'Badge', zh: '徽章', ko: '배지' },
    'b.blk.streak':     { en: 'Streak', zh: '连续天数', ko: '스트릭' },
    'b.blk.links':      { en: 'Link buttons', zh: '链接按钮', ko: '링크 버튼' },
    'b.blk.divider':    { en: 'Divider', zh: '分割线', ko: '구분선' },
    'b.blk.banner':     { en: 'Banner', zh: '横幅', ko: '배너' },
    'b.blk.typing':     { en: 'Typing text', zh: '打字文字', ko: '타이핑' },
    'b.blk.hits':       { en: 'View counter', zh: '访问计数', ko: 'Hits 카운터' },
    'b.blk.trophy':     { en: 'Trophy shelf', zh: '奖杯陈列', ko: 'Trophy' },
    'b.blk.snake':      { en: 'Contribution snake', zh: '贡献蛇', ko: 'Snake' },
    'b.blk.coffee':     { en: 'Coffee meter', zh: '咖啡杯数', ko: '커피 카운터' },
    'b.blk.sticker':    { en: 'Speech & Sticker', zh: '气泡·贴纸', ko: '말풍선·스티커' },
    'b.f.stickerText':  { en: 'Speech text (Enter for new line)', zh: '文案（回车换行）', ko: '문구 (Enter로 줄바꿈)' },
    'b.f.stickerPh':    { en: 'Type your message here', zh: '在这里输入文案', ko: '여기에 넣을 문구를 입력하세요' },
    'b.f.shape':        { en: 'Bubble shape', zh: '气泡形状', ko: '말풍선 모양' },
    'b.f.bg':           { en: 'Background', zh: '底色', ko: '배경색' },
    'b.f.font':         { en: 'Font', zh: '字体', ko: '폰트' },
    'b.shape.oval':     { en: 'Oval bubble', zh: '椭圆气泡', ko: '타원 말풍선' },
    'b.shape.thought':  { en: 'Thought bubble', zh: '思考气泡', ko: '생각 풍선' },
    'b.shape.heart':    { en: 'Heart', zh: '爱心', ko: '하트' },
    'b.shape.cloud':    { en: 'Cloud', zh: '云朵', ko: '구름' },
    'b.shape.box':      { en: 'Box', zh: '方框', ko: '네모' },
    'b.shape.ribbon':   { en: 'Ribbon', zh: '缎带', ko: '리본' },
    'b.shape.barcode':  { en: 'Barcode label', zh: '条形码标签', ko: '바코드 라벨' },
    'b.sbg.white':      { en: 'White', zh: '白色', ko: '흰색' },
    'b.sbg.yellow':     { en: 'Butter yellow', zh: '奶油黄', ko: '연노랑' },
    'b.sbg.blue':       { en: 'Powder blue', zh: '浅蓝', ko: '연하늘' },
    'b.sbg.pink':       { en: 'Hot pink', zh: '亮粉', ko: '핫핑크' },
    'b.sbg.lightpink':  { en: 'Light pink', zh: '浅粉', ko: '연분홍' },
    'b.sbg.black':      { en: 'Black', zh: '黑色', ko: '블랙' },
    'b.sbg.mint':       { en: 'Mint', zh: '薄荷', ko: '민트' },
    'b.sbg.lilac':      { en: 'Lilac', zh: '淡紫', ko: '라일락' },
    'b.font.sans':      { en: 'Gothic (sans)', zh: '黑体', ko: '고딕' },
    'b.font.serif':     { en: 'Myeongjo (serif)', zh: '明朝体', ko: '명조' },
    'b.font.mono':      { en: 'Monospace', zh: '等宽', ko: '고정폭' },
    'b.f.emoji':        { en: 'Avatar emoji', zh: '头像表情', ko: '아바타 이모지' },
    'b.f.name':         { en: 'Display name', zh: '显示名称', ko: '표시 이름' },
    'b.f.role':         { en: 'Role / tagline', zh: '职位 / 一句话介绍', ko: '직무 / 한 줄 소개' },
    'b.f.handle':       { en: 'Handle (optional)', zh: '账号（可选）', ko: '핸들 (선택)' },
    'b.f.bio':          { en: 'Short bio', zh: '简短简介', ko: '한 줄 소개' },
    'b.f.label':        { en: 'Label', zh: '标签', ko: '라벨' },
    'b.f.value':        { en: 'Value', zh: '数值', ko: '값' },
    'b.f.addItem':      { en: '+ Add item', zh: '+ 添加一项', ko: '+ 항목 추가' },
    'b.f.addLink':      { en: '+ Add link', zh: '+ 添加链接', ko: '+ 링크 추가' },
    'b.f.url':          { en: 'URL', zh: '链接', ko: 'URL' },
    'b.f.badgeType':    { en: 'Badge type', zh: '徽章类型', ko: '배지 타입' },
    'b.f.tech':         { en: 'Tech stack', zh: '技术栈', ko: '기술 스택' },
    'b.f.mbti':         { en: 'MBTI type', zh: 'MBTI 类型', ko: 'MBTI 유형' },
    'b.f.status':       { en: 'Status', zh: '状态', ko: '현재 상태' },
    'b.f.roleBadge':    { en: 'Role', zh: '角色', ko: '역할' },
    'b.f.vibe':         { en: 'Vibe', zh: '气质', ko: '바이브' },
    'b.f.techAdd':      { en: 'Type a skill and press Enter', zh: '输入技能后按回车', ko: '기술명 입력 후 Enter' },
    'b.f.emojiPh':      { en: '🟢', zh: '🟢', ko: '🟢' },
    'b.f.msg':          { en: 'Message', zh: '文案', ko: '메시지' },
    'b.f.color':        { en: 'Colour', zh: '颜色', ko: '색상' },
    'b.f.current':      { en: 'Current streak (days)', zh: '当前连续（天）', ko: '현재 스트릭 (일)' },
    'b.f.longest':      { en: 'Longest streak', zh: '最长连续', ko: '최장 스트릭' },
    'b.f.total':        { en: 'Total contributions', zh: '总贡献数', ko: '총 기여도' },
    'b.f.bannerText':   { en: 'Banner text', zh: '横幅文字', ko: '배너 텍스트' },
    'b.f.bannerType':   { en: 'Banner shape', zh: '横幅形状', ko: '배너 스타일' },
    'b.f.bannerColor':  { en: 'Base colour (hex)', zh: '底色（hex）', ko: '배경 색상 (hex)' },
    'b.f.height':       { en: 'Height (px)', zh: '高度（px）', ko: '높이 (px)' },
    'b.f.typingLines':  { en: 'Lines to type (separate with ;)', zh: '打字内容（用 ; 分隔）', ko: '타이핑 텍스트 (; 로 구분)' },
    'b.f.fontColor':    { en: 'Text colour (hex)', zh: '文字颜色（hex）', ko: '글자 색상 (hex)' },
    'b.f.fontSize':     { en: 'Font size', zh: '字号', ko: '폰트 크기' },
    'b.f.username':     { en: 'GitHub username', zh: 'GitHub 用户名', ko: 'GitHub 사용자명' },
    'b.f.cups':         { en: 'Cups today', zh: '今日杯数', ko: '오늘 마신 잔 수' },
    'b.f.maxCups':      { en: 'Cups goal', zh: '目标杯数', ko: '최대 잔 수' },
    'b.f.drink':        { en: 'Drink', zh: '饮品', ko: '음료' },
    'b.f.count':        { en: 'Counter value', zh: '计数', ko: '카운터 값' },
    'b.f.repo':         { en: 'Repository (optional)', zh: '仓库名（可选）', ko: '레포지토리 이름 (선택)' },
    'b.f.addText':      { en: '+ Add', zh: '+ 添加', ko: '+ 추가' },
    'b.f.techPh':       { en: 'React', zh: 'React', ko: 'React' },
    'b.f.avatarPh':     { en: 'Type or pick an emoji', zh: '输入或选择表情', ko: '이모지를 입력하거나 선택' },
    'b.btype.tech':     { en: 'Tech stack', zh: '技术栈', ko: '기술 스택' },
    'b.btype.mbti':     { en: 'MBTI', zh: 'MBTI', ko: 'MBTI' },
    'b.btype.status':   { en: 'Now working on', zh: '当前状态', ko: '현재 상태' },
    'b.btype.role':     { en: 'Role', zh: '角色', ko: '역할' },
    'b.btype.vibe':     { en: 'Vibe', zh: '气质', ko: '바이브' },
    'b.banner.wave':    { en: '🌊 Wave', zh: '🌊 波浪', ko: '🌊 Wave' },
    'b.banner.slice':   { en: '✂️ Slice', zh: '✂️ 斜切', ko: '✂️ Slice' },
    'b.banner.egg':     { en: '🥚 Egg', zh: '🥚 蛋形', ko: '🥚 Egg' },
    'b.banner.cylinder': { en: '🔵 Cylinder', zh: '🔵 圆柱', ko: '🔵 Cylinder' },
    'b.banner.shark':   { en: '🦈 Shark (dark)', zh: '🦈 鲨鱼（暗）', ko: '🦈 Shark (Dark)' },
    'b.preview':        { en: 'Live preview', zh: '实时预览', ko: '실시간 프리뷰' },
    'b.previewRendering': { en: 'Rendering…', zh: '渲染中…', ko: '렌더링 중…' },
    'b.previewError':   { en: 'Preview unavailable — is /api/widget reachable?', zh: '预览不可用——/api/widget 是否可访问？', ko: '프리뷰를 불러올 수 없습니다 — /api/widget 연결을 확인하세요.' },
    'b.code':           { en: 'Embed code', zh: '嵌入代码', ko: '코드' },
    'b.md':             { en: 'Markdown', zh: 'Markdown', ko: 'Markdown' },
    'b.html':           { en: 'HTML', zh: 'HTML', ko: 'HTML' },
    'b.copyMd':         { en: 'Copy Markdown', zh: '复制 Markdown', ko: 'Markdown 복사' },
    'b.copyHtml':       { en: 'Copy HTML', zh: '复制 HTML', ko: 'HTML 복사' },
    'b.showCode':       { en: 'Code', zh: '代码', ko: '코드' },
    'b.credit':         { en: 'Show “ReadMe.kit” credit in widget', zh: '在小组件中显示 “ReadMe.kit” 署名', ko: '위젯에 “ReadMe.kit” 크레딧 표시' },
    'b.creditHint':     { en: 'A tiny credit badge that links back to ReadMe.kit. Turn it off any time.', zh: '一个链接回 ReadMe.kit 的迷你署名徽章，可随时关闭。', ko: 'ReadMe.kit으로 연결되는 작은 크레딧 배지입니다. 언제든 끌 수 있어요.' },
    'b.previewHint':    { en: 'Exported as Markdown:', zh: '导出为 Markdown：', ko: 'Markdown 내보내기:' },
    'b.toastCopied':    { en: 'Copied to clipboard', zh: '已复制到剪贴板', ko: '클립보드에 복사됨' },
    'b.toastCopyFail':  { en: 'Copy failed — select the code and copy manually', zh: '复制失败——请手动选择代码复制', ko: '복사 실패 — 코드를 선택해 직접 복사해 주세요' },
    'b.close':          { en: 'Close', zh: '关闭', ko: '닫기' },
    'b.reset':          { en: 'Reset', zh: '重置', ko: '초기화' },
    'b.moreTpl':        { en: 'More templates →', zh: '更多模板 →', ko: '템플릿 더 보기 →' },
    'b.pickEmoji':      { en: 'Pick a face', zh: '选择表情', ko: '이모지 선택' },
    'b.creditLabel':    { en: 'Credit badge', zh: '署名徽章', ko: '크레딧 배지' },

    /* ───────────── about / legal ───────────── */
    'about.title':      { en: 'About ReadMe.kit', zh: '关于 ReadMe.kit', ko: 'ReadMe.kit 소개' },
    'about.lead':       { en: 'ReadMe.kit is a free GitHub profile README generator and widget studio. No code, no account: pick one of 121 templates, type your details, and paste a single line of Markdown into your GitHub profile README or Notion page.', zh: 'ReadMe.kit 是一款免费的 GitHub 个人主页 README 生成器与小组件工作室。无需代码、无需账号：从 121 款模板中挑一个，填入信息，再把一行 Markdown 粘贴到 GitHub 个人主页 README 或 Notion 页面即可。', ko: 'ReadMe.kit은 무료 GitHub 프로필 README 제너레이터이자 위젯 스튜디오입니다. 코드도 계정도 필요 없습니다. 121개 템플릿 중 하나를 골라 정보를 넣고, Markdown 한 줄을 GitHub 프로필 README나 Notion 페이지에 붙여넣으면 끝입니다.' },
    'about.f1t':        { en: '121 free templates', zh: '121 款免费模板', ko: '121개 무료 템플릿' },
    'about.f1d':        { en: 'Stats cards, tech badges, MBTI badges, banners, link hubs and more — every widget and theme is unlocked and free, supported only by ads.', zh: '数据卡、技术徽章、MBTI 徽章、横幅、链接中心等——所有小组件与主题全部免费开放，仅靠广告维持运营。', ko: '스탯 카드, 기술 배지, MBTI 배지, 배너, 링크 허브까지 — 모든 위젯과 테마가 무료이며 광고로만 운영됩니다.' },
    'about.f2t':        { en: 'Real SVGs, not screenshots', zh: '真正的 SVG，而不是截图', ko: '스크린샷이 아닌 진짜 SVG' },
    'about.f2d':        { en: 'Every widget is generated by our own edge function as a crisp SVG — retina-sharp and works in light or dark mode of GitHub.', zh: '每个小组件都由我们自己的边缘函数实时生成矢量 SVG——视网膜屏清晰锐利，明暗模式都好看。', ko: '모든 위젯은 자체 함수가 벡터 SVG로 바로 생성합니다 — 레티나 화면에서도 선명하고 GitHub 라이트·다크 모드 모두에서 잘 보입니다.' },
    'about.f3t':        { en: 'Built for every language', zh: '支持多语言', ko: '다국어 지원' },
    'about.f3d':        { en: 'English, Chinese and Korean scripts render cleanly inside the SVG. Switch the interface language from the top bar at any time.', zh: 'SVG 内的英文、中文与韩文都能清晰渲染，界面语言可随时在顶部切换。', ko: 'SVG 안에서 영문·중문·한글이 모두 깔끔하게 렌더링되며, 화면 언어는 상단에서 언제든 바꿀 수 있습니다.' },
    'about.f4t':        { en: 'Free forever', zh: '永久免费', ko: '영구 무료' },
    'about.f4d':        { en: 'No paywall, no subscription, no account. ReadMe.kit is supported by a few Google AdSense slots and a tiny credit badge on the generated widget.', zh: '没有付费墙、订阅或账号。ReadMe.kit 由少量 Google AdSense 广告位和生成的小组件底部的小署名维持。', ko: '유료 결제, 구독, 계정이 없습니다. ReadMe.kit은 소수의 Google AdSense 광고와 생성된 위젯 하단의 작은 크레딧 배지로 운영됩니다.' },
    'about.contact':    { en: 'Questions, bug reports or feature ideas? Email us at', zh: '问题、Bug 反馈或功能建议？请联系', ko: '문의, 버그 제보, 기능 제안:' },
    'about.how':        { en: 'How to embed in GitHub', zh: '如何嵌入 GitHub', ko: 'GitHub에 붙이는 방법' },
    'about.howd':       { en: 'Create a repository named after your username, add a README.md, open ReadMe.kit Builder, pick a widget and press “Copy Markdown”, then paste. GitHub caches images, so changes can take a few minutes to appear.', zh: '创建与你用户名同名的仓库并添加 README.md，打开 ReadMe.kit 生成器，选好小组件后点“复制 Markdown”并粘贴即可。GitHub 会缓存图片，更新可能需要几分钟才显示。', ko: '사용자명과 같은 이름의 저장소를 만들고 README.md를 추가한 뒤, ReadMe.kit 빌더에서 위젯을 고르고 “Markdown 복사”를 눌러 붙여넣으세요. GitHub이 이미지를 캐시하므로 변경이 보이기까지 몇 분 걸릴 수 있습니다.' },
    'privacy.title':    { en: 'Privacy Policy', zh: '隐私政策', ko: '개인정보처리방침' },
    'privacy.updated':  { en: 'Last updated: December 25, 2026', zh: '最近更新：2026年12月25日', ko: '최종 수정: 2026년 12월 25일' },
    'terms.title':      { en: 'Terms of Use', zh: '使用条款', ko: '이용약관' },
    'terms.updated':    { en: 'Last updated: December 25, 2026', zh: '最近更新：2026年12月25日', ko: '최종 수정: 2026년 12월 25일' },

    /* ───────────── document titles ───────────── */
    'doctitle.index':   { en: 'GitHub Profile README Generator & Widget Studio — ReadMe.kit', zh: 'GitHub 个人主页 README 生成器与小组件工作室 — ReadMe.kit', ko: 'GitHub 프로필 README 생성기 & 위젯 스튜디오 — ReadMe.kit' },
    'doctitle.gallery': { en: 'Widget Gallery — 121 Free GitHub Profile README Templates | ReadMe.kit', zh: '小组件模板库 — 121 款免费 GitHub 个人主页 README 模板 | ReadMe.kit', ko: '위젯 갤러리 — 무료 GitHub 프로필 README 템플릿 121종 | ReadMe.kit' },
    'doctitle.builder': { en: 'Widget Studio — GitHub Profile README Builder | ReadMe.kit', zh: '小组件工作室 — GitHub 个人主页 README 生成器 | ReadMe.kit', ko: '위젯 스튜디오 — GitHub 프로필 README 빌더 | ReadMe.kit' },
    'doctitle.about':   { en: 'About — ReadMe.kit · Free GitHub Profile README Generator', zh: '关于 — ReadMe.kit · 免费的 GitHub 个人主页 README 生成器', ko: '소개 — ReadMe.kit · 무료 GitHub 프로필 README 생성기' },
    'doctitle.privacy': { en: 'Privacy Policy — ReadMe.kit', zh: '隐私政策 — ReadMe.kit', ko: '개인정보처리방침 — ReadMe.kit' },
    'doctitle.terms':   { en: 'Terms of Use — ReadMe.kit', zh: '使用条款 — ReadMe.kit', ko: '이용약관 — ReadMe.kit' },
  };

  const LANGS = ['en', 'zh', 'ko'];
  let lang = 'ko';
  try { lang = localStorage.getItem('rmk-lang') || 'ko'; } catch (e) { /* ignore */ }
  if (!LANGS.includes(lang)) lang = 'ko';

  function t(key, vars) {
    const row = DICT[key];
    let s = row ? (row[lang] || row.en) : key;
    if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  }

  function apply(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      const v = t(k);
      if (v !== k) el.textContent = v;
    });
    scope.querySelectorAll('[data-i18n-ph]').forEach(el => el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))));
    scope.querySelectorAll('[data-i18n-title]').forEach(el => el.setAttribute('title', t(el.getAttribute('data-i18n-title'))));
    scope.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))));
    scope.querySelectorAll('[data-i18n-doctitle]').forEach(el => {
      const k = el.getAttribute('data-i18n-doctitle');
      const v = t(k);
      if (v !== k) document.title = v;
    });
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : lang === 'ko' ? 'ko' : 'en');
    document.querySelectorAll('[data-lang-btn]').forEach(b => {
      const on = b.getAttribute('data-lang-btn') === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function setLang(next) {
    if (!LANGS.includes(next)) return;
    lang = next;
    try { localStorage.setItem('rmk-lang', lang); } catch (e) { /* ignore */ }
    apply(document);
    document.dispatchEvent(new CustomEvent('rmk:lang', { detail: { lang } }));
  }

  function init() {
    apply(document);
    document.querySelectorAll('[data-lang-btn]').forEach(b => {
      b.addEventListener('click', () => setLang(b.getAttribute('data-lang-btn')));
    });
  }

  document.addEventListener('DOMContentLoaded', init);

  window.RKI18N = {
    t, apply, setLang, init,
    get lang() { return lang; },
    get langs() { return LANGS; },
    tplTitle: (tpl) => (tpl && tpl.title && typeof tpl.title === 'object') ? (tpl.title[lang] || tpl.title.en) : (tpl && tpl.title) || '',
    tplDesc: (tpl) => (tpl && tpl.desc && typeof tpl.desc === 'object') ? (tpl.desc[lang] || tpl.desc.en) : (tpl && tpl.desc) || '',
  };
})();
