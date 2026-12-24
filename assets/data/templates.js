/* ═══════════════════════════════════════════════════════════════════
   ReadMe.kit — templates.js  (Single Source of Truth)
   121 templates · 9 categories · EN / ZH / KO copy
   Every template owns a complete `blocks` definition so the builder
   preview (= /api/widget SVG) always matches the gallery card.
   ═══════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const WIDGET_TYPES = ['stats', 'tech', 'profile', 'links', 'banner', 'creative', 'sticker', 'vibe', 'identity'];

  /* ── block factories ── */
  const avatar  = (emoji) => ({ id: 'b1', type: 'avatar', data: { emoji: emoji || '🧑‍💻' } });
  const name    = (n, role, handle) => ({ id: 'b2', type: 'name', data: { name: n || 'Your Name', role: role == null ? 'Developer' : role, handle: handle == null ? '@yourhandle' : handle } });
  const bio     = (text) => ({ id: 'b3', type: 'bio', data: { text: text || 'Building things with code ✨' } });
  const stats   = (labels) => {
    const L = labels || ['Stars', 'Repos', 'Active'];
    const V = ['2.8k', '142', '98%', '64', '12'];
    return { id: 'b4', type: 'stats', data: { items: L.map((label, i) => ({ label, val: V[i] || '0' })) } };
  };
  const badge   = (data) => ({ id: 'b5', type: 'badge', data: Object.assign({ type: 'tech', techs: ['React', 'TypeScript', 'Node.js'] }, data) });
  const links   = (types) => ({
    id: 'b6', type: 'links',
    data: { items: (types || ['github', 'blog', 'email']).map(type => ({ type, url: '' })) },
  });
  const divider = () => ({ id: 'b7', type: 'divider', data: {} });
  const streak  = () => ({ id: 'b8', type: 'streak', data: { current: '42', longest: '87', total: '1,247' } });
  const banner  = (theme, cfg) => {
    const map = { 'banner-wave-pink': ['wave', 'ED93B1'], 'banner-wave-blue': ['wave', '4285F4'], 'banner-slice-gradient': ['slice', '9B8FE8'], 'banner-egg': ['egg', 'ED93B1'], 'banner-cylinder': ['cylinder', '7EC8E3'], 'banner-shark': ['shark', 'AAAAAA'] };
    const [type, color] = map[theme] || ['wave', 'ED93B1'];
    return { id: 'b1', type: 'banner', data: { bannerType: type, text: cfg.text || 'Hi! Welcome!', color, height: String(cfg.height || 160) } };
  };
  const typing  = (text) => ({ id: 'b1', type: 'typing', data: { lines: text || "I'm a Developer;I love Open Source", color: '61DAFB', size: '22' } });
  const sticker = (shape, bg, font, text) => ({ id: 'b1', type: 'sticker', data: { shape: shape || 'oval', bg: bg || 'white', font: font || 'sans', text: text || '모하세요?' } });

  /* ── identity helpers ── */
  const ID_MBTI = {
    ENFP: ['#00C9A7', 'Campaigner', '활기찬 운동가형. NF 계열 민트 그린 배지', '热情洋溢的竞选者型，NF 系列薄荷绿徽章。', 'Energetic Campaigner. NF family mint badge.'],
    INTJ: ['#483D8B', 'Architect', '전략가형. NT 계열 딥 퍼플 배지', '深谋远虑的建筑师型，NT 系列深紫徽章。', 'Strategic Architect. NT family deep violet badge.'],
    INFJ: ['#2E8B57', 'Advocate', '통찰력 있는 내향형 감성인. NF 계열 배지', '富有洞察力的提倡者型，NF 系列徽章。', 'Insightful Advocate. NF family badge.'],
    ENTP: ['#7B68EE', 'Debater', '논쟁형 혁신가. NT 계열 퍼플 배지', '大胆创新的辩论家型，NT 系列紫色徽章。', 'Bold Debater. NT family violet badge.'],
    INFP: ['#3CB371', 'Mediator', '잔잔한 열정의 중재자형. NF 계열 배지', '温柔有热情的中介者型，NF 系列徽章。', 'Quietly passionate Mediator. NF family badge.'],
    ENTJ: ['#6A5ACD', 'Commander', '대담한 통솔자형. NT 계열 배지', '果敢的指挥官型，NT 系列徽章。', 'Bold Commander. NT family badge.'],
    INTP: ['#9370DB', 'Logician', '아이디어 뱅크 논리술사형. NT 계열 배지', '脑洞无限逻辑学家型，NT 系列徽章。', 'Idea-machine Logician. NT family badge.'],
  };
  const ID_STATUS = [
    ['coding', '🟢', 'Coding', '#34A853', 'green', '지금 코딩 중임을 알리는 상태 배지', '“正在写代码”的状态徽章', 'Now coding status badge.'],
    ['focus', '🎧', 'Deep Focus', '#7B68EE', 'purple', '방해 금지 모드. 집중 상태 배지', '勿扰模式，深度专注状态徽章', 'Do-not-disturb deep focus badge.'],
    ['coffee', '☕', 'Coffee Break', '#8B5A2B', 'brown', '잠깐 쉬는 중. 개발자 감성 배지', '小憩片刻的咖啡时间徽章', 'Taking a short coffee break.'],
    ['night', '🌙', 'Night Shift', '#2D1F42', 'dark', '밤새 코딩하는 개발자 배지', '通宵写代码的夜班徽章', 'Coding through the night.'],
    ['debug', '🐛', 'Debugging', '#EA4335', 'red', '버그와 싸우는 중. 공감 100% 배지', '与 Bug 战斗中的共情徽章', 'Fighting bugs right now.'],
    ['ship', '🚀', 'Shipping', '#FF8C00', 'orange', '배포 직전 긴장감. 개발자 배지', '上线前的紧张与兴奋徽章', 'About to ship something.'],
    ['review', '📝', 'Code Review', '#4285F4', 'blue', '코드 리뷰 중. PR 오픈 상태 배지', '正在 Review PR 的状态徽章', 'Reviewing a pull request.'],
    ['afk', '💤', 'AFK', '#64748B', 'gray', '자리 비움. 잠시 없는 상태 배지', '暂时离开的状态徽章', 'Away from keyboard.'],
  ];
  const ID_ROLE = [
    ['frontend', '🌐', 'Frontend Dev', '#4285F4', 'blue', '브라우저를 주무르는 프론트 개발자 배지', '掌控浏览器的前端开发者徽章', 'Frontend developer badge.'],
    ['backend', '⚙️', 'Backend Dev', '#34A853', 'green', '서버와 DB를 다루는 백엔드 개발자 배지', '与服务器和数据库打交道的后端徽章', 'Backend developer badge.'],
    ['fullstack', '💫', 'Full Stack Dev', '#7B68EE', 'purple', '전방위 개발자. 뭐든 됩니다 배지', '全栈全能开发者徽章', 'Full stack developer badge.'],
    ['designer', '🎨', 'UX Designer', '#ED93B1', 'pink', '사용자 경험을 설계하는 디자이너 배지', '设计用户体验的设计师徽章', 'UX designer badge.'],
    ['devops', '🔧', 'DevOps Eng.', '#FF8C00', 'orange', 'CI/CD 파이프라인 인프라 엔지니어 배지', 'CI/CD 与基础设施工程师徽章', 'DevOps engineer badge.'],
    ['ml', '🤖', 'ML Engineer', '#EA4335', 'red', 'AI·ML 모델을 학습시키는 엔지니어 배지', '训练 AI·ML 模型的工程师徽章', 'ML engineer badge.'],
    ['mobile', '📱', 'Mobile Dev', '#00B4CC', 'teal', 'iOS / Android 모바일 개발자 배지', 'iOS / Android 移动开发者徽章', 'Mobile developer badge.'],
    ['security', '🛡️', 'Security Eng.', '#2D1F42', 'dark', '보안 취약점을 찾는 시큐리티 엔지니어 배지', '寻找安全漏洞的安全工程师徽章', 'Security engineer badge.'],
  ];
  const ID_VIBE = [
    ['nightowl', '🦉', 'Night Owl', '#1A1A2E', 'dark', '자정 이후에 더 예리해지는 개발자 배지', '午夜之后更敏锐的夜猫子徽章', 'Sharper after midnight.'],
    ['remote', '🏡', 'Remote Worker', '#00C9A7', 'green', '집이 곧 사무실. 원격 근무 개발자 배지', '家就是办公室的远程开发者徽章', 'Home is the office.'],
    ['opensource', '❤️', 'Open Source', '#FF8C00', 'orange', '오픈 소스로 세상을 바꾸는 개발자 배지', '用开源改变世界的开发者徽章', 'Changing the world with open source.'],
    ['coffee', '☕', 'Coffee Addict', '#8B5A2B', 'brown', '커피가 곧 연료. 개발자 라이프 배지', '咖啡即燃料的开发者生活徽章', 'Coffee is fuel.'],
    ['darkmode', '🌑', 'Dark Mode Only', '#000000', 'dark2', '라이트 모드는 없다. 다크 전도사 배지', '没有浅色模式，暗黑模式传教士徽章', 'Light mode? Never heard of it.'],
    ['keyboard', '⌨️', 'Keyboard Warrior', '#64748B', 'slate', '마우스 없이도 살 수 있는 개발자 배지', '不用鼠标也能活的键盘侠徽章', 'Survives without a mouse.'],
    ['git', '🌿', 'Git Addict', '#F05032', 'gray', '하루에 커밋 10번. Git 없이 못 사는 배지', '一天提交十次的 Git 成瘾徽章', 'Ten commits a day.'],
  ];
  const ID_MBTI_NICK_FALLBACK = { ENFP: 'Campaigner', INTJ: 'Architect', INFJ: 'Advocate', ENTP: 'Debater', INFP: 'Mediator', ENTJ: 'Commander', INTP: 'Logician' };

  /* ── registry ── */
  const T = [];
  const add = (id, type, theme, accentColor, en, ko, zh, dEn, dKo, dZh, extra) => {
    T.push(Object.assign({
      id, type, theme, accentColor,
      title: { en, ko, zh },
      desc: { en: dEn, ko: dKo, zh: dZh },
    }, extra || {}));
  };

  /* ══ STATS (16 + mix) ═══════════════════════════════════════ */
  add('stats-01', 'stats', 'cotton-candy', '#ED93B1', 'Cotton Candy Stats', '코튼 캔디 스탯', '棉花糖统计卡',
    'Pink glassmorphism stats card — the most loved style.', '핑크 글래스모피즘 — 가장 인기 있는 스타일', '粉色玻璃拟态统计卡片，最受欢迎的经典款。', { badge: 'NEW', featured: true });
  add('stats-02', 'stats', 'lavender-sky', '#9B8FE8', 'Lavender Sky', '라벤더 스카이', '薰衣草天空',
    'Lavender → sky gradient full card.', '라벤더→스카이 그라디언트 풀 카드', '薰衣草到天空蓝的渐变全幅卡片。', { featured: true });
  add('stats-03', 'stats', 'cream-glass', '#D4A017', 'Cream Glass', '크림 글래스', '奶油玻璃',
    'Warm cream-amber glassmorphism.', '웜 크림 앰버 글래스모피즘', '温暖奶油琥珀色玻璃拟态。');
  add('stats-04', 'stats', 'aqua-veil', '#7EC8E3', 'Aqua Veil', '아쿠아 베일', '碧水薄纱',
    'Deep teal dark glass with a cyan accent.', '딥 틸 다크 글래스, 시안 액센트', '深青暗色玻璃，青色点缀。');
  add('stats-05', 'stats', 'dark-candy', '#ED93B1', 'Dark Candy', '다크 캔디', '暗夜糖果',
    'Neon candy colors popping on a dark card.', '다크 배경에 네온 캔디 컬러 팝', '深色背景上跳跃的霓虹糖果色。', { badge: 'HOT', featured: true });
  add('stats-06', 'stats', 'plum-night', '#9B8FE8', 'Plum Night', '플럼 나이트', '梅子之夜',
    'Deep plum velvet glass with a violet sheen.', '딥 플럼 벨벳 글래스, 보라 쉰', '深梅子色天鹅绒玻璃，带紫色光泽。');
  add('stats-07', 'stats', 'dusk-purple', '#C84B9E', 'Dusk Purple', '더스크 퍼플', '暮色紫霞',
    'Sunset orange → purple gradient.', '황혼 오렌지→보라 그라디언트', '黄昏橙到紫色的渐变。');
  add('stats-08', 'stats', 'neu-candy', '#ED93B1', 'Neu Candy', '뉴 캔디', '新拟态糖果',
    'Neumorphic candy light with soft shadows.', '뉴모피즘 캔디 라이트 — 소프트 섀도우', '浅色新拟态糖果风，柔和阴影。');
  add('stats-09', 'stats', 'neu-rose', '#E05580', 'Neu Rose', '뉴 로즈', '新拟态玫瑰',
    'Neumorphism on a rose-pink base.', '뉴모피즘 로즈 핑크 베이스', '玫瑰粉底色的新拟态风格。');
  add('stats-10', 'stats', 'candy-burst', '#9B8FE8', 'Candy Burst', '캔디 버스트', '糖果爆裂',
    'Rainbow gradient border around a clean card.', '레인보우 애니메이팅 그라디언트 테두리', '糖果渐变描边的清爽卡片。', { badge: 'HOT' });
  add('stats-11', 'stats', 'glass-neon', '#9B8FE8', 'Glass Neon', '글래스 네온', '霓虹玻璃',
    'Neon glow + glassmorphism combo.', '네온 글로우 + 글래스모피즘 조합 카드', '霓虹光晕与玻璃拟态的组合卡片。', { badge: 'NEW' });
  add('stats-12', 'stats', 'aurora', '#7EC8E3', 'Aurora', '오로라', '极光',
    'Full aurora gradient card.', '오로라 그라디언트 풀 카드', '极光渐变全幅卡片。', { badge: 'NEW' });
  add('stats-13', 'stats', 'mono-border', '#08080F', 'Mono Border', '모노 보더', '单色描边',
    'Bold black-and-white border, type-first card.', '흑백 굵은 테두리, 타이포 중심 카드', '黑白粗描边，以字体为主的卡片。');

  /* ══ TECH BADGES (10 + mix) ══════════════════════════════════ */
  const TECH = [
    ['tech-01', 'badge-minimal', '#08080F', 'Minimal', '미니멀', '极简', 'Borderless type with an underline focus.', '테두리만, 밑줄 텍스트 포커스 스타일', '仅描边，下划线文字焦点风格。', ['React', 'TypeScript', 'Node.js']],
    ['tech-02', 'badge-glass', '#4285F4', 'Glass Badge', '글래스 배지', '玻璃徽章', 'Frosted-glass pill badges.', '프로스티드 글래스 필 배지', '磨砂玻璃胶囊徽章。', ['React', 'TypeScript', 'Node.js']],
    ['tech-03', 'badge-soft', '#ED93B1', 'Soft Colors', '소프트 컬러', '柔和色彩', 'Soft pastel cycle across categories.', '카테고리별 소프트 파스텔 사이클', '按分类循环的柔和马卡龙色。', ['React', 'TypeScript', 'Node.js', 'Python', 'Go']],
    ['tech-04', 'badge-pastel', '#9B8FE8', 'Pastel Burst', '파스텔 버스트', '粉彩爆裂', 'A unique pastel gradient for every badge.', '각 배지마다 고유한 파스텔 그라디언트', '每枚徽章都有专属粉彩渐变。', ['React', 'TypeScript', 'Node.js', 'Python', 'Docker'], 'NEW'],
    ['tech-05', 'badge-dark-pro', '#A0D0FF', 'Dark Pro', '다크 프로', '暗黑专业', 'Code-editor style dark badges.', '코드 에디터 스타일 다크 배지', '代码编辑器风格暗色徽章。', ['React', 'TypeScript', 'Node.js']],
    ['tech-06', 'badge-stack-heavy', '#08080F', 'Stack Heavy', '스택 헤비', '重磅堆栈', 'Big, bold black-and-white inverted badges.', '크고 굵은 흑백 반전 배지', '大号粗体黑白反色徽章。', ['React', 'TypeScript', 'Node.js']],
    ['tech-07', 'badge-clean', '#08080F', 'Clean', '클린', '纯净', 'White card badges with a subtle shadow.', '화이트 카드 배지, 미세 섀도우 호버', '白色卡片徽章，细腻阴影。', ['React', 'TypeScript', 'Node.js']],
    ['tech-08', 'badge-cloud', '#7EC8E3', 'Cloud Bubble', '클라우드 버블', '云朵气泡', 'Soft cloud bubble badges.', '부드러운 클라우드 버블 배지', '柔软云朵气泡徽章。', ['React', 'TypeScript', 'Node.js']],
    ['tech-09', 'badge-frontend', '#61DAFB', 'Frontend Pack', '프론트엔드 팩', '前端套装', 'Color palette tuned for React / Vue / Next.', 'React / Vue / Next 전용 컬러 팔레트', '为 React / Vue / Next 调校的配色。', ['React', 'TypeScript', 'Next.js', 'Figma']],
    ['tech-10', 'badge-backend', '#34A853', 'Backend Pack', '백엔드 팩', '后端套装', 'Green / grey palette for servers and DBs.', '서버/DB 전용 그린/그레이 팔레트', '服务器与数据库专用绿色/灰色配色。', ['Node.js', 'Go', 'PostgreSQL', 'Docker', 'AWS']],
  ];
  TECH.forEach(([id, theme, accent, en, ko, zh, dEn, dKo, dZh, stack, badge]) =>
    add(id, 'tech', theme, accent, en, ko, zh, dEn, dKo, dZh, { config: { stack }, badge: badge || null }));

  /* ══ PROFILE (10 + mix-02) ═══════════════════════════════════ */
  const PROF = [
    ['profile-01', 'profile-minimal', '#08080F', 'Minimal', '미니멀', '极简', 'Emoji + name + handle only. Ultra-minimal.', '이모지 + 이름 + 핸들만, 초미니멀 센터 정렬', '只有表情、名字和账号，极简风。'],
    ['profile-02', 'profile-dark-hero', '#9B8FE8', 'Dark Hero', '다크 히어로', '暗黑英雄', 'Dramatic dark card with a gradient glow.', '다크 드라마틱, 그라디언트 네임 글로우', '戏剧感暗色卡片，渐变光晕。', 'HOT', true],
    ['profile-03', 'profile-soft', '#ED93B1', 'Soft Hero', '소프트 히어로', '柔和主角', 'Soft pink glass with a warm mood.', '소프트 핑크 글래스, 따뜻한 분위기', '柔和粉色玻璃，温暖氛围。'],
    ['profile-04', 'profile-character', '#ED93B1', 'Character', '캐릭터', '角色卡', 'Big emoji, dashed border, fun style.', '빅 이모지, 점선 테두리, 펀 스타일', '大表情、虚线描边，趣味风格。'],
    ['profile-05', 'profile-obsidian', '#FFFFFF', 'Obsidian', '옵시디언', '黑曜石', 'Pure black, high contrast, luxury feel.', '퓨어 블랙, 하이 콘트라스트, 럭셔리', '纯黑高对比，奢华质感。', 'NEW'],
    ['profile-06', 'profile-glass-grid', '#4285F4', 'Glass Grid', '글래스 그리드', '玻璃网格', 'Glass card built on a subtle grid.', '그리드 투 컬럼 레이아웃 글래스', '带网格底纹的玻璃卡片。'],
    ['profile-07', 'profile-interactive', '#9B8FE8', 'Interactive', '인터랙티브', '互动', 'Shimmering accent border.', '호버 시 레인보우 보더 시머 애니메이션', '带流光描边的互动卡片。'],
    ['profile-08', 'profile-portfolio', '#4285F4', 'Portfolio', '포트폴리오', '作品集', 'LinkedIn-style horizontal profile card.', '링크드인 스타일 수평 레이아웃', 'LinkedIn 风格横向资料卡。'],
    ['profile-09', 'profile-simple-dark', '#AAAAAA', 'Simple Dark', '심플 다크', '简约暗黑', 'Simple dark, low-saturation minimal.', '심플 다크, 낮은 채도 미니멀', '低饱和度的简约暗色。'],
    ['profile-10', 'mbti-status', '#9B8FE8', 'MBTI & Mood', 'MBTI & 무드', 'MBTI 与心情', 'Developer MBTI and today’s status badges.', '개발자 MBTI 및 오늘의 상태 표현 뱃지', '开发者 MBTI 与今日状态徽章。', 'NEW'],
  ];
  PROF.forEach(([id, theme, accent, en, ko, zh, dEn, dKo, dZh, badge, featured]) =>
    add(id, 'profile', theme, accent, en, ko, zh, dEn, dKo, dZh, { badge: badge || null, featured: !!featured }));

  add('mix-01', 'stats', 'dev-card', '#7EC8E3', 'Dev Card', '데브 카드', '开发者卡片',
    'All-in-one developer card with a colour top stripe.', '올인원 개발자 카드, 상단 컬러 스트라이프', '带顶部彩色条纹的一站式开发者卡片。', { badge: 'NEW', config: { stats: ['Stars', 'Repos', 'Active'] } });
  add('mix-02', 'profile', 'designer', '#FF9A9E', 'Designer', '디자이너', '设计师',
    'Rose-pink → sky-blue dream gradient.', '로즈 핑크→스카이 블루 드림 그라디언트', '玫瑰粉到天蓝的梦幻渐变。');
  add('mix-03', 'stats', 'engineer', '#34A853', 'Engineer', '엔지니어', '工程师',
    'Terminal green, code-editor vibes.', '터미널 그린, 코드 에디터 감성', '终端绿，代码编辑器氛围。', { config: { stats: ['Stars', 'Repos', 'Active'] } });
  add('mix-04', 'tech', 'creator', '#FF006E', 'Creator', '크리에이터', '创作者',
    'Vivid pink border, multi-colour stack.', '애니메이팅 레인보우 테두리, 멀티 컬러', '亮粉描边，多彩技术栈。', { badge: 'HOT', config: { stack: ['React', 'Figma', 'Node.js', 'Python', 'Swift'] } });
  add('mix-05', 'stats', 'tech-light', '#4285F4', 'Tech Light', '테크 라이트', '科技浅色',
    'Light tech card with a blue accent.', '블루 액센트 라이트 테크 카드', '蓝色点缀的浅色科技卡片。', { config: { stats: ['Stars', 'Repos', 'Active'] } });
  add('mix-06', 'stats', 'tech-dark', '#4285F4', 'Tech Dark', '테크 다크', '科技暗色',
    'Navy dark with a blue glow.', '네이비 다크 + 블루 글로우', '海军蓝暗色配蓝色光晕。', { config: { stats: ['Stars', 'Repos', 'Active'] } });
  add('mix-07', 'tech', 'tech-soft', '#6366F1', 'Tech Soft', '테크 소프트', '柔光科技',
    'Indigo + emerald soft pastel combo.', '인디고+에메랄드 소프트 파스텔 콤비', '靛蓝与翡翠绿的柔和粉彩组合。', { config: { stack: ['React', 'TypeScript', 'Node.js', 'Docker'] } });
  add('mix-08', 'stats', 'stats-lite', '#4285F4', 'Stats Lite', '스탯 라이트', '轻量统计',
    'Compact lightweight stats card.', '경량 컴팩트 스탯 카드', '轻巧紧凑的统计卡片。', { config: { stats: ['Stars', 'Repos', 'Active'] } });
  add('mix-09', 'stats', 'dark-lite', '#AAAAAA', 'Dark Lite', '다크 라이트', '轻量暗黑',
    'Compact lightweight dark card.', '경량 다크 컴팩트 카드', '轻巧紧凑的暗色卡片。', { config: { stats: ['Stars', 'Repos', 'Active'] } });

  /* ══ LINKS (10) ══════════════════════════════════════════════ */
  const LINKS = [
    ['links-01', 'links-pill-row', '#4285F4', 'Pill Row', '필 로우', '胶囊横排', 'Rounded pill buttons in a row.', '한 줄 가로 배열 라운드 필 버튼', '一行排列的圆角胶囊按钮。', ['github', 'blog', 'email'], 'NEW'],
    ['links-02', 'links-glass-card', '#ED93B1', 'Glass Card', '글래스 카드', '玻璃卡片', 'Buttons in a glassmorphism card.', '글래스모피즘 카드 안 그리드 버튼', '玻璃拟态卡片内的按钮网格。', ['github', 'blog', 'email', 'linkedin']],
    ['links-03', 'links-dark-row', '#7EC8E3', 'Dark Row', '다크 로우', '暗色横排', 'Simple icon + text rows on dark.', '다크 배경 심플 아이콘+텍스트 행', '深色背景上的简洁图标文字行。', ['github', 'blog', 'linkedin', 'twitter']],
    ['links-04', 'links-icon-grid', '#9B8FE8', 'Icon Grid', '아이콘 그리드', '图标网格', 'Icon-first 2×N grid layout.', '아이콘 중심 2×N 그리드 레이아웃', '以图标为主的网格布局。', ['github', 'blog', 'email', 'linkedin', 'twitter', 'youtube']],
    ['links-05', 'links-minimal-list', '#08080F', 'Minimal List', '미니멀 리스트', '极简列表', 'Clean text-only list.', '텍스트 전용 깔끔한 목록형', '纯文字的清爽列表。', ['github', 'blog', 'email']],
    ['links-06', 'links-gradient-btns', '#FF006E', 'Gradient Btns', '그라디언트 버튼', '渐变按钮', 'Brand gradient on every button.', '각 버튼마다 브랜드 그라디언트 적용', '每个按钮都带品牌渐变色。', ['github', 'blog', 'email', 'kakao'], 'HOT'],
    ['links-07', 'links-bordered', '#4285F4', 'Bordered', '보더드', '描边按钮', 'Outline-first buttons with accent border.', '테두리 강조, 호버 시 채워지는 버튼', '强调描边的按钮。', ['github', 'blog', 'linkedin']],
    ['links-08', 'links-social-pack', '#1DA1F2', 'Social Pack', '소셜 팩', '社交套装', 'SNS brand colours applied automatically.', 'SNS 브랜드 컬러 자동 적용 패키지', '自动应用各社交平台品牌色。', ['github', 'twitter', 'instagram', 'youtube', 'twitch']],
    ['links-09', 'links-contact-card', '#34A853', 'Contact Card', '컨택트 카드', '联系卡片', 'Contact card tuned for email + chat.', '연락처 카드 스타일, 이메일+채팅 특화', '专为邮箱与聊天优化的联系卡。', ['email', 'kakao', 'discord', 'notion']],
    ['links-10', 'links-dev-hub', '#181717', 'Dev Hub', '개발자 허브', '开发者中心', 'Must-have developer link hub.', '개발자 필수 링크 허브 — 블로그+포폴+깃헙', '开发者必备链接中心——博客、作品集、GitHub。', ['github', 'blog', 'portfolio', 'npm', 'notion']],
  ];
  LINKS.forEach(([id, theme, accent, en, ko, zh, dEn, dKo, dZh, list, badge]) =>
    add(id, 'links', theme, accent, en, ko, zh, dEn, dKo, dZh, { config: { links: list }, badge: badge || null }));

  /* ══ BANNERS (6 banner + typing + 4 creative) ════════════════ */
  const BANNERS = [
    ['banner-01', 'banner', 'banner-wave-pink', '#ED93B1', 'Wave Pink', '웨이브 핑크', '粉色波浪', 'Pink wave header banner.', '핑크 웨이브 헤더', '粉色波浪页眉横幅。', 'Hi! Welcome!', 160, 'NEW', true],
    ['banner-02', 'banner', 'banner-wave-blue', '#4285F4', 'Wave Blue', '웨이브 블루', '蓝色波浪', 'Blue wave header banner.', '블루 웨이브 헤더', '蓝色波浪页眉横幅。', 'Hi! Welcome!', 160],
    ['banner-03', 'banner', 'banner-slice-gradient', '#9B8FE8', 'Slice Gradient', '슬라이스 그라디언트', '斜切渐变', 'Slice cut + gradient blend.', 'slice + gradient 조합', '斜切与渐变结合的横幅。', "Hi! I'm Dev", 160],
    ['banner-04', 'banner', 'banner-egg', '#ED93B1', 'Egg Shape', '에그 셰이프', '蛋形', 'Soft rounded egg-shape banner.', 'egg 타입 소프트 배너', '柔和圆润的蛋形横幅。', 'Hello World!', 200],
    ['banner-05', 'banner', 'banner-cylinder', '#7EC8E3', 'Cylinder', '실린더', '圆柱', '3D-feel curved cylinder banner.', 'cylinder, 3D감 곡선', '带立体弧面感的圆柱横幅。', "Let's Code!", 150],
    ['banner-06', 'banner', 'banner-shark', '#AAAAAA', 'Shark Dark', '샤크 다크', '暗黑鲨鱼', 'Dark-mode shark-fin banner.', 'shark 타입 다크모드', '暗色鲨鱼鳍横幅。', 'Full Stack Dev', 160],
    ['banner-08', 'banner', 'banner-typing', '#4285F4', 'Typing SVG', '타이핑 SVG', '打字动画', 'Animated typing headline SVG.', '애니메이팅 타이핑 텍스트', '动态打字效果标题。', "I'm a Developer;I love Open Source", 0],
  ];
  BANNERS.forEach(([id, type, theme, accent, en, ko, zh, dEn, dKo, dZh, text, height, badge, featured]) =>
    add(id, type, theme, accent, en, ko, zh, dEn, dKo, dZh, { config: { text, height }, badge: badge || null, featured: !!featured }));

  add('banner-07', 'creative', 'banner-divider-hits', '#34A853', 'Hits Counter', '히트 카운터', '访客计数', 'Profile view counter badge.', '방문자 카운터 배지', '个人主页访问计数徽章。', { badge: 'HOT' });
  add('banner-09', 'creative', 'banner-github-trophy', '#FFD700', 'GitHub Trophy', '깃허브 트로피', 'GitHub 奖杯', 'Achievement trophy shelf.', '업적 배지 모음', '成就奖杯陈列。');
  add('links-11', 'creative', 'coffee-meter', '#6F4E37', 'Today Fuel', '오늘의 연료', '今日燃料', 'Coffee / drink cups counter badge.', '오늘 마신 커피/음료 잔 수 카운터 뱃지', '今日咖啡与饮品杯数徽章。');
  add('banner-11', 'creative', 'premium-hit', '#4285F4', 'Premium Hit', '프리미엄 히트', '质感计数', 'Refined glass typography view counter.', '세련된 타이포그래피 유리 질감 카운터', '精致玻璃质感字体计数卡。', { badge: 'NEW' });

  /* ══ Y2K STICKERS (12) ═══════════════════════════════════════ */
  const STICKERS = [
    ['sticker-01', 'oval', 'white', 'serif', 'sticker-white', '#111111',
      'Ask Bubble — “모하세요?”', '타원 말풍선 · 모하세요?', '椭圆气泡 · 在吗？',
      'White oval speech bubble with a pointed tail, Y2K serif type.', '뾰족 꼬리가 달린 흰 타원 말풍선. Y2K 명조 감성', '带尖尾巴的白色椭圆气泡，Y2K 明朝体。',
      '모하세요?', 'NEW', true],
    ['sticker-02', 'heart', 'white', 'sans', 'sticker-white', '#FF85C0',
      'Heart Bubble — 아ㅏ악...', '하트 말풍선 · 미치겠다...', '爱心气泡 · 要疯了…',
      'Heart-shaped bubble for feelings that are too much.', '감정이 넘칠 때 쓰는 하트 모양 말풍선', '情绪爆棚时用的爱心气泡。',
      '아ㅏ악... 미치겠다...\n죽을 것 같아...', 'HOT', false],
    ['sticker-03', 'cloud', 'lightpink', 'sans', 'sticker-blush', '#FF85C0',
      'Cloud Bubble — 외모 check!', '구름 말풍선 · 외모 check!', '云朵气泡 · 外貌 check!',
      'Fluffy light-pink cloud bubble.', '몽글몽글 연분홍 구름 말풍선', '软绵绵的浅粉云朵气泡。',
      '외모 check!', null, false],
    ['sticker-04', 'oval', 'yellow', 'sans', 'sticker-white', '#D4A017',
      'Butter Oval — 귀여운 내가 참는다', '연노랑 타원 · 귀여운 내가 참는다', '奶油黄椭圆 · 可爱的我在忍',
      'Butter-yellow oval bubble with a gothic punchline.', '버터 연노랑 타원 말풍선, 고딕 폰트', '奶油黄椭圆气泡，黑体字。',
      '귀여운 내가 참는다', null, false],
    ['sticker-05', 'thought', 'blue', 'serif', 'sticker-white', '#5C8FC2',
      'Thought Bubble — 역시 곤란한가요?', '생각 풍선 · 역시 곤란한가요?', '思考气泡 · 果然很为难吧？',
      'Powder-blue thought bubble with trailing dots.', '작은 원 꼬리가 달린 연하늘 생각 풍선', '带小圆点尾巴的浅蓝思考气泡。',
      '역시 곤란한가요?\n당황하게 해서 죄송합니다', null, false],
    ['sticker-06', 'ribbon', 'pink', 'sans', 'sticker-white', '#FF85C0',
      'Hot Pink Ribbon — 줏대있게 살자', '핫핑크 리본 · 줏대있게 살자', '亮粉缎带 · 活出主见',
      'Hot-pink ribbon banner with folded tails.', '접힌 꼬리가 있는 핫핑크 리본 배너', '带折叠尾巴的亮粉缎带横幅。',
      '줏대있게 살자', 'NEW', false],
    ['sticker-07', 'box', 'black', 'sans', 'sticker-white', '#111111',
      'Black Box — 사랑한다고', '블랙 네모 · 사랑한다고', '黑色方框 · 只能说爱你',
      'Solid black box with white type, bold and moody.', '반전된 솔리드 블랙 네모, 굵은 흰 글씨', '反色纯黑方框配白色粗字。',
      '사랑한다고\n말할수밖에...', null, false],
    ['sticker-08', 'barcode', 'white', 'mono', 'sticker-ivory', '#2F6FDB',
      'Barcode Label — 자두 자두 졸려 [국산]', '바코드 라벨 · 자두 자두 졸려 [국산]', '条形码标签 · 李子李子 好困 [国产]',
      'Product-label sticker: text, barcode stripes and code number.', '상단 문구 + 바코드 줄무늬 + 코드 숫자 라벨 스티커', '上方文案、条形码与编号的产品标签贴纸。',
      '자두 자두 졸려 [국산]', 'NEW', false],
    ['sticker-09', 'oval', 'white', 'serif', 'sticker-white', '#111111',
      'Love Oval — 이 사람을 사랑해', '타원 말풍선 · 이 사람을 사랑해', '椭圆气泡 · 我爱这个人',
      'Tall white oval bubble for a quiet confession.', '조용한 고백을 담은 흰 타원 말풍선', '装着安静告白的白色椭圆气泡。',
      '이 사람을 사랑해', null, false],
    ['sticker-10', 'box', 'yellow', 'sans', 'sticker-white', '#D4A017',
      'Butter Box — 피할수없다면', '연노랑 네모 · 피할수없다면', '奶油黄方框 · 既然躲不过',
      'Yellow box sticker with a thick black border.', '굵은 검정 테두리의 연노랑 네모 스티커', '粗黑描边的奶油黄方框贴纸。',
      '피할수없다면\n즐입니당', null, false],
    ['sticker-11', 'thought', 'white', 'serif', 'sticker-ivory', '#111111',
      'Sleepy Thought — 쿨쿨다..', '생각 풍선 · 쿨쿨다..', '思考气泡 · 呼呼…',
      'White thought bubble for sleepy mumbles.', '졸린 중얼거림을 담은 흰 생각 풍선', '装着犯困嘀咕的白色思考气泡。',
      '쿨쿨다..', null, false],
    ['sticker-12', 'oval', 'lightpink', 'sans', 'sticker-white', '#FF85C0',
      'Pink Oval — ★좋은 하루 보내세요★', '연분홍 타원 · ★좋은 하루 보내세요★', '浅粉椭圆 · ★祝你有美好的一天★',
      'Light-pink oval bubble that wishes you a good day.', '좋은 하루를 비는 연분홍 타원 말풍선', '祝你有美好一天的浅粉椭圆气泡。',
      '★좋은 하루 보내세요★', null, false],
  ];
  STICKERS.forEach(([id, shape, bg, font, theme, accent, en, ko, zh, dEn, dKo, dZh, text, badge, featured]) =>
    add(id, 'sticker', theme, accent, en, ko, zh, dEn, dKo, dZh, { config: { shape, bg, font, text }, badge: badge || null, featured: !!featured }));

  /* ══ VIBE SETS (15) ══════════════════════════════════════════ */
  const VIBE_SETS = [
    ['lifestyle', 'Lifestyle', '라이프스타일', '生活方式', 'Night Owl · Coffee · Cat parent badge set.', 'Night Owl · Coffee · 고양이 집사 배지 세트', '夜猫子·咖啡·猫奴徽章套装。', ['Night Owl 🦉', 'Coffee ×3 ☕', 'Cat Parent 🐱']],
    ['career', 'Work Style', '커리어 성향', '职业风格', 'Refactor lover · Unit tests · Docs master.', 'Refactoring Lover · Unit Test · Docs Master', '重构爱好者·单元测试·文档大师。', ['Refactoring Lover', 'Unit Test 100%', 'Docs Master']],
    ['collab', 'Team Play', '협업 스타일', '协作风格', 'PR welcome · Code review · Remote-first.', 'PR Welcome · Code Review · 리모트 지향 배지', '欢迎 PR·代码评审·远程优先。', ['PR Welcome 🙏', 'Code Review Fan', 'Remote First 🏠']],
    ['humor', 'Dev Humor', '개발자 유머', '开发者幽默', 'Bug hunter · Legacy hater · Daily commit.', 'Bug Hunter · I Hate Legacy · 1일 1커밋 배지', '捉虫者·讨厌祖传代码·每日提交。', ['Bug Hunter 🐛', 'Legacy Hater 😤', 'Daily Commit 🌱']],
    ['status', 'Daily Status', '데일리 상태', '每日状态', 'Focus mode · Coffee break · Deadline soon.', '지금은 집중 모드 · 커피 브레이크 · 마감 임박', '专注模式·咖啡时间·临近截止。', ['Focus Mode 🤫', 'Coffee Break ☕', 'Deadline Soon 🔥']],
  ];
  const VIBE_STYLES = [
    ['glass', 'badge-glass', '#9B8FE8', 'Glass', 'Glass'],
    ['dark', 'badge-dark-pro', '#A0D0FF', 'Dark', 'Dark'],
    ['neu', 'badge-soft', '#ED93B1', 'Soft', 'Soft'],
  ];
  const VIBE_ACCENTS = { lifestyle: null, career: null, collab: '#34A853', humor: '#EA4335', status: '#9B8FE8' };
  VIBE_SETS.forEach(([key, en, ko, zh, dEn, dKo, dZh, stack]) => {
    VIBE_STYLES.forEach(([sk, theme, accent, skEn, skKo]) => {
      const useAccent = (key === 'humor' && sk === 'neu') ? '#FBBC05' : (key === 'career' && sk === 'neu') ? '#7EC8E3' : (VIBE_ACCENTS[key] || accent);
      add(`vibe-${key}-${sk}`, 'vibe', theme, useAccent, `${en} ${skEn}`, `${ko} ${skKo}`, `${zh} ${skEn}`,
        dEn + ` (${sk} badges)`, dKo, dZh + `（${skEn} 风格）`, { config: { stack }, badge: (sk === 'glass' && (key === 'lifestyle' || key === 'status')) ? 'NEW' : (sk === 'glass' && key === 'humor') ? 'HOT' : null });
    });
  });

  /* ══ IDENTITY (31) ═══════════════════════════════════════════ */
  Object.entries(ID_MBTI).forEach(([m, [accent, nick, dKo, dZh, dEn]]) => {
    add(`mbti-${m.toLowerCase()}`, 'identity', m === 'ENFP' || m === 'INFJ' || m === 'INFP' ? 'identity-mbti-nf' : 'identity-mbti-nt',
      accent, `MBTI — ${m}`, `MBTI — ${m}`, `MBTI — ${m}`, dEn, dKo, dZh,
      { subtype: 'mbti', mbtiType: m, badge: (m === 'ENFP' || m === 'INTJ') ? 'NEW' : null });
  });
  add('mbti-pack', 'identity', 'identity-mbti-pack', '#9B8FE8', 'MBTI Custom Pack', 'MBTI 커스텀 팩', 'MBTI 自选套装',
    'All 16 types, colour-coded automatically.', '16종 전체 선택 가능. 타입별 색상 자동 배정', '16 种类型任选，自动配色。', { subtype: 'mbti', badge: 'HOT', pack: true });

  ID_STATUS.forEach(([key, emoji, msg, color, tone, dKo, dZh, dEn], i) =>
    add(`status-${key}`, 'identity', `identity-status-${tone}`, color, `Status — ${msg}`, `상태 — ${msg}`, `状态 — ${msg}`,
      dEn, dKo, dZh, { subtype: 'status', statusEmoji: emoji, statusMsg: msg, badge: i === 0 ? 'NEW' : key === 'debug' ? 'HOT' : null }));

  ID_ROLE.forEach(([key, icon, msg, color, tone, dKo, dZh, dEn], i) =>
    add(`role-${key}`, 'identity', `identity-role-${tone}`, color, `Role — ${msg}`, `역할 — ${msg}`, `角色 — ${msg}`,
      dEn, dKo, dZh, { subtype: 'role', roleIcon: icon, roleMsg: msg, badge: key === 'fullstack' ? 'HOT' : key === 'designer' ? 'NEW' : null }));

  ID_VIBE.forEach(([key, emoji, msg, color, tone, dKo, dZh, dEn], i) =>
    add(`vibe-${key}`, 'identity', `identity-vibe-${tone}`, color, `Vibe — ${msg} ${emoji}`, `바이브 — ${msg} ${emoji}`, `气质 — ${msg} ${emoji}`,
      dEn, dKo, dZh, { subtype: 'vibe', vibeEmoji: emoji, vibeMsg: msg, badge: key === 'nightowl' ? 'NEW' : key === 'darkmode' ? 'HOT' : null }));

  /* ══ blocks per template ═════════════════════════════════════ */
  function buildBlocks(t) {
    const cfg = t.config || {};
    switch (t.type) {
      case 'stats':
        return [avatar('🧑‍💻'), name(), stats(cfg.stats), badge({ type: 'tech', techs: ['React', 'TypeScript', 'Node.js'] })];
      case 'tech':
        return [name('Your Name', 'Tech Stack', ''), badge({ type: 'tech', techs: cfg.stack || ['React', 'TypeScript', 'Node.js'] })];
      case 'vibe':
        return [name('Your Name', 'Developer Vibe', ''), badge({ type: 'tech', techs: cfg.stack || ['Night Owl 🦉'] })];
      case 'profile':
        if (t.theme === 'mbti-status') return [
          avatar('🧑‍💻'), name(), badge({ type: 'mbti', mbti: 'ENFP' }),
          badge({ type: 'status', statusEmoji: '🟢', statusMsg: 'Coding', statusColor: '#34A853' }),
          badge({ type: 'role', roleIcon: '🎨', roleMsg: 'UX Designer', roleColor: '#ED93B1' }),
        ];
        return [avatar('🧑‍💻'), name(), bio('Building amazing things with code ✨'), badge({ type: 'tech', techs: ['React', 'TypeScript', 'Node.js'] }), links(['github', 'blog'])];
      case 'links':
        return [avatar('🔗'), name('Your Name', 'Find me around the web', ''), links(cfg.links)];
      case 'banner':
        return t.theme === 'banner-typing' ? [typing(cfg.text)] : [banner(t.theme, cfg)];
      case 'sticker':
        return [sticker(cfg.shape, cfg.bg, cfg.font, cfg.text)];
      case 'creative':
        if (t.theme === 'banner-divider-hits') return [{ id: 'b1', type: 'hits', data: { username: '', repo: '', count: '1,247' } }];
        if (t.theme === 'banner-github-trophy') return [{ id: 'b1', type: 'trophy', data: { username: 'octocat' } }];
        if (t.theme === 'coffee-meter') return [{ id: 'b1', type: 'coffee', data: { cups: '2', maxCups: '4', drinkEmoji: '☕' } }];
        if (t.theme === 'premium-hit') return [{ id: 'b1', type: 'hits', data: { username: '', repo: '', count: '1,247' } }];
        return [avatar('✨')];
      case 'identity': {
        if (t.subtype === 'mbti') {
          if (t.pack) return ['ENFP', 'INTJ', 'INFJ', 'ENTP', 'INFP', 'ISTP'].map(m => badge({ type: 'mbti', mbti: m }));
          return [badge({ type: 'mbti', mbti: t.mbtiType })];
        }
        if (t.subtype === 'status') return [badge({ type: 'status', statusEmoji: t.statusEmoji, statusMsg: t.statusMsg, statusColor: t.accentColor })];
        if (t.subtype === 'role') return [badge({ type: 'role', roleIcon: t.roleIcon, roleMsg: t.roleMsg, roleColor: t.accentColor })];
        if (t.subtype === 'vibe') return [badge({ type: 'vibe', vibeEmoji: t.vibeEmoji, vibeMsg: t.vibeMsg, vibeColor: t.accentColor })];
        return [avatar('✨')];
      }
      default:
        return [avatar('✨')];
    }
  }

  /* ── normalise: stable block ids, style hint, helpers ── */
  const THEME_STYLE = {
    glass: 'glass', dark: 'dark', neu: 'neu', border: 'border', gradient: 'gradient', minimal: 'minimal',
  };
  T.forEach((t) => {
    t.blocks = (t.blocks || buildBlocks(t)).map((b, i) => Object.assign({}, b, { id: 'b' + (i + 1), data: JSON.parse(JSON.stringify(b.data || {})) }));
    t.style = t.style || THEME_STYLE[t.style] || null;
    if (!WIDGET_TYPES.includes(t.type)) t.type = 'stats';
  });

  const pick = (v, lang) => (v && typeof v === 'object') ? (v[lang] || v.en || '') : (v || '');

  window.TEMPLATES = T;
  window.TEMPLATE_REGISTRY = T;
  window.TEMPLATE_TYPES = WIDGET_TYPES;
  window.tplText = pick;
  window.getById = (id) => T.find(t => t.id === id);
  window.getByType = (type) => type === 'all' ? T : T.filter(t => t.type === type);
})();
