// 画面の文を、選んだ言語（en, zh, ko）に置き換える。日本語は HTML の文のまま使う
const WORDS = {
  '▶ 音声解説を聞く': ['▶ Listen to the audio description', '▶ 收听语音解说', '▶ 음성 해설 듣기'],
  'キーボード：Tabで移動、Enterで次の作品、矢印キーで歩く・動かす、＋／−で拡大、Iで説明、Escで戻る': [
    'Keyboard: Tab to move focus, Enter for the next work, arrow keys to walk or pan, + / − to zoom, I for the description, Esc to go back',
    '键盘：Tab 移动焦点，Enter 下一件作品，方向键行走或移动，＋／− 缩放，I 说明，Esc 返回',
    '키보드: Tab 이동, Enter 다음 작품, 화살표 키로 걷기·이동, ＋/− 확대, I 설명, Esc 돌아가기',
  ],
  'デモ空間　絵画 6点・立体 1点': [
    'Demo space: 6 paintings, 1 sculpture',
    '演示空间　绘画6件・立体1件',
    '데모 공간　회화 6점·입체 1점',
  ],
  'ドラッグで見回す／クリックで移動／矢印キー対応': [
    'Drag to look / click to move / arrow keys',
    '拖动环视／点按移动／支持方向键',
    '끌어서 둘러보기 / 클릭해 이동 / 화살표 키',
  ],
  'ブラウザや端末の設定（iPhoneのロックダウンモードなど）で3D表示がオフになっているため、静止画でご覧いただいています。':
    [
      '3D is turned off by this browser or device (for example iPhone Lockdown Mode), so a still image is shown.',
      '由于浏览器或设备设置（如 iPhone 的锁定模式）关闭了3D显示，此处为静态图片。',
      '브라우저나 기기 설정(iPhone 차단 모드 등)으로 3D 표시가 꺼져 있어 정지 이미지를 보여 준다.',
    ],
  '作品の購入・お問い合わせ（デモのため受け付けていません）': [
    'Purchase and enquiries (not available in this demo)',
    '作品购买与咨询（演示版不受理）',
    '작품 구매·문의 (데모에서는 받지 않습니다)',
  ],
  作品を巡る: ['Tour the works', '巡览作品', '작품 둘러보기'],
  '古い端末や遅い回線向けに、画質を下げます': [
    'Lowers image quality for older devices',
    '为旧设备降低画质',
    '오래된 기기를 위해 화질을 낮춘다',
  ],
  文字を大きく: ['Larger text', '放大文字', '글자 크게'],
  '横にスワイプで見回す／タップで移動': [
    'Swipe sideways to look / tap to move',
    '横向滑动环视／点按移动',
    '옆으로 밀어 둘러보기 / 탭해 이동',
  ],
  '次の作品 →': ['Next work →', '下一件 →', '다음 작품 →'],
  正面: ['Front', '正面', '정면'],
  瞬間移動: ['Instant movement', '瞬间移动', '순간 이동'],
  '移動を一瞬にして、3D酔いを防ぎます': [
    'Moves in an instant to prevent motion sickness',
    '瞬间完成移动，防止3D眩晕',
    '이동을 순간적으로 바꿔 멀미를 막는다',
  ],
  立った: ['Standing', '站立', '선'],
  立った目線: ['Standing', '站立视线', '선 눈높이'],
  表示と支援: ['Display and support', '显示与辅助', '표시 및 지원'],
  角度: ['Angle', '角度', '각도'],
  説明: ['About', '说明', '설명'],
  車椅子: ['Wheelchair', '轮椅', '휠체어'],
  車椅子の目線: ['Wheelchair', '轮椅视线', '휠체어 눈높이'],
  軽量モード: ['Light mode', '轻量模式', '경량 모드'],
  離れる: ['Leave', '离开', '나가기'],
  高コントラスト: ['High contrast', '高对比度', '고대비'],
  高精細画像: ['High resolution', '高清图像', '고해상도'],
  作品の説明: ['About the work', '作品说明', '작품 설명'],
  説明を閉じる: ['Close description', '关闭说明', '설명 닫기'],
  表示と支援を閉じる: ['Close display and support', '关闭显示与辅助', '표시 및 지원 닫기'],
  目線の高さ: ['Eye level', '视线高度', '눈높이'],
  作品の見方: ['Viewing controls', '观看方式', '작품 보는 방법'],
  離れる方向に: ['Move back', '拉远', '멀어지기'],
  近づく: ['Move closer', '靠近', '다가가기'],
  'ドラッグで角度を変える（右ドラッグでも可）': [
    'Drag to change the angle (right-drag also works)',
    '拖动改变角度（也可右键拖动）',
    '끌어서 각도 바꾸기(오른쪽 버튼으로 끌어도 됨)',
  ],
  正面から見る: ['View from the front', '从正面看', '정면에서 보기'],
  作品を順に巡る: ['Tour the works in order', '依次巡览作品', '작품을 차례로 둘러보기'],
  前の作品へ: ['Previous work', '上一件作品', '이전 작품'],
  次の作品へ: ['Next work', '下一件作品', '다음 작품'],
  'スクロールで近づく／ドラッグで動かす／右ドラッグで角度': [
    'Scroll to approach / drag to pan / right-drag for angle',
    '滚动靠近／拖动移动／右键拖动改变角度',
    '스크롤로 다가가기 / 끌어서 이동 / 오른쪽 끌기로 각도',
  ],
  'スワイプで回り込む／ピンチで近づく': [
    'Swipe to circle / pinch to approach',
    '滑动环绕／双指靠近',
    '밀어서 돌기 / 핀치로 다가가기',
  ],
  スワイプで角度を変える: ['Swipe to change the angle', '滑动改变角度', '밀어서 각도 바꾸기'],
  'ドラッグで回り込む／スクロールで近づく': [
    'Drag to circle / scroll to approach',
    '拖动环绕／滚动靠近',
    '끌어서 돌기 / 스크롤로 다가가기',
  ],
  ドラッグで角度を変える: ['Drag to change the angle', '拖动改变角度', '끌어서 각도 바꾸기'],
  'ピンチで近づく／スワイプで動かす／2本指で角度': [
    'Pinch to approach / swipe to pan / two fingers for angle',
    '双指靠近／滑动移动／双指改变角度',
    '핀치로 다가가기 / 밀어서 이동 / 두 손가락으로 각도',
  ],
  '操作できるデモ空間。白い壁のギャラリーに絵画が6点、中央の台座に立体作品が1点あります。ドラッグで見回し、床や作品をクリックで移動、矢印キーでも移動できます。作品の前ではスクロールやプラスとマイナスのキーで近づけます。「次の作品」ボタンで作品を順に巡れます。':
    [
      'Interactive demo space with six paintings and one sculpture. Drag to look around, click the floor or a work to move, or use the arrow keys.',
      '可操作的演示空间，有六幅绘画和一件立体作品。拖动环视，点按地面或作品移动，也可使用方向键。',
      '조작할 수 있는 데모 공간. 회화 6점과 입체 1점. 끌어서 둘러보고 바닥이나 작품을 눌러 이동하며 화살표 키도 쓸 수 있다.',
    ],
};
const COLUMN = ['en', 'zh', 'ko'].indexOf(new URLSearchParams(location.search).get('lang'));
const word = s => WORDS[s]?.[COLUMN] ?? s;
if (COLUMN >= 0) {
  document.documentElement.lang = ['en', 'zh-Hans', 'ko'][COLUMN];
  const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const s = texts.currentNode.data.trim();
    if (s) texts.currentNode.data = texts.currentNode.data.replace(s, word(s));
  }
  for (const el of document.querySelectorAll('[aria-label], [title]')) {
    for (const name of ['aria-label', 'title']) {
      if (el.hasAttribute(name)) el.setAttribute(name, word(el.getAttribute(name)));
    }
  }
}

(() => {
  const stage = document.getElementById('stage');
  if (!window.THREE) {
    stage.classList.add('no-gl');
    return;
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = matchMedia('(pointer: coarse)').matches;

  const W = 6;
  const D = -16;
  const H = 3.6;
  const FRONT = 3;
  const depth = FRONT - D;
  const midZ = (FRONT + D) / 2;
  const PED = { x: 0, z: -10 };
  const SCULPT_Y = 1.33;
  const PAINTINGS = [
    { wall: 'L', c: -4.2, w: 1.6, h: 1.2, y: 1.55, kind: 'bands', cols: ['#8f2a1e', '#d57935', '#4a1714'] },
    { wall: 'L', c: -10.2, w: 1.1, h: 1.4, y: 1.5, kind: 'circle', cols: ['#ebe2c8', '#23336b'] },
    { wall: 'R', c: -3.4, w: 1.2, h: 0.9, y: 1.5, kind: 'grad', cols: ['#1f3c75', '#dde6ee'] },
    { wall: 'R', c: -8.6, w: 2.2, h: 1.4, y: 1.6, kind: 'bands', cols: ['#213866', '#5a8cb8', '#cdb883'] },
    { wall: 'R', c: -13.1, w: 0.8, h: 1.0, y: 1.5, kind: 'circle', cols: ['#333d38', '#e39e33'] },
    { wall: 'B', c: 0, w: 3.0, h: 1.8, y: 1.65, kind: 'field', cols: ['#a8342a', '#5c141a'] },
  ];
  const WORKS = [
    {
      title: '夕凪の層',
      year: '2025',
      medium: '油彩・キャンバス',
      size: '91.0 × 72.7 cm',
      text: '赤から橙へ、夕方の海面の色を三つの帯に重ねた作品。近づくと、横に引いた筆の跡と、下の層の赤がのぞく。',
    },
    {
      title: '月の座標',
      year: '2024',
      medium: 'アクリル・綿布',
      size: '72.7 × 91.0 cm',
      text: '生成りの地に、群青の円をひとつ。円の縁はマスキングを使わず、筆でにじみを残して塗り分けている。',
    },
    {
      title: '明け方の斜面',
      year: '2025',
      medium: '油彩・キャンバス',
      size: '65.2 × 50.0 cm',
      text: '左下の群青から右上の白へ。光が差しこむ前の空気の変化を、ひとつの階調で描いた。',
    },
    {
      title: '三つの水平線',
      year: '2026',
      medium: '油彩・キャンバス',
      size: '162.0 × 97.0 cm',
      text: '海、浅瀬、砂。潮が引いたあとの浜を、三本の水平の帯で描いた大作。',
    },
    {
      title: '灯',
      year: '2026',
      medium: '岩絵具・和紙',
      size: '45.5 × 53.0 cm',
      text: '暗い地に、橙の円がひとつ。小さな画面に、灯りの温度を閉じこめた。',
    },
    {
      title: '赤い部屋',
      year: '2026',
      medium: '油彩・キャンバス',
      size: '194.0 × 130.3 cm',
      text: '展示の最後に置いた、いちばん大きな作品。深い赤の色面に、さらに暗い赤の矩形が沈む。',
    },
    {
      title: '結び目',
      year: '2026',
      medium: 'ブロンズ',
      size: '高さ 38 cm',
      text: '一本の線が三度めぐって閉じる形。台座のまわりを歩くと、輪郭が大きく変わる。',
    },
  ];
  const SCULPTURE = 6;
  const TR = {
    en: [
      {
        title: 'Layers of Evening Calm',
        medium: 'Oil on canvas',
        size: '91.0 × 72.7 cm',
        text: 'Three bands trace the colours of the sea at dusk, from red to orange. Up close, you can see horizontal brushstrokes and the red of the lower layer showing through.',
      },
      {
        title: 'Coordinates of the Moon',
        medium: 'Acrylic on cotton',
        size: '72.7 × 91.0 cm',
        text: 'A single ultramarine circle on an unbleached ground. Its edge was painted freehand, without masking, leaving a slight bleed.',
      },
      {
        title: 'Slope at Dawn',
        medium: 'Oil on canvas',
        size: '65.2 × 50.0 cm',
        text: 'From ultramarine at the lower left to white at the upper right: the change in the air just before daylight, painted as a single gradient.',
      },
      {
        title: 'Three Horizons',
        medium: 'Oil on canvas',
        size: '162.0 × 97.0 cm',
        text: 'Sea, shallows, sand. A large painting of the shore after the tide has gone out, in three horizontal bands.',
      },
      {
        title: 'Lamp',
        medium: 'Mineral pigments on washi',
        size: '45.5 × 53.0 cm',
        text: 'A single orange circle on a dark ground. The warmth of a lamp, held in a small picture.',
      },
      {
        title: 'Red Room',
        medium: 'Oil on canvas',
        size: '194.0 × 130.3 cm',
        text: 'The largest work, placed at the end of the exhibition. A darker red rectangle sinks into a field of deep red.',
      },
      {
        title: 'Knot',
        medium: 'Bronze',
        size: 'Height 38 cm',
        text: 'A single line loops around three times and closes on itself. Walk around the plinth and the outline changes dramatically.',
      },
    ],
    zh: [
      {
        title: '夕凪之层',
        medium: '布面油画',
        size: '91.0 × 72.7 cm',
        text: '从红到橙，用三条色带叠出傍晚海面的颜色。靠近时，可以看到横向的笔触，以及透出的底层红色。',
      },
      {
        title: '月之坐标',
        medium: '棉布丙烯',
        size: '72.7 × 91.0 cm',
        text: '在本白色的底上，画着一个群青色的圆。圆的边缘没有使用遮挡，而是用笔留下晕染来分界。',
      },
      {
        title: '黎明的斜坡',
        medium: '布面油画',
        size: '65.2 × 50.0 cm',
        text: '从左下的群青到右上的白色。以一道渐变描绘光线照进来之前空气的变化。',
      },
      {
        title: '三条水平线',
        medium: '布面油画',
        size: '162.0 × 97.0 cm',
        text: '海、浅滩、沙。以三条水平色带描绘退潮后海滩的大幅作品。',
      },
      {
        title: '灯',
        medium: '岩彩、和纸',
        size: '45.5 × 53.0 cm',
        text: '暗色的底上，一个橙色的圆。小小的画面里，封存了灯光的温度。',
      },
      {
        title: '红色房间',
        medium: '布面油画',
        size: '194.0 × 130.3 cm',
        text: '放在展览最后的最大一件作品。深红色的色面中，沉着一块更暗的红色矩形。',
      },
      {
        title: '结',
        medium: '青铜',
        size: '高 38 cm',
        text: '一条线绕行三圈后闭合的形态。绕着底座走一圈，轮廓会大幅变化。',
      },
    ],
    ko: [
      {
        title: '저녁뜸의 층',
        medium: '캔버스에 유채',
        size: '91.0 × 72.7 cm',
        text: '빨강에서 주황으로, 해 질 녘 바다의 색을 세 개의 띠로 겹친 작품. 가까이 다가가면 가로로 그은 붓 자국과 아래층의 빨강이 비친다.',
      },
      {
        title: '달의 좌표',
        medium: '면에 아크릴',
        size: '72.7 × 91.0 cm',
        text: '생지 바탕에 군청색 원 하나. 원의 가장자리는 마스킹 없이 붓으로 번짐을 남기며 칠했다.',
      },
      {
        title: '새벽의 비탈',
        medium: '캔버스에 유채',
        size: '65.2 × 50.0 cm',
        text: '왼쪽 아래의 군청에서 오른쪽 위의 흰색으로. 빛이 들기 직전 공기의 변화를 하나의 그러데이션으로 그렸다.',
      },
      {
        title: '세 개의 수평선',
        medium: '캔버스에 유채',
        size: '162.0 × 97.0 cm',
        text: '바다, 얕은 여울, 모래. 썰물이 빠진 뒤의 해변을 세 개의 수평 띠로 그린 대작.',
      },
      {
        title: '등불',
        medium: '석채, 화지',
        size: '45.5 × 53.0 cm',
        text: '어두운 바탕에 주황색 원 하나. 작은 화면에 불빛의 온기를 가두었다.',
      },
      {
        title: '붉은 방',
        medium: '캔버스에 유채',
        size: '194.0 × 130.3 cm',
        text: '전시의 마지막에 놓은 가장 큰 작품. 깊은 빨강의 색면 속으로 더 어두운 빨강의 사각형이 가라앉는다.',
      },
      {
        title: '매듭',
        medium: '청동',
        size: '높이 38 cm',
        text: '하나의 선이 세 번 돌아 닫히는 형태. 좌대 주위를 걸으면 윤곽이 크게 달라진다.',
      },
    ],
  };
  const UI = {
    ja: {
      artist: '山科 透（架空の作家）',
      short: '山科 透',
      about: '作品の説明 ›',
      foot: '作品の購入・お問い合わせ（デモのため受け付けていません）',
      listen: '音声解説を聞く',
      stop: '停止',
      go: 'この作品の前へ移動',
      tour: '作品を巡る',
      noVoice: 'この端末では音声を再生できないため、字幕のみ表示しています。',
    },
    en: {
      artist: 'Toru Yamashina (fictional artist)',
      short: 'Toru Yamashina',
      about: 'About this work ›',
      foot: 'Purchase and enquiries (not available in this demo)',
      listen: 'Listen to the audio description',
      stop: 'Stop',
      go: 'Go to this work',
      tour: 'Tour the works',
      noVoice: 'Audio is not available on this device, so only captions are shown.',
    },
    zh: {
      artist: '山科 透（虚构艺术家）',
      short: '山科 透',
      about: '作品说明 ›',
      foot: '作品购买与咨询（演示版不受理）',
      listen: '收听语音解说',
      stop: '停止',
      go: '前往这件作品',
      tour: '巡览作品',
      noVoice: '此设备无法播放语音，仅显示字幕。',
    },
    ko: {
      artist: '야마시나 도루 (가상의 작가)',
      short: '야마시나 도루',
      about: '작품 설명 ›',
      foot: '작품 구매·문의 (데모에서는 받지 않습니다)',
      listen: '음성 해설 듣기',
      stop: '정지',
      go: '이 작품 앞으로 이동',
      tour: '작품 둘러보기',
      noVoice: '이 기기에서는 음성을 재생할 수 없어 자막만 표시합니다.',
    },
  };
  const LANG_CODE = { ja: 'ja-JP', en: 'en-US', zh: 'zh-CN', ko: 'ko-KR' };
  function loadSettings() {
    const d = { instant: reduce, light: false, large: false, contrast: false, lang: 'ja' };
    try {
      const v = JSON.parse(localStorage.getItem('annexe-a11y') || '{}');
      for (const k in d) {
        if (k in v) d[k] = v[k];
      }
    } catch {}
    d.lang = new URLSearchParams(location.search).get('lang');
    if (!UI[d.lang]) d.lang = 'ja';
    return d;
  }
  const S = loadSettings();
  function saveSettings() {
    try {
      localStorage.setItem('annexe-a11y', JSON.stringify(S));
    } catch {}
  }
  function T() {
    return UI[S.lang];
  }
  function Wk(i) {
    const b = WORKS[i];
    if (S.lang === 'ja') return b;
    const t = TR[S.lang][i];
    return { title: t.title, year: b.year, medium: t.medium, size: t.size, text: t.text };
  }
  function applyLight(r, scene, on, normal) {
    r.userData.maxRatio = on ? 1 : normal;
    r.shadowMap.enabled = !on;
    scene.traverse(o => {
      if (o.material) {
        (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => {
          m.needsUpdate = true;
        });
      }
    });
  }

  function rng(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  // 絵画。どの解像度でも同じ絵になるように描く
  function paintCanvases(i, width, withBump) {
    const p = PAINTINGS[i];
    const cw = width;
    const ch = Math.round((width * p.h) / p.w);
    const k = p.cols;
    const S = cw / 1024;
    const c = document.createElement('canvas');
    c.width = cw;
    c.height = ch;
    const x = c.getContext('2d');
    if (p.kind === 'bands') {
      const g = x.createLinearGradient(0, 0, 0, ch);
      g.addColorStop(0, k[0]);
      g.addColorStop(0.3, k[0]);
      g.addColorStop(0.36, k[1]);
      g.addColorStop(0.64, k[1]);
      g.addColorStop(0.7, k[2]);
      g.addColorStop(1, k[2]);
      x.fillStyle = g;
      x.fillRect(0, 0, cw, ch);
    } else if (p.kind === 'circle') {
      x.fillStyle = k[0];
      x.fillRect(0, 0, cw, ch);
      x.shadowColor = k[1];
      x.shadowBlur = 18 * S;
      x.fillStyle = k[1];
      x.beginPath();
      x.arc(cw / 2, ch * 0.48, cw * 0.28, 0, Math.PI * 2);
      x.fill();
      x.shadowBlur = 0;
    } else if (p.kind === 'grad') {
      const g2 = x.createLinearGradient(0, ch, cw * 0.3, 0);
      g2.addColorStop(0, k[0]);
      g2.addColorStop(1, k[1]);
      x.fillStyle = g2;
      x.fillRect(0, 0, cw, ch);
    } else {
      x.fillStyle = k[0];
      x.fillRect(0, 0, cw, ch);
      x.shadowColor = k[1];
      x.shadowBlur = 40 * S;
      x.fillStyle = k[1];
      x.fillRect(cw * 0.12, ch * 0.2, cw * 0.76, ch * 0.42);
      x.shadowBlur = 0;
    }
    let b = null;
    let bx = null;
    if (withBump) {
      b = document.createElement('canvas');
      b.width = cw;
      b.height = ch;
      bx = b.getContext('2d');
      bx.fillStyle = '#808080';
      bx.fillRect(0, 0, cw, ch);
    }
    // 筆の跡。位置を幅に対する割合で決め、解像度が変わってもずれないようにする
    const r = rng(1000 + i * 7919);
    const n = Math.round((2600 * Math.min(4, S * S) * p.w * p.h) / 1.9);
    x.lineCap = 'round';
    if (bx) bx.lineCap = 'round';
    for (let j = 0; j < n; j++) {
      const sx = r() * cw;
      const sy = r() * ch;
      const len = (10 + r() * 60) * S;
      const a = p.kind === 'circle' ? r() * 6.28 : r() * 0.6 - 0.3;
      const lw = (1 + r() * 3) * S;
      const light = r() < 0.5;
      const ex = sx + Math.cos(a) * len;
      const ey = sy + Math.sin(a) * len;
      x.strokeStyle = light ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.05)';
      x.lineWidth = lw;
      x.beginPath();
      x.moveTo(sx, sy);
      x.lineTo(ex, ey);
      x.stroke();
      if (bx) {
        bx.strokeStyle = light ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.22)';
        bx.lineWidth = lw;
        bx.beginPath();
        bx.moveTo(sx, sy);
        bx.lineTo(ex, ey);
        bx.stroke();
      }
    }
    if (bx) {
      // 布目。すぐ近くまで寄ったときだけ見える
      const step = Math.max(3, Math.round(cw / p.w / 900));
      bx.globalAlpha = 0.1;
      bx.fillStyle = '#000';
      for (let yy = 0; yy < ch; yy += step) bx.fillRect(0, yy, cw, 1);
      for (let xx = 0; xx < cw; xx += step) bx.fillRect(xx, 0, 1, ch);
      bx.globalAlpha = 1;
    }
    return { color: c, bump: b };
  }
  function floorCanvas() {
    const size = 256;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const x = c.getContext('2d');
    const img = x.createImageData(size, size);
    const r = rng(77);
    for (let i = 0; i < size * size; i++) {
      const n = 205 + (r() - 0.5) * 26;
      img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = n;
      img.data[i * 4 + 3] = 255;
    }
    x.putImageData(img, 0, 0);
    return c;
  }
  function labelCanvas(i) {
    const w = Wk(i);
    const u = T();
    const c = document.createElement('canvas');
    c.width = 640;
    c.height = 400;
    const x = c.getContext('2d');
    x.fillStyle = '#fbfbf9';
    x.fillRect(0, 0, 640, 400);
    x.fillStyle = '#15181A';
    x.font = `700 ${w.title.length > 14 ? 38 : 54}px "Shippori Mincho B1","Hiragino Mincho ProN","PingFang SC","Apple SD Gothic Neo",serif`;
    x.fillText(w.title, 40, 96, 560);
    x.fillStyle = '#4a504d';
    x.font = '500 30px "Zen Kaku Gothic New","Hiragino Kaku Gothic ProN",sans-serif';
    x.fillText(u.short, 40, 160, 560);
    x.fillText(`${w.year}　${w.medium}`, 40, 206, 560);
    x.fillText(w.size, 40, 252, 560);
    x.fillStyle = '#2340D8';
    x.font = '500 28px "Zen Kaku Gothic New","Hiragino Kaku Gothic ProN",sans-serif';
    x.fillText(u.about, 40, 340, 560);
    return c;
  }
  const FLOOR = floorCanvas();
  const LOW = PAINTINGS.map((p, i) => {
    return paintCanvases(i, 1024, false).color;
  });

  function makeRenderer(canvas, maxRatio) {
    let r = null;
    const tries = [
      { antialias: true, powerPreference: 'high-performance' },
      { antialias: false },
      { antialias: false, precision: 'mediump' },
    ];
    for (let i = 0; i < tries.length && !r; i++) {
      try {
        const o = tries[i];
        o.canvas = canvas;
        r = new THREE.WebGLRenderer(o);
      } catch (e) {
        r = null;
        console.warn('WebGL を開始できませんでした。', e.message);
      }
    }
    if (!r) return null;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.userData = { maxRatio };
    return r;
  }
  function wallFrame(p) {
    let C;
    let N;
    if (p.wall === 'L') {
      C = new THREE.Vector3(-W + 0.05, p.y, p.c);
      N = new THREE.Vector3(1, 0, 0);
    } else if (p.wall === 'R') {
      C = new THREE.Vector3(W - 0.05, p.y, p.c);
      N = new THREE.Vector3(-1, 0, 0);
    } else {
      C = new THREE.Vector3(p.c, p.y, D + 0.05);
      N = new THREE.Vector3(0, 0, 1);
    }
    const U = new THREE.Vector3(0, 1, 0);
    const F = N.clone().negate();
    const R = new THREE.Vector3().crossVectors(F, U);
    const yaw = Math.atan2(-F.x, -F.z);
    return { C, N, U, R, yaw };
  }
  function place(obj, p, along, y, off) {
    if (p.wall === 'L') {
      obj.position.set(-W + off, y, along);
      obj.rotation.y = Math.PI / 2;
    } else if (p.wall === 'R') {
      obj.position.set(W - off, y, along);
      obj.rotation.y = -Math.PI / 2;
    } else {
      obj.position.set(along, y, D + off);
    }
  }

  function buildScene(renderer, withLabels) {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xd9d9d5);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x9a9a96);
    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(6, 6),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }),
    );
    panel.position.y = 4;
    panel.rotation.x = Math.PI / 2;
    envScene.add(panel);
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8884, 0.55));

    const floorTex = new THREE.CanvasTexture(FLOOR);
    floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
    floorTex.repeat.set(5, 8);
    floorTex.colorSpace = THREE.SRGBColorSpace;
    floorTex.anisotropy = 4;
    const floorMat = new THREE.MeshStandardMaterial({ map: floorTex, color: 0xb3b1ac, roughness: 0.42 });
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf2f1ee, roughness: 0.95 });
    const ceilMat = new THREE.MeshStandardMaterial({ color: 0xe9e8e5, roughness: 1 });
    function plane(w, h, m, x, y, z, rx, ry) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
      p.position.set(x, y, z);
      p.rotation.set(rx || 0, ry || 0, 0);
      p.receiveShadow = true;
      scene.add(p);
      return p;
    }
    plane(2 * W, depth, floorMat, 0, 0, midZ, -Math.PI / 2, 0);
    plane(2 * W, depth, ceilMat, 0, H, midZ, Math.PI / 2, 0);
    plane(depth, H, wallMat, -W, H / 2, midZ, 0, Math.PI / 2);
    plane(depth, H, wallMat, W, H / 2, midZ, 0, -Math.PI / 2);
    plane(2 * W, H, wallMat, 0, H / 2, D, 0, 0);
    plane(2 * W, H, wallMat, 0, H / 2, FRONT, 0, Math.PI);
    function box(w, h, d, m, x, y, z) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      b.position.set(x, y, z);
      scene.add(b);
      return b;
    }
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x6d6c69, roughness: 0.8 });
    box(0.02, 0.08, depth, baseMat, -W + 0.01, 0.04, midZ);
    box(0.02, 0.08, depth, baseMat, W - 0.01, 0.04, midZ);
    box(2 * W, 0.08, 0.02, baseMat, 0, 0.04, D + 0.01);
    const trackMat = new THREE.MeshStandardMaterial({ color: 0x202020, roughness: 0.6 });
    box(0.05, 0.04, depth - 0.5, trackMat, -3.2, H - 0.02, midZ);
    box(0.05, 0.04, depth - 0.5, trackMat, 3.2, H - 0.02, midZ);

    const frameMat = new THREE.MeshStandardMaterial({ color: 0x2b2623, roughness: 0.55 });
    const pickables = [];
    const canvasMats = [];
    const labels = [];
    PAINTINGS.forEach((p, i) => {
      const tex = new THREE.CanvasTexture(LOW[i]);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const g = new THREE.Group();
      const fr = new THREE.Mesh(new THREE.BoxGeometry(p.w + 0.05, p.h + 0.05, 0.045), frameMat);
      fr.castShadow = true;
      fr.userData.work = i;
      g.add(fr);
      const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.72 });
      const cv = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.h), mat);
      cv.position.z = 0.024;
      cv.userData.work = i;
      g.add(cv);
      place(g, p, p.c, p.y, 0.025);
      scene.add(g);
      pickables.push(cv, fr);
      canvasMats.push({ mat, low: tex });
      if (withLabels) {
        const along =
          p.wall === 'B'
            ? p.c + p.w / 2 + 0.3
            : p.wall === 'L'
              ? p.c - (p.w / 2 + 0.26)
              : p.c + (p.w / 2 + 0.26);
        const lt = new THREE.CanvasTexture(labelCanvas(i));
        lt.colorSpace = THREE.SRGBColorSpace;
        lt.anisotropy = 8;
        const lb = new THREE.Mesh(
          new THREE.PlaneGeometry(0.16, 0.1),
          new THREE.MeshStandardMaterial({ map: lt, roughness: 0.9 }),
        );
        place(lb, p, along, 1.3, 0.004);
        lb.userData.work = i;
        lb.userData.label = true;
        scene.add(lb);
        pickables.push(lb);
        labels.push({ tex: lt, work: i });
      }
    });
    const ped = box(
      0.6,
      1,
      0.6,
      new THREE.MeshStandardMaterial({ color: 0xf6f5f2, roughness: 0.9 }),
      PED.x,
      0.5,
      PED.z,
    );
    ped.castShadow = true;
    ped.receiveShadow = true;
    ped.userData.work = SCULPTURE;
    const sculpt = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.19, 0.055, 220, 28, 2, 3),
      new THREE.MeshStandardMaterial({ color: 0x8c5a2c, metalness: 0.85, roughness: 0.32 }),
    );
    sculpt.position.set(PED.x, SCULPT_Y, PED.z);
    sculpt.rotation.set(0.4, 0.3, 0);
    sculpt.castShadow = true;
    sculpt.userData.work = SCULPTURE;
    scene.add(sculpt);
    pickables.push(sculpt, ped);
    if (withLabels) {
      const st = new THREE.CanvasTexture(labelCanvas(SCULPTURE));
      st.colorSpace = THREE.SRGBColorSpace;
      st.anisotropy = 8;
      const sl = new THREE.Mesh(
        new THREE.PlaneGeometry(0.16, 0.1),
        new THREE.MeshStandardMaterial({ map: st, roughness: 0.9 }),
      );
      sl.position.set(PED.x, 0.82, PED.z + 0.302);
      sl.userData.work = SCULPTURE;
      sl.userData.label = true;
      scene.add(sl);
      pickables.push(sl);
      labels.push({ tex: st, work: SCULPTURE });
    }
    function spot(pos, target, intensity, shadow) {
      const s = new THREE.SpotLight(0xfff1dc, intensity, 0, 0.42, 0.75, 2);
      s.position.copy(pos);
      s.target.position.copy(target);
      scene.add(s);
      scene.add(s.target);
      if (shadow) {
        s.castShadow = true;
        s.shadow.mapSize.set(1024, 1024);
        s.shadow.bias = -0.0004;
        s.shadow.radius = 4;
      }
      const can = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.16, 16), trackMat);
      can.position.copy(pos);
      can.lookAt(target);
      can.rotateX(Math.PI / 2);
      scene.add(can);
    }
    PAINTINGS.forEach(p => {
      const f = wallFrame(p);
      const t = f.C.clone();
      const pos = new THREE.Vector3(t.x, H - 0.12, t.z);
      if (p.wall === 'L') pos.x = -3.2;
      else if (p.wall === 'R') pos.x = 3.2;
      else pos.z = D + 2.2;
      spot(pos, t, 22, false);
    });
    spot(new THREE.Vector3(PED.x, H - 0.12, PED.z + 1.6), new THREE.Vector3(PED.x, 1.2, PED.z), 30, true);
    return { scene, pickables, canvasMats, labels };
  }

  function fit(r, canvas, cam) {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const pr = Math.min(window.devicePixelRatio || 1, r.userData.maxRatio);
    if (r.getPixelRatio() !== pr) r.setPixelRatio(pr);
    const size = r.getSize(new THREE.Vector2());
    if (size.x !== w || size.y !== h) {
      r.setSize(w, h, false);
    }
    const a = w / h;
    const fov = a < 0.9 ? 72 : a < 1.3 ? 66 : 58;
    if (cam.aspect !== a || cam.fov !== fov) {
      cam.aspect = a;
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
  }

  // 操作
  (() => {
    const canvas = document.getElementById('scene');
    const normalRatio = coarse ? 1.75 : 2;
    const r = makeRenderer(canvas, normalRatio);
    if (!r) {
      stage.classList.add('no-gl');
      return;
    }
    const built = buildScene(r, true);
    const cam = new THREE.PerspectiveCamera(58, 1, 0.01, 60);
    if (S.light) applyLight(r, built.scene, true, normalRatio);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        refreshLabels();
      });
    }
    function refreshLabels() {
      built.labels.forEach(l => {
        l.tex.image = labelCanvas(l.work);
        l.tex.needsUpdate = true;
      });
      draw();
    }

    const $ = function (id) {
      return document.getElementById(id);
    };
    const hint = $('demo-hint');
    const stopLabel = $('stop-label');
    const plate = $('demo-plate');
    const info = $('info');
    const focusCtl = $('focus-ctl');
    const eyeSeg = $('eye-seg');
    const hires = $('hires');

    // カメラの位置と向き。高さは目線の高さに yOff を足したもの
    const st = { x: 0, z: 1.8, yaw: 0, pitch: -0.03, eye: 1.6, yOff: 0 };
    let eyeTarget = 1.6;
    let tween = null;
    let keys = {};
    let running = false;
    let last = null;
    let mode = 'walk';
    let work = -1; // walk（歩く）| focus（絵画を見る）| orbit（立体を見る）| moving（移動中）
    let F = null; // 絵画を見るときの距離・位置・角度。末尾が T の値は目標
    let O = null; // 立体を見るときの角度・距離・高さ。末尾が T の値は目標

    function clampWalk() {
      st.x = Math.max(-W + 0.55, Math.min(W - 0.55, st.x));
      st.z = Math.max(D + 0.55, Math.min(FRONT - 0.55, st.z));
      let dx = st.x - PED.x;
      let dz = st.z - PED.z;
      let dd = Math.hypot(dx, dz);
      if (dd < 0.8) {
        if (dd < 1e-4) {
          dx = 0;
          dz = 1;
          dd = 1;
        }
        st.x = PED.x + (dx / dd) * 0.8;
        st.z = PED.z + (dz / dd) * 0.8;
      }
    }
    function angDiff(a, b) {
      let d = (b - a) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      return d;
    }
    function ease(t) {
      return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    }
    function tweenTo(pose, done) {
      const dist = Math.hypot(pose.x - st.x, pose.z - st.z);
      tween = {
        f: { x: st.x, z: st.z, yaw: st.yaw, pitch: st.pitch, yOff: st.yOff },
        t2: {
          x: pose.x,
          z: pose.z,
          yaw: st.yaw + angDiff(st.yaw, pose.yaw == null ? st.yaw : pose.yaw),
          pitch: pose.pitch == null ? st.pitch : pose.pitch,
          yOff: pose.yOff == null ? st.yOff : pose.yOff,
        },
        t: 0,
        dur: reduce || S.instant ? 0.001 : Math.min(2.2, 0.6 + dist * 0.17),
        done,
      };
      wake();
    }

    // 絵画を見る
    // 絵の上の1点を、左右の角度 az と上下の角度 el から見る
    function focusPose() {
      const f = F.f;
      const P = f.C.clone().addScaledVector(f.R, F.u).addScaledVector(f.U, F.v);
      const ce = Math.cos(F.el);
      const dir = f.N.clone()
        .multiplyScalar(ce * Math.cos(F.az))
        .addScaledVector(f.R, ce * Math.sin(F.az))
        .addScaledVector(f.U, Math.sin(F.el));
      const pos = P.clone().addScaledVector(dir, F.d);
      const fw = dir.clone().negate();
      return {
        x: pos.x,
        z: pos.z,
        yaw: Math.atan2(-fw.x, -fw.z),
        pitch: Math.asin(Math.max(-1, Math.min(1, fw.y))),
        yOff: pos.y - st.eye,
      };
    }
    function applyFocus() {
      const p = focusPose();
      st.x = p.x;
      st.z = p.z;
      st.yaw = p.yaw;
      st.pitch = p.pitch;
      st.yOff = p.yOff;
    }
    const AZ = 1.2;
    const EL = 0.9;
    let tiltMode = false;
    function tiltBy(dx, dy) {
      if (mode === 'orbit') {
        panBy(dx, dy);
        return;
      }
      if (mode !== 'focus') return;
      F.azT = Math.max(-AZ, Math.min(AZ, F.azT - dx * 0.005));
      F.elT = Math.max(-EL, Math.min(EL, F.elT + dy * 0.004));
      hideHint();
      wake();
    }
    function tilted() {
      return Math.abs(F.azT) > 0.03 || Math.abs(F.elT) > 0.03;
    }
    function clampFocus() {
      const p = PAINTINGS[work];
      F.dT = Math.max(F.dMin, Math.min(F.dMax, F.dT));
      F.uT = Math.max(-p.w / 2, Math.min(p.w / 2, F.uT));
      F.vT = Math.max(-p.h / 2, Math.min(p.h / 2, F.vT));
      F.u = Math.max(-p.w / 2, Math.min(p.w / 2, F.u));
      F.v = Math.max(-p.h / 2, Math.min(p.h / 2, F.v));
    }
    function zoomAt(factor, nx, ny) {
      if (mode === 'orbit') {
        O.rT = Math.max(0.45, Math.min(2.6, O.rT * factor));
        wake();
        return;
      }
      if (mode !== 'focus') return;
      if (tilted()) {
        nx = 0;
        ny = 0;
      }
      const t = Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2);
      const kx = t * cam.aspect;
      const ky = t;
      const px = F.uT + nx * kx * F.dT;
      const py = F.vT + ny * ky * F.dT;
      F.dT = Math.max(F.dMin, Math.min(F.dMax, F.dT * factor));
      F.uT = px - nx * kx * F.dT;
      F.vT = py - ny * ky * F.dT;
      clampFocus();
      hideHint();
      wake();
    }
    function panBy(dxPx, dyPx) {
      if (mode === 'orbit') {
        O.thT -= dxPx * 0.006;
        O.yT = Math.max(0.95, Math.min(2.2, O.yT + dyPx * 0.004));
        wake();
        return;
      }
      const wpp = (2 * F.d * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2)) / canvas.clientHeight;
      F.uT -= dxPx * wpp;
      F.vT += dyPx * wpp;
      F.u -= dxPx * wpp;
      F.v += dyPx * wpp;
      clampFocus();
      wake();
    }
    // 高精細の絵。見ている作品の分だけ作る
    let hi = { work: -1, tex: null, bump: null };
    function loadHiRes(i) {
      if (hi.work === i) return;
      dropHiRes();
      const width = S.light ? 1536 : coarse ? 2048 : 4096;
      const cs = paintCanvases(i, width, !S.light);
      const m = built.canvasMats[i];
      const tx = new THREE.CanvasTexture(cs.color);
      tx.colorSpace = THREE.SRGBColorSpace;
      tx.anisotropy = r.capabilities.getMaxAnisotropy();
      const bp = cs.bump ? new THREE.CanvasTexture(cs.bump) : null;
      m.mat.map = tx;
      m.mat.bumpMap = bp;
      m.mat.bumpScale = 1.2;
      m.mat.needsUpdate = true;
      hi = { work: i, tex: tx, bump: bp };
      hires.hidden = false;
      draw();
    }
    function dropHiRes() {
      if (hi.work < 0) return;
      const m = built.canvasMats[hi.work];
      m.mat.map = m.low;
      m.mat.bumpMap = null;
      m.mat.needsUpdate = true;
      hi.tex.dispose();
      if (hi.bump) hi.bump.dispose();
      hi = { work: -1, tex: null, bump: null };
      hires.hidden = true;
    }

    // 巡回
    const ORDER = [0, 2, 3, 1, SCULPTURE, 4, 5];
    let stopIndex = -1;
    function stopDist(i) {
      const p = PAINTINGS[i];
      const tv = Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2);
      return Math.max(1.2, Math.max(p.h / (2 * tv), p.w / (2 * tv * cam.aspect)) * 1.3);
    }
    function goWork(i, openInfo) {
      stopIndex = ORDER.indexOf(i);
      stopLabel.textContent = `${stopIndex + 1} / ${ORDER.length}　${Wk(i).title}`;
      stopAudio();
      if (openInfo) showInfo(i);
      else if (!info.hidden) showInfo(i);
      hideHint();
      if (i === SCULPTURE) {
        let th = Math.atan2(st.x - PED.x, st.z - PED.z);
        if (!isFinite(th)) th = 0;
        O = { th, r: 1.7, y: 1.55, thT: th, rT: 1.7, yT: 1.55 };
        const pose = orbitPose();
        setMode('moving', i);
        tweenTo(pose, () => {
          setMode('orbit', i);
        });
        return;
      }
      const f = wallFrame(PAINTINGS[i]);
      const d = stopDist(i);
      F = { f, d, u: 0, v: 0, dT: d, uT: 0, vT: 0, az: 0, el: 0, azT: 0, elT: 0, dMax: d + 0.4, dMin: 0.07 };
      setTilt(false);
      setMode('moving', i);
      tweenTo(focusPose(), () => {
        setMode('focus', i);
        loadHiRes(i);
      });
    }
    function orbitPose() {
      const x = PED.x + Math.sin(O.th) * O.r;
      const z = PED.z + Math.cos(O.th) * O.r;
      return { x, z, yaw: O.th, pitch: Math.atan2(SCULPT_Y - O.y, O.r), yOff: O.y - st.eye };
    }
    function applyOrbit() {
      const p = orbitPose();
      st.x = p.x;
      st.z = p.z;
      st.yaw = p.yaw;
      st.pitch = p.pitch;
      st.yOff = p.yOff;
    }
    function leave() {
      if (mode === 'walk') return;
      let pose;
      if (mode === 'orbit' || work === SCULPTURE) {
        const th = O ? O.th : 0;
        pose = {
          x: PED.x + Math.sin(th) * 2.4,
          z: PED.z + Math.cos(th) * 2.4,
          yaw: th,
          pitch: -0.03,
          yOff: 0,
        };
      } else {
        const f = F.f;
        const p = f.C.clone().addScaledVector(f.N, stopDist(work) + 0.9);
        pose = { x: p.x, z: p.z, yaw: f.yaw, pitch: -0.03, yOff: 0 };
        setTilt(false);
      }
      setMode('moving', -1);
      dropHiRes();
      stopAudio();
      tweenTo(pose, () => {
        setMode('walk', -1);
      });
    }
    function setMode(m, i) {
      mode = m;
      if (i != null) work = i;
      const inWork = m === 'focus' || m === 'orbit' || (m === 'moving' && work >= 0);
      focusCtl.hidden = !inWork;
      eyeSeg.hidden = inWork;
      canvas.style.touchAction = m === 'focus' || m === 'orbit' ? 'none' : 'pan-y';
      $('tilt-toggle').hidden = $('face').hidden = m === 'orbit' || work === SCULPTURE;
      if (m === 'focus' || m === 'orbit') {
        showHint(
          m === 'orbit'
            ? coarse
              ? 'スワイプで回り込む／ピンチで近づく'
              : 'ドラッグで回り込む／スクロールで近づく'
            : coarse
              ? 'ピンチで近づく／スワイプで動かす／2本指で角度'
              : 'スクロールで近づく／ドラッグで動かす／右ドラッグで角度',
        );
      }
      if (m === 'walk') updateStopLabel();
    }
    $('prev-stop').addEventListener('click', () => {
      goWork(ORDER[(stopIndex < 0 ? 0 : stopIndex - 1 + ORDER.length) % ORDER.length]);
    });
    $('next-stop').addEventListener('click', () => {
      goWork(ORDER[(stopIndex + 1) % ORDER.length]);
    });
    $('zoom-in').addEventListener('click', () => {
      zoomAt(0.6, 0, 0);
    });
    $('zoom-out').addEventListener('click', () => {
      zoomAt(1 / 0.6, 0, 0);
    });
    $('leave').addEventListener('click', leave);
    function setTilt(on) {
      tiltMode = on;
      $('tilt-toggle').setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    $('tilt-toggle').addEventListener('click', () => {
      setTilt(!tiltMode);
      if (tiltMode) showHint(coarse ? 'スワイプで角度を変える' : 'ドラッグで角度を変える');
    });
    $('face').addEventListener('click', () => {
      if (mode === 'focus') {
        F.azT = 0;
        F.elT = 0;
        wake();
      }
    });
    $('info-toggle').addEventListener('click', () => {
      if (info.hidden && work >= 0) showInfo(work);
      else hideInfo();
    });

    function updateStopLabel() {
      stopLabel.textContent =
        stopIndex >= 0 ? `${stopIndex + 1} / ${ORDER.length}　${Wk(ORDER[stopIndex]).title}` : T().tour;
    }

    // 作品の説明
    let infoWork = -1;
    function showInfo(i) {
      const w = Wk(i);
      const u = T();
      infoWork = i;
      info.setAttribute('lang', S.lang);
      $('info-no').textContent = `ANNEXE Nº 000　${ORDER.indexOf(i) + 1} / ${ORDER.length}`;
      $('info-title').textContent = w.title;
      $('info-meta').textContent = `${u.artist}｜${w.year}｜${w.medium}｜${w.size}`;
      $('info-text').textContent = w.text;
      $('info-foot').textContent = u.foot;
      setAudioButton(speakingWork === i);
      info.hidden = false;
      plate.hidden = true;
      $('info-toggle').setAttribute('aria-expanded', 'true');
    }
    function hideInfo() {
      info.hidden = true;
      plate.hidden = false;
      $('info-toggle').setAttribute('aria-expanded', 'false');
      stopAudio();
    }
    $('info-close').addEventListener('click', hideInfo);

    // 字幕付きの音声解説
    const cap = $('caption');
    let speakingWork = -1;
    let capTimer = null;
    const audioNote = $('audio-note');
    function sentences(t) {
      return (t.match(/[^。．.!?！？]+[。．.!?！？]?/g) || [t])
        .map(x => {
          return x.trim();
        })
        .filter(Boolean);
    }
    function setAudioButton(on) {
      const b = $('audio-btn');
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? `■ ${T().stop}` : `▶ ${T().listen}`;
    }
    function showCap(text) {
      cap.textContent = text;
      cap.hidden = false;
      cap.setAttribute('lang', S.lang);
    }
    function stopAudio() {
      if (window.speechSynthesis) {
        try {
          speechSynthesis.cancel();
        } catch {}
      }
      clearTimeout(capTimer);
      speakingWork = -1;
      cap.hidden = true;
      setAudioButton(false);
    }
    function playAudio(i) {
      stopAudio();
      const w = Wk(i);
      const parts = [w.title].concat(sentences(w.text));
      let n = 0;
      speakingWork = i;
      setAudioButton(true);
      function timed() {
        if (speakingWork !== i) return;
        if (n >= parts.length) {
          stopAudio();
          return;
        }
        const p = parts[n++];
        showCap(p);
        capTimer = setTimeout(timed, 1200 + p.length * (S.lang === 'en' ? 60 : 140));
      }
      if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
        audioNote.textContent = T().noVoice;
        audioNote.hidden = false;
        timed();
        return;
      }
      audioNote.hidden = true;
      const lang = LANG_CODE[S.lang];
      const voices = speechSynthesis.getVoices() || [];
      let v = null;
      for (let k = 0; k < voices.length; k++) {
        const vl = (voices[k].lang || '').replace('_', '-').toLowerCase();
        if (vl.indexOf(lang.slice(0, 2).toLowerCase()) === 0) {
          v = voices[k];
          if (vl === lang.toLowerCase()) break;
        }
      }
      parts.forEach((p, idx) => {
        const u = new SpeechSynthesisUtterance(p);
        u.lang = lang;
        if (v) u.voice = v;
        u.rate = S.lang === 'ja' ? 1 : 0.95;
        u.onstart = function () {
          if (speakingWork === i) showCap(p);
        };
        if (idx === parts.length - 1) {
          u.onend = function () {
            if (speakingWork === i) stopAudio();
          };
        }
        u.onerror = function (ev) {
          if (ev && ev.error === 'interrupted') return;
          if (speakingWork === i) {
            audioNote.textContent = T().noVoice;
            audioNote.hidden = false;
            n = idx;
            timed();
          }
        };
        speechSynthesis.speak(u);
      });
    }
    $('audio-btn').addEventListener('click', () => {
      if (speakingWork >= 0) stopAudio();
      else if (infoWork >= 0) playAudio(infoWork);
    });

    // 表示と支援
    const panel = $('a11y');
    const panelBtn = $('a11y-btn');
    function openPanel(on) {
      panel.hidden = !on;
      panelBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
      if (on) $('opt-instant').focus();
    }
    panelBtn.addEventListener('click', () => {
      openPanel(panel.hidden);
    });
    $('a11y-close').addEventListener('click', () => {
      openPanel(false);
      panelBtn.focus();
    });
    function applySettings() {
      stage.classList.toggle('a11y-large', S.large);
      stage.classList.toggle('a11y-contrast', S.contrast);
      $('opt-instant').checked = S.instant;
      $('opt-light').checked = S.light;
      $('opt-large').checked = S.large;
      $('opt-contrast').checked = S.contrast;
    }
    function changed(what) {
      saveSettings();
      applySettings();
      if (what === 'light') {
        applyLight(r, built.scene, S.light, normalRatio);
        if (hi.work >= 0) {
          const w = hi.work;
          dropHiRes();
          loadHiRes(w);
        }
        draw();
      }
    }
    [
      ['opt-instant', 'instant'],
      ['opt-light', 'light'],
      ['opt-large', 'large'],
      ['opt-contrast', 'contrast'],
    ].forEach(o => {
      $(o[0]).addEventListener('change', e => {
        S[o[1]] = e.target.checked;
        changed(o[1]);
      });
    });

    applySettings();
    updateStopLabel();

    // 目線の高さ
    const bStand = $('eye-stand');
    const bChair = $('eye-chair');
    function setEye(h) {
      eyeTarget = h;
      bStand.setAttribute('aria-pressed', h > 1.4 ? 'true' : 'false');
      bChair.setAttribute('aria-pressed', h > 1.4 ? 'false' : 'true');
      if (reduce) {
        st.eye = h;
        draw();
      } else wake();
    }
    bStand.addEventListener('click', () => {
      setEye(1.6);
    });
    bChair.addEventListener('click', () => {
      setEye(1.15);
    });

    let hintTimer = null;
    function hideHint() {
      hint.classList.add('gone');
    }
    function showHint(text) {
      hint.textContent = word(text);
      hint.classList.remove('gone');
      clearTimeout(hintTimer);
      hintTimer = setTimeout(hideHint, 3200);
    }

    // マウスとタッチ
    const pointers = {};
    let drag = null;
    let pinch = null;
    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hitPoint = new THREE.Vector3();
    function toNdc(cx, cy) {
      const rc = canvas.getBoundingClientRect();
      return [((cx - rc.left) / rc.width) * 2 - 1, -((cy - rc.top) / rc.height) * 2 + 1];
    }
    canvas.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' && e.button !== 0 && !(e.button === 2 && mode === 'focus')) return;
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {}
      const ids = Object.keys(pointers);
      if (ids.length === 2 && (mode === 'focus' || mode === 'orbit')) {
        const a = pointers[ids[0]];
        const b = pointers[ids[1]];
        pinch = {
          d: Math.hypot(a.x - b.x, a.y - b.y),
          mx: (a.x + b.x) / 2,
          my: (a.y + b.y) / 2,
          intent: null,
          acc: 0,
          accD: 0,
          accM: 0,
        };
        drag = null;
        return;
      }
      drag = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        sx: e.clientX,
        sy: e.clientY,
        t: performance.now(),
        moved: false,
        type: e.pointerType,
        tilt: e.button === 2 || e.shiftKey,
      };
      canvas.classList.add('grabbing');
    });
    canvas.addEventListener('pointermove', e => {
      if (!pointers[e.pointerId]) return;
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (pinch) {
        const ids = Object.keys(pointers);
        if (ids.length < 2) return;
        const a = pointers[ids[0]];
        const b = pointers[ids[1]];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        const dd = d - pinch.d;
        const dm = Math.hypot(mx - pinch.mx, my - pinch.my);
        // 2本指の操作は、始めの動きで決める。間隔が変われば拡大、同じ向きに動けば角度
        if (!pinch.intent) {
          pinch.accD += Math.abs(dd);
          pinch.accM += dm;
          if (pinch.accD + pinch.accM > 10) {
            pinch.intent = mode === 'focus' && pinch.accM > pinch.accD * 1.6 ? 'tilt' : 'zoom';
          }
        }
        if (pinch.intent === 'zoom' && d > 0 && pinch.d > 0) {
          const n = toNdc(mx, my);
          zoomAt(Math.pow(pinch.d / d, 2.2), n[0], n[1]);
          if (mode === 'focus') {
            F.d = F.dT;
            F.u = F.uT;
            F.v = F.vT;
          } else if (mode === 'orbit') {
            O.r = O.rT;
          }
        } else if (pinch.intent === 'tilt') {
          tiltBy((mx - pinch.mx) * 1.3, (my - pinch.my) * 1.3);
        }
        pinch.d = d;
        pinch.mx = mx;
        pinch.my = my;
        return;
      }
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      drag.x = e.clientX;
      drag.y = e.clientY;
      if (Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 6) {
        drag.moved = true;
        hideHint();
      }
      if (!drag.moved) return;
      if (mode === 'focus' && (drag.tilt || tiltMode)) {
        tiltBy(dx, dy);
        return;
      }
      if (mode === 'focus' || mode === 'orbit') {
        panBy(dx, dy);
        return;
      }
      if (mode === 'moving') return;
      tween = null;
      st.yaw += dx * (drag.type === 'touch' ? 0.006 : 0.0045);
      if (drag.type !== 'touch') st.pitch = Math.max(-0.7, Math.min(0.6, st.pitch + dy * 0.003));
      draw();
    });
    function up(e, cancelled) {
      delete pointers[e.pointerId];
      if (pinch) {
        if (Object.keys(pointers).length < 2) pinch = null;
        drag = null;
        canvas.classList.remove('grabbing');
        return;
      }
      if (!drag || e.pointerId !== drag.id) return;
      const click = !cancelled && !drag.moved && performance.now() - drag.t < 450;
      drag = null;
      canvas.classList.remove('grabbing');
      if (click) pick(e);
    }
    canvas.addEventListener('pointerup', e => {
      up(e, false);
    });
    canvas.addEventListener('pointercancel', e => {
      up(e, true);
    });
    canvas.addEventListener(
      'wheel',
      e => {
        if (mode !== 'focus' && mode !== 'orbit') return;
        e.preventDefault();
        const dy = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
        const n = toNdc(e.clientX, e.clientY);
        zoomAt(Math.exp(dy * 0.0016), n[0], n[1]);
      },
      { passive: false },
    );
    canvas.addEventListener('contextmenu', e => {
      if (mode === 'focus') e.preventDefault();
    });
    canvas.addEventListener('dblclick', e => {
      if (mode !== 'focus') return;
      const n = toNdc(e.clientX, e.clientY);
      zoomAt(0.45, n[0], n[1]);
    });

    function pick(e) {
      const n = toNdc(e.clientX, e.clientY);
      ndc.set(n[0], n[1]);
      ray.setFromCamera(ndc, cam);
      const hits = ray.intersectObjects(built.pickables, false);
      if (hits.length) {
        const o = hits[0].object;
        const i = o.userData.work;
        if (i != null) {
          if (o.userData.label) {
            goWork(i, true);
            return;
          }
          if (i === work && (mode === 'focus' || mode === 'orbit')) {
            if (mode === 'focus') zoomAt(0.55, n[0], n[1]);
            return;
          }
          goWork(i, false);
          return;
        }
      }
      if (mode !== 'walk') return;
      if (
        ray.ray.intersectPlane(floorPlane, hitPoint) &&
        Math.abs(hitPoint.x) < W - 0.3 &&
        hitPoint.z > D + 0.3 &&
        hitPoint.z < FRONT - 0.3
      ) {
        let tx = hitPoint.x;
        let tz = hitPoint.z;
        const dx = tx - st.x;
        const dz = tz - st.z;
        const dd = Math.hypot(dx, dz);
        if (dd > 1.2) {
          tx -= (dx / dd) * 0.6;
          tz -= (dz / dd) * 0.6;
        }
        tweenTo({ x: tx, z: tz }, null);
        hideHint();
      }
    }

    // キーボード
    const KEYMAP = {
      ArrowUp: 'f',
      KeyW: 'f',
      ArrowDown: 'b',
      KeyS: 'b',
      ArrowLeft: 'l',
      KeyA: 'l',
      ArrowRight: 'r',
      KeyD: 'r',
    };
    canvas.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (!panel.hidden) openPanel(false);
        else if (!info.hidden) hideInfo();
        else leave();
        e.preventDefault();
        return;
      }
      if (e.key === 'Enter') {
        goWork(ORDER[(stopIndex + 1) % ORDER.length]);
        e.preventDefault();
        return;
      }
      if (e.key === 'i' || e.key === 'I') {
        if (info.hidden && work >= 0) showInfo(work);
        else hideInfo();
        e.preventDefault();
        return;
      }
      if (e.key === '+' || e.key === '=') {
        zoomAt(0.7, 0, 0);
        e.preventDefault();
        return;
      }
      if (e.key === '-' || e.key === '_') {
        zoomAt(1 / 0.7, 0, 0);
        e.preventDefault();
        return;
      }
      const k = KEYMAP[e.code];
      if (!k) return;
      e.preventDefault();
      keys[k] = true;
      keys.shift = e.shiftKey;
      hideHint();
      wake();
    });
    canvas.addEventListener('keyup', e => {
      const k = KEYMAP[e.code];
      if (k) keys[k] = false;
    });
    canvas.addEventListener('blur', () => {
      keys = {};
    });
    function anyKey() {
      return keys.f || keys.b || keys.l || keys.r;
    }

    // 描画
    function draw() {
      fit(r, canvas, cam);
      const f = Math.cos(st.pitch);
      const y = st.eye + st.yOff;
      cam.position.set(st.x, y, st.z);
      cam.lookAt(st.x - Math.sin(st.yaw) * f, y + Math.sin(st.pitch), st.z - Math.cos(st.yaw) * f);
      r.render(built.scene, cam);
      stage.classList.add('ready');
    }
    function settling() {
      if (tween || anyKey() || Math.abs(eyeTarget - st.eye) > 0.001) return true;
      if (
        mode === 'focus' &&
        (Math.abs(F.dT - F.d) > 1e-4 ||
          Math.abs(F.uT - F.u) > 1e-4 ||
          Math.abs(F.vT - F.v) > 1e-4 ||
          Math.abs(F.azT - F.az) > 1e-4 ||
          Math.abs(F.elT - F.el) > 1e-4)
      ) {
        return true;
      }
      if (
        mode === 'orbit' &&
        (Math.abs(O.thT - O.th) > 1e-4 || Math.abs(O.rT - O.r) > 1e-4 || Math.abs(O.yT - O.y) > 1e-4)
      ) {
        return true;
      }
      return false;
    }
    function frame(now) {
      const dt = last === null ? 0 : Math.min((now - last) / 1000, 0.1);
      last = now;
      const k = S.instant ? 1 : Math.min(1, dt * 9);
      if (tween) {
        tween.t += dt / tween.dur;
        const e = ease(Math.min(1, tween.t));
        const a = tween.f;
        const b = tween.t2;
        st.x = a.x + (b.x - a.x) * e;
        st.z = a.z + (b.z - a.z) * e;
        st.yaw = a.yaw + (b.yaw - a.yaw) * e;
        st.pitch = a.pitch + (b.pitch - a.pitch) * e;
        st.yOff = a.yOff + (b.yOff - a.yOff) * e;
        if (tween.t >= 1) {
          const done = tween.done;
          tween = null;
          if (done) done();
        }
      } else if (mode === 'focus') {
        F.d += (F.dT - F.d) * k;
        F.u += (F.uT - F.u) * k;
        F.v += (F.vT - F.v) * k;
        if (anyKey()) {
          if (keys.shift) {
            if (keys.l) F.azT = Math.min(AZ, F.azT + 1.2 * dt);
            if (keys.r) F.azT = Math.max(-AZ, F.azT - 1.2 * dt);
            if (keys.f) F.elT = Math.min(EL, F.elT + 1 * dt);
            if (keys.b) F.elT = Math.max(-EL, F.elT - 1 * dt);
          } else {
            const s = F.d * 1.2 * dt;
            if (keys.l) F.uT -= s;
            if (keys.r) F.uT += s;
            if (keys.f) F.vT += s;
            if (keys.b) F.vT -= s;
            clampFocus();
          }
        }
        F.az += (F.azT - F.az) * k;
        F.el += (F.elT - F.el) * k;
        applyFocus();
      } else if (mode === 'orbit') {
        if (anyKey()) {
          if (keys.l) O.thT -= 1.4 * dt;
          if (keys.r) O.thT += 1.4 * dt;
          if (keys.f) O.rT = Math.max(0.45, O.rT - 1.2 * dt);
          if (keys.b) O.rT = Math.min(2.6, O.rT + 1.2 * dt);
        }
        O.th += (O.thT - O.th) * k;
        O.r += (O.rT - O.r) * k;
        O.y += (O.yT - O.y) * k;
        applyOrbit();
      } else if (mode === 'walk' && anyKey()) {
        if (keys.l) st.yaw += 1.5 * dt;
        if (keys.r) st.yaw -= 1.5 * dt;
        const sp = (keys.f ? 1.7 : 0) - (keys.b ? 1.7 : 0);
        st.x -= Math.sin(st.yaw) * sp * dt;
        st.z -= Math.cos(st.yaw) * sp * dt;
      }
      st.eye += (eyeTarget - st.eye) * (S.instant ? 1 : Math.min(1, dt * 3));
      if (mode === 'walk') clampWalk();
      draw();
      if (settling() && !document.hidden) {
        requestAnimationFrame(frame);
      } else {
        running = false;
        last = null;
      }
    }
    function wake() {
      if (!running) {
        running = true;
        last = null;
        requestAnimationFrame(frame);
      }
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && settling()) wake();
    });
    draw();
    if (window.ResizeObserver) {
      new ResizeObserver(() => {
        draw();
      }).observe(canvas);
    }
  })();
})();
