// 言語の切り替え、Download を押した後の案内、最下部の棒グラフ。日本語は HTML に書いた文をそのまま使い、ほかの言語だけをここに置く。
const LANGS = { ja: '日本語', en: 'English', 'zh-Hans': '简体中文', ko: '한국어' };
const TEXT = {
  en: {
    lead: 'AI, software, social media, people, music',
    'cv.iii': 'Educational Division, Interfaculty Initiative in Information Studies, The University of Tokyo',
    planned: 'planned',
    'cv.aoyama': 'School of Cultural and Creative Studies, Aoyama Gakuin University',
    'cv.yozemi': 'Yoyogi Seminar',
    pushpin: 'Pins images, files, text and audio to the desktop.',
    clippalette: 'Recalls and pastes clipboard history from the keyboard alone.',
    timeis: 'Makes chosen apps unavailable for a set time.',
    annexe: 'Commissioned 3D records of exhibitions, still walkable after they close.',
    mac14: 'macOS 14 or later',
    mac13: 'macOS 13 or later',
    after:
      '{name}: move it to Applications and open it. macOS blocks the first launch, so choose “Open Anyway” in System Settings › Privacy & Security.',
    language: 'Language',
    'pushpin.how':
      'Press the trackpad firmly while dragging to pin, click the fastener to remove. Fasteners: glass, brass tack, round pin, tape or magic. Requires Apple silicon and a Force Touch trackpad.',
    'clip.how':
      '⇧⌘V opens it beside the text cursor. ↑↓ to select, ⏎ to paste, → to preview, type to search. History stays on the Mac.',
    'timeis.shield.t': 'While restricted',
    'timeis.shield': 'Opening a restricted app shows this screen instead.',
    'timeis.schedule.t': 'Schedule',
    'timeis.schedule': 'Choose which apps to block by weekday and time.',
    'timeis.unlock.t': 'Unlock',
    'timeis.unlock': 'To use an app early, complete the step you set. Here, deep breaths.',
    'timeis.session.t': 'Session',
    'timeis.session': 'Start right away. Apps are available during breaks.',
    'timeis.messages.t': 'Messages',
    'timeis.messages': 'Read and send messages here, even while the app is restricted.',
    'timeis.ig.t': 'Instagram DMs',
    'timeis.ig': 'Opens only your DMs, without the feed.',
    'timeis.x.t': 'X DMs',
    'timeis.x': 'Reply without seeing the timeline.',
    'timeis.post.t': 'Post',
    'timeis.post': 'Opens only the screen for posting to X.',
    'timeis.home.t': 'Records',
    'timeis.home': 'Keeps time saved and time spent in each app.',
    'annexe.how': 'Drag to look around, click the floor or a work to move.',
    'annexe.real':
      'A computer-generated demo space. The works and the artist are fictional. Actual projects are built from photographs of the exhibition.',
  },
  'zh-Hans': {
    lead: 'AI、开发、社交媒体、人、音乐',
    'cv.iii': '东京大学研究生院 情报学环 教育部',
    planned: '预定',
    'cv.aoyama': '青山学院大学 综合文化政策学部',
    'cv.yozemi': '代代木 Seminar（升学补习学校）',
    pushpin: '把图片、文件、文字和音频钉在桌面上。',
    clippalette: '只用键盘调出复制历史并粘贴。',
    timeis: '让选定的应用在设定的时间内无法使用。',
    annexe: '以3D记录展览，会期结束后仍可走入其中的定制服务。',
    mac14: 'macOS 14 或更高版本',
    mac13: 'macOS 13 或更高版本',
    after:
      '将 {name} 放入“应用程序”后打开。首次打开会被 macOS 阻止，请在“系统设置 › 隐私与安全性”中点按“仍要打开”。',
    language: '语言',
    'pushpin.how':
      '拖动时用力按下触控板即可钉住，点按固定件可取下。固定件有玻璃、黄铜图钉、圆钉、胶带和魔法可选。需要 Apple 芯片和力度触控板。',
    'clip.how':
      '按 ⇧⌘V 在正在输入的位置旁打开，↑↓ 选择，⏎ 粘贴，→ 预览，直接输入即可搜索。历史只保存在这台 Mac 中。应用界面为日语和英语。',
    'timeis.shield.t': '限制中的画面',
    'timeis.shield': '打开受限制的应用时，会显示这个画面。',
    'timeis.schedule.t': '日程',
    'timeis.schedule': '按星期和时间决定限制哪些应用。',
    'timeis.unlock.t': '解锁',
    'timeis.unlock': '中途想用时，要完成事先设定的步骤。图中是深呼吸。',
    'timeis.session.t': '专注时段',
    'timeis.session': '立即开始，休息期间可以使用应用。',
    'timeis.messages.t': '信息',
    'timeis.messages': '即使应用受到限制，也可以在这里阅读和发送信息。',
    'timeis.ig.t': 'Instagram 私信',
    'timeis.ig': '不显示动态，只打开私信。',
    'timeis.x.t': 'X 私信',
    'timeis.x': '不看时间线也能回复。',
    'timeis.post.t': '发帖',
    'timeis.post': '只打开在 X 上发帖的画面。',
    'timeis.home.t': '记录',
    'timeis.home': '留下节省的时间和各应用的使用时间。',
    'annexe.how': '拖动可环视，点按地面或作品可移动。',
    'annexe.real': 'CG 制作的演示空间，作品和作者均为虚构。实际制作以展览的拍摄数据重建。',
  },
  ko: {
    lead: 'AI, 개발, 소셜 미디어, 인간, 음악',
    'cv.iii': '도쿄대학 대학원 정보학환 교육부',
    planned: '예정',
    'cv.aoyama': '아오야마가쿠인대학 종합문화정책학부',
    'cv.yozemi': '요요기 세미나르',
    pushpin: '이미지, 파일, 글, 음원을 데스크탑에 고정한다.',
    clippalette: '복사 기록을 키보드만으로 불러와 붙여넣는다.',
    timeis: '선택한 앱을 정해진 시간 동안 사용할 수 없게 한다.',
    annexe: '전시를 3D로 기록해, 회기가 끝난 뒤에도 걸을 수 있게 남기는 주문 제작.',
    mac14: 'macOS 14 이상',
    mac13: 'macOS 13 이상',
    after:
      '{name}을(를) ‘응용 프로그램’에 넣고 연다. 처음 한 번은 macOS가 차단하므로 ‘시스템 설정 › 개인정보 보호 및 보안’에서 ‘그래도 열기’를 누른다.',
    language: '언어',
    'pushpin.how':
      '끄는 도중 트랙패드를 세게 누르면 고정되고, 고정 장치를 클릭하면 떨어진다. 고정 장치는 유리, 황동 압정, 둥근 핀, 테이프, 마법 중에서 고른다. Apple Silicon과 포스 터치 트랙패드가 필요하다.',
    'clip.how':
      '⇧⌘V를 누르면 입력 중인 위치 옆에 열린다. ↑↓ 선택, ⏎ 붙여넣기, → 미리보기, 글자를 입력하면 검색. 기록은 그 Mac에만 저장된다. 앱 화면은 일본어와 영어.',
    'timeis.shield.t': '제한 중 화면',
    'timeis.shield': '제한한 앱을 열면 대신 이 화면이 나온다.',
    'timeis.schedule.t': '일정',
    'timeis.schedule': '요일과 시각별로 제한할 앱을 정한다.',
    'timeis.unlock.t': '해제',
    'timeis.unlock': '중간에 쓰고 싶으면 정해 둔 절차를 마친다. 이 예는 심호흡.',
    'timeis.session.t': '세션',
    'timeis.session': '바로 시작한다. 쉬는 동안에는 앱을 쓸 수 있다.',
    'timeis.messages.t': '메시지',
    'timeis.messages': '앱을 제한하고 있어도 여기에서 메시지를 읽고 보낼 수 있다.',
    'timeis.ig.t': 'Instagram DM',
    'timeis.ig': '피드는 나오지 않고 DM만 열린다.',
    'timeis.x.t': 'X DM',
    'timeis.x': '타임라인을 보지 않고 답장할 수 있다.',
    'timeis.post.t': '게시',
    'timeis.post': 'X에 글을 올리는 화면만 연다.',
    'timeis.home.t': '기록',
    'timeis.home': '절약한 시간과 앱별 사용 시간이 남는다.',
    'annexe.how': '끌어서 둘러보고, 바닥이나 작품을 눌러 이동한다.',
    'annexe.real':
      'CG로 만든 데모 공간. 작품과 작가는 가상이다. 실제 제작은 전시를 촬영한 데이터로 재구성한다.',
  },
};

const Site = (window.Site = {
  lang: 'ja',
  t(key) {
    return TEXT[Site.lang]?.[key] ?? original[key];
  },
});
const original = {
  language: '言語',
  after:
    '{name} を「アプリケーション」に入れて開く。初回だけ macOS に止められるため、「システム設定 › プライバシーとセキュリティ」で「このまま開く」を押す。',
};
for (const el of document.querySelectorAll('[data-t]')) original[el.dataset.t] ??= el.textContent;

function choose(lang) {
  if (!Object.hasOwn(LANGS, lang)) lang = 'ja';
  Site.lang = lang;
  document.documentElement.lang = lang;
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = Site.t(el.dataset.t);
  for (const el of langs.querySelectorAll('button')) el.setAttribute('aria-pressed', el.lang === lang);
  langs.setAttribute('aria-label', Site.t('language'));
  for (const el of document.querySelectorAll('.got .after p'))
    el.textContent = guide(el.closest('[data-app]').dataset.app);
  document.dispatchEvent(new Event('site:lang'));
}

// 明暗は端末の設定に合わせる
const device = matchMedia('(prefers-color-scheme: dark)');
Object.defineProperty(Site, 'dark', { get: () => device.matches });
device.addEventListener('change', () => document.dispatchEvent(new Event('site:theme')));

// 最下部の言語。文の長さが変わっても、押した文字が画面の同じ位置に残るようにする
const langs = document.querySelector('.langs');
for (const [code, name] of Object.entries(LANGS)) {
  const li = document.createElement('li'),
    b = document.createElement('button');
  b.type = 'button';
  b.lang = code;
  b.textContent = name;
  b.addEventListener('click', () => {
    try {
      localStorage.setItem('lang', code);
    } catch {}
    const top = b.getBoundingClientRect().top;
    choose(code);
    scrollBy({ top: b.getBoundingClientRect().top - top, behavior: 'instant' });
  });
  li.append(b);
  langs.append(li);
}
let saved = null;
try {
  saved = localStorage.getItem('lang');
} catch {}
choose(saved);

// 公証を受けていないアプリなので、Download を押したら初回の開き方をその場で案内する
const guide = name => Site.t('after').replace('{name}', name);
for (const item of document.querySelectorAll('[data-app]')) {
  const name = item.dataset.app,
    button = item.querySelector('.get');
  button.addEventListener('click', () => {
    const p = document.createElement('p');
    p.textContent = guide(name);
    item.querySelector('.after').replaceChildren(p);
    requestAnimationFrame(() => item.classList.add('got'));
  });
}

// 最下部の棒。1本が1日の訪問数で、右端が今日。数字は .github/workflows/visits.yml が置く。取れなければ何も出さない
fetch('https://raw.githubusercontent.com/michi-system/michi-system.github.io/visits/visits.json')
  .then(r => r.json())
  .then(({ to, n }) => {
    const bars = document.createElement('div'),
      max = Math.max(10, ...n);
    bars.className = 'visits';
    bars.setAttribute('aria-hidden', 'true');
    bars.append(
      ...n.map((v, i) => {
        const bar = document.createElement('i');
        bar.style.cssText = `height:max(2px,${(v / max) * 100}%);transition-delay:${i * 8}ms`;
        return bar;
      }),
    );
    document.body.append(bars);
    label(bars, to, n);
    // 見えるところまで来たら伸ばす
    new IntersectionObserver(
      (seen, io) => {
        if (seen.at(-1).isIntersecting) {
          bars.classList.add('up');
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    ).observe(bars);
  })
  .catch(() => {});

// 棒に触れると、その上に訪問数と日付を出す。棒は文字の後ろにあるので、画面全体の動きから位置を調べる
function label(bars, to, n) {
  const START = Date.UTC(2026, 11, 30), // 計測を始めた日。それより前は出さない
    last = Date.parse(to),
    footer = document.querySelector('footer'),
    items = footer.querySelectorAll('a, button, p, span'),
    tag = document.createElement('div'),
    date = document.createElement('small'),
    count = document.createElement('b');
  let timer;
  tag.className = 'count';
  tag.append(count, date);
  bars.append(tag);

  const hide = () => {
    clearTimeout(timer);
    tag.classList.remove('on');
    items.forEach(el => el.classList.remove('under'));
  };
  const show = e => {
    clearTimeout(timer);
    const box = bars.getBoundingClientRect(),
      i = Math.floor(((e.clientX - box.left) / box.width) * n.length),
      day = new Date(last - (n.length - 1 - i) * 864e5);
    // リンクや言語を押そうとしているときは邪魔をしない
    if (e.clientY < box.top || !(i in n) || day < START || e.target.closest?.('a, button')) return hide();

    count.textContent = n[i].toLocaleString('en-US');
    date.textContent = `${day.getUTCMonth() + 1}/${day.getUTCDate()}`;
    const bar = bars.children[i],
      half = tag.offsetWidth / 2,
      x = Math.max(half + 6, Math.min(box.width - half - 6, bar.offsetLeft + bar.offsetWidth / 2)),
      foot = footer.getBoundingClientRect(),
      line = box.bottom - foot.top; // 区切り線の高さ
    let y = bar.offsetHeight + 4;
    // 区切り線にかかるときは、線の上に逃がす
    if (
      box.left + x + half > foot.left &&
      box.left + x - half < foot.right &&
      y < line + 4 &&
      y + tag.offsetHeight > line - 2
    )
      y = line + 4;
    tag.style.left = `${x}px`;
    tag.style.bottom = `${y}px`;
    tag.classList.add('on');

    const t = tag.getBoundingClientRect();
    items.forEach(el => {
      const r = el.getBoundingClientRect();
      el.classList.toggle(
        'under',
        t.left < r.right && t.right > r.left && t.top < r.bottom - 5 && t.bottom > r.top + 9,
      );
    });
  };
  addEventListener('pointermove', show);
  addEventListener('pointerdown', show);
  addEventListener('pointerup', e => {
    if (e.pointerType !== 'mouse') timer = setTimeout(hide, 1500);
  });
  addEventListener('pointercancel', hide);
  addEventListener('scroll', hide, { passive: true });
  document.documentElement.addEventListener('pointerleave', e => {
    if (e.pointerType === 'mouse') hide();
  });
}
