/* لعبة «أيهما أطول صوتاً؟» — لغتي
   تسع جولات استكشاف: كل بطاقة تسمّع صوتها وتمشي عربيتها على طريقها (القصيرة قصير، والمدّ طويل).
   بعدهم اختبار من ٥ أسئلة بنفس الشكل، وعدّاد «١ من ٥»، ونتيجة في الآخر. */
(function () {
  'use strict';

  // تسع مجموعات بترتيب تعليمي: الفتحة (مَ سَ نَ) ثم الضمة (نُ لُ رُ) ثم الكسرة (رِ مِ سِ)
  var SETS = [
    { short: 'مَ', shortTag: 'فتحة', long: 'مَا', longTag: 'مدّ بالألف', a: 'r1', exShort: 'مَلِك', exLong: 'مَاء', longFull: 'مَدٌّ بِالْأَلِفِ',
      title: 'الفَتْحَة والمَدّ بِالأَلِف',
      explain: 'الْفَتْحَة: مَ صَوْتُهَا قَصِير، وَالْمَدّ بِالْأَلِف: مَا صَوْتُهَا طَوِيل.' },
    { short: 'سَ', shortTag: 'فتحة', long: 'سَا', longTag: 'مدّ بالألف', a: 'r4', exShort: 'سَمَك', exLong: 'سَاحَة', longFull: 'مَدٌّ بِالْأَلِفِ',
      title: 'الفَتْحَة والمَدّ بِالأَلِف',
      explain: 'الْفَتْحَة: سَ صَوْتُهَا قَصِير، وَالْمَدّ بِالْأَلِف: سَا صَوْتُهَا طَوِيل.' },
    { short: 'نَ', shortTag: 'فتحة', long: 'نَا', longTag: 'مدّ بالألف', a: 'r7', exShort: 'نَهَر', exLong: 'نَار', longFull: 'مَدٌّ بِالْأَلِفِ',
      title: 'الفَتْحَة والمَدّ بِالأَلِف',
      explain: 'الْفَتْحَة: نَ صَوْتُهَا قَصِير، وَالْمَدّ بِالْأَلِف: نَا صَوْتُهَا طَوِيل.' },
    { short: 'نُ', shortTag: 'ضمة', long: 'نُو', longTag: 'مدّ بالواو', a: 'r2', exShort: 'نُقْطَة', exLong: 'نُور', longFull: 'مَدٌّ بِالْوَاوِ',
      title: 'الضَّمَّة والمَدّ بِالوَاو',
      explain: 'الضَّمَّة: نُ صَوْتُهَا قَصِير، وَالْمَدّ بِالْوَاو: نُو صَوْتُهَا طَوِيل.' },
    { short: 'لُ', shortTag: 'ضمة', long: 'لُو', longTag: 'مدّ بالواو', a: 'r5', exShort: 'لُعْبَة', exLong: 'جُلُوس', longFull: 'مَدٌّ بِالْوَاوِ',
      title: 'الضَّمَّة والمَدّ بِالوَاو',
      explain: 'الضَّمَّة: لُ صَوْتُهَا قَصِير، وَالْمَدّ بِالْوَاو: لُو صَوْتُهَا طَوِيل.' },
    { short: 'رُ', shortTag: 'ضمة', long: 'رُو', longTag: 'مدّ بالواو', a: 'r8', exShort: 'رُمَّان', exLong: 'رُوح', longFull: 'مَدٌّ بِالْوَاوِ',
      title: 'الضَّمَّة والمَدّ بِالوَاو',
      explain: 'الضَّمَّة: رُ صَوْتُهَا قَصِير، وَالْمَدّ بِالْوَاو: رُو صَوْتُهَا طَوِيل.' },
    { short: 'رِ', shortTag: 'كسرة', long: 'رِي', longTag: 'مدّ بالياء', a: 'r3', exShort: 'رِجْل', exLong: 'رِيح', longFull: 'مَدٌّ بِالْيَاءِ',
      title: 'الكَسْرَة والمَدّ بِاليَاء',
      explain: 'الْكَسْرَة: رِ صَوْتُهَا قَصِير، وَالْمَدّ بِالْيَاء: رِي صَوْتُهَا طَوِيل.' },
    { short: 'مِ', shortTag: 'كسرة', long: 'مِي', longTag: 'مدّ بالياء', a: 'r6', exShort: 'مِلْح', exLong: 'مِيزَان', longFull: 'مَدٌّ بِالْيَاءِ',
      title: 'الكَسْرَة والمَدّ بِاليَاء',
      explain: 'الْكَسْرَة: مِ صَوْتُهَا قَصِير، وَالْمَدّ بِالْيَاء: مِي صَوْتُهَا طَوِيل.' },
    { short: 'سِ', shortTag: 'كسرة', long: 'سِي', longTag: 'مدّ بالياء', a: 'r9', exShort: 'سِنّ', exLong: 'كَرَاسِي', longFull: 'مَدٌّ بِالْيَاءِ',
      title: 'الكَسْرَة والمَدّ بِاليَاء',
      explain: 'الْكَسْرَة: سِ صَوْتُهَا قَصِير، وَالْمَدّ بِالْيَاء: سِي صَوْتُهَا طَوِيل.' }
  ];

  // أسئلة الاختبار: ٥ من نفس الأزواج (فتحة، ضمة، كسرة)
  var TEST = [0, 3, 6, 4, 8];

  var HINT = 'اضغط على البطاقة لتسمع الصوت';
  var AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function arNum(n) {
    return String(n).split('').map(function (d) { return AR[+d] || d; }).join('');
  }
  var TRY_AGAIN = 'لَمْ تَسِرِ السَّيَّارَةُ، حَاوِلْ مَرَّةً أُخْرَى';

  var CLIPS = [];
  SETS.forEach(function (s) { CLIPS.push(s.a + '_short', s.a + '_long'); });

  var audio = {};
  CLIPS.forEach(function (name) {
    var el = new Audio('assets/audio/' + name + '.mp3');
    el.preload = 'auto';
    audio[name] = el;
  });

  function play(name) {
    var el = audio[name];
    if (!el) return;
    try { el.currentTime = 0; } catch (e) {}
    var p = el.play();
    if (p && p.catch) p.catch(function () {});
  }

  function clipSeconds(name) {
    var el = audio[name];
    var d = el && el.duration;
    if (!d || isNaN(d) || !isFinite(d)) d = 0.6;
    return d;
  }

  var els = {
    lanes: document.getElementById('lanes'),
    hint: document.getElementById('hint'),
    startScreen: document.getElementById('startScreen'),
    startBtn: document.getElementById('startBtn'),
    nextBtn: document.getElementById('nextBtn'),
    goBtn: document.getElementById('goBtn'),
    navrow: document.querySelector('.navrow'),
    explain: document.getElementById('explain'),
    counter: document.getElementById('counter'),
    endScreen: document.getElementById('endScreen'),
    endText: document.getElementById('endText'),
    againBtn: document.getElementById('againBtn')
  };

  var laneNodes = [].slice.call(els.lanes.querySelectorAll('.lane')).map(function (lane) {
    return {
      option: lane.querySelector('.option'),
      ex: lane.querySelector('.ex'),
      glyph: lane.querySelector('.glyph'),
      tag: lane.querySelector('.tag'),
      sign: lane.querySelector('.sign'),
      road: lane.querySelector('.road'),
      car: lane.querySelector('.car'),
      isLong: false
    };
  });

  var state = { started: false, mode: 'play', setIndex: 0, qIndex: 0, score: 0, locked: false, firstTry: true };

  function resetCar(node) {
    node.car.style.transition = 'none';
    node.car.style.transform = 'translateX(0)';
    node.car.classList.add('idle');
    void node.car.offsetWidth;
  }

  // العربية تمشي طول طريقها في نفس مدة الصوت بالظبط
  function driveCar(node, seconds) {
    var max = node.road.clientWidth - node.car.offsetWidth - 26;
    if (max < 6) max = 6;
    node.car.classList.remove('idle');
    node.car.style.transition = 'transform ' + (seconds || 0.6).toFixed(2) + 's linear';
    void node.car.offsetWidth;
    node.car.style.transform = 'translateX(-' + Math.round(max) + 'px)';
  }

  // الحرفان على سطر واحد دايماً: نصغّر الخط لحد ما يناسب عرض البطاقة
  function fitGlyph(node) {
    var el = node.glyph;
    el.style.fontSize = '';
    var box = node.option.clientWidth - 12;
    var size = parseFloat(getComputedStyle(el).fontSize) || 46;
    var guard = 0;
    while (el.scrollWidth > box && size > 20 && guard++ < 24) {
      size -= 2;
      el.style.fontSize = size + 'px';
    }
  }

  function currentSet() {
    return SETS[state.mode === 'test' ? TEST[state.qIndex] : state.setIndex];
  }

  function renderSet() {
    var set = currentSet();
    document.body.classList.toggle('test', state.mode === 'test');
    laneNodes.forEach(function (node, i) {
      var useLong = i === 0;   // الطريق الطويل دايماً فوق
      node.isLong = useLong;
      node.road.classList.toggle('short', !useLong);
      node.road.classList.toggle('long', useLong);
      node.sign.className = 'sign ' + (useLong ? 'long' : 'short');
      node.sign.textContent = useLong ? 'طريق طويل' : 'طريق قصير';
      node.glyph.textContent = useLong ? set.long : set.short;
      node.tag.textContent = useLong ? set.longTag : set.shortTag;
      node.ex.textContent = useLong ? set.exLong : set.exShort;
      node.option.dataset.clip = set.a + (useLong ? '_long' : '_short');
      node.option.setAttribute('aria-label', 'بطاقة ' + (useLong ? set.long : set.short));
      node.car.style.transition = 'none';
      node.car.style.transform = 'translateX(0)';
      node.car.classList.add('idle');
      void node.car.offsetWidth;
    });
    laneNodes.forEach(fitGlyph);
    state.locked = false;
    state.firstTry = true;
    els.hint.textContent = HINT;
    els.hint.classList.remove('bad');
    els.explain.classList.add('fade');
    setTimeout(function () {
      if (state.mode === 'test') {
        els.counter.textContent = 'السُّؤَال ' + arNum(state.qIndex + 1) + ' مِنْ ٥';
        els.explain.textContent = 'أَيُّ الطَّرِيقَيْنِ فِيهِ ' + set.longFull + '؟';
        els.hint.textContent = 'اضغط على البطاقة الصح';
      } else {
        els.counter.textContent = 'الجَوْلَة ' + arNum(state.setIndex + 1) + ' مِنْ ٩';
        els.explain.textContent = set.explain;
        els.hint.textContent = HINT;
      }
      els.explain.classList.remove('fade');
    }, 140);
  }

  var hintTimer = null;
  function flashWrong() {
    els.hint.textContent = TRY_AGAIN;
    els.hint.classList.add('bad');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(function () {
      els.hint.textContent = HINT;
      els.hint.classList.remove('bad');
    }, 2600);
  }

  function handleTap(node) {
    if (!state.started || state.locked) return;
    var clip = node.option.dataset.clip;
    play(clip);
    resetCar(node);
    void node.car.offsetWidth;

    if (state.mode === 'play') {          // استكشاف حر: كل بطاقة بتمشي عربيتها
      driveCar(node, clipSeconds(clip));
      return;
    }

    // الاختبار: المدّ هو الصح، والعربية القصيرة تقف مكانها ويجرّب تاني
    if (node.isLong) {
      state.locked = true;
      driveCar(node, clipSeconds(clip));
      if (state.firstTry) state.score += 1;
      setTimeout(nextQuestion, 1500);
    } else {
      state.firstTry = false;
      flashWrong();
    }
  }

  laneNodes.forEach(function (node) {
    node.option.addEventListener('click', function () { handleTap(node); });
  });

  function startTest() {
    state.mode = 'test';
    state.qIndex = 0;
    state.score = 0;
    els.navrow.style.display = 'none';
    els.nextBtn.disabled = true;
    renderSet();
  }

  function nextQuestion() {
    state.qIndex += 1;
    if (state.qIndex >= TEST.length) { showEnd(); return; }
    renderSet();
  }

  function advance() {
    if (!state.started || state.mode === 'test') return;
    if (state.setIndex >= SETS.length - 1) { startTest(); return; }
    state.setIndex += 1;
    renderSet();
  }

  els.nextBtn.addEventListener('click', advance);
  els.goBtn.addEventListener('click', advance);

  function showEnd() {
    els.endText.textContent = 'نَتِيجَتُكَ: ' + arNum(state.score) + ' مِنْ ٥';
    els.endScreen.classList.remove('hidden');
    runConfetti();
  }

  function restart() {
    state.mode = 'play';
    state.setIndex = 0;
    state.qIndex = 0;
    state.score = 0;
    els.endScreen.classList.add('hidden');
    els.navrow.style.display = '';
    els.nextBtn.disabled = false;
    renderSet();
  }

  els.againBtn.addEventListener('click', restart);

  function runConfetti() {
    var cv = document.getElementById('confetti');
    var ctx = cv.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = cv.clientWidth || window.innerWidth;
    var h = cv.clientHeight || window.innerHeight;
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var colors = ['#E3A82B', '#F7CB57', '#2FB6AE', '#8CCDEB', '#123A63', '#FFFFFF'];
    var parts = [];
    for (var i = 0; i < 130; i++) {
      parts.push({
        x: Math.random() * w,
        y: -20 - Math.random() * h * 0.7,
        r: 3 + Math.random() * 5,
        c: colors[(Math.random() * colors.length) | 0],
        vy: 1.6 + Math.random() * 2.4,
        vx: -0.9 + Math.random() * 1.8,
        rot: Math.random() * Math.PI,
        vr: -0.12 + Math.random() * 0.24
      });
    }
    var t0 = performance.now();
    function frame(t) {
      var el = t - t0;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.02; p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = el > 2600 ? Math.max(0, 1 - (el - 2600) / 900) : 1;
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6);
        ctx.restore();
      }
      if (el < 3600) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, w, h);
    }
    requestAnimationFrame(frame);
  }

  function startGame() {
    state.started = true;
    els.startScreen.classList.add('hidden');
    renderSet();
  }

  els.startBtn.addEventListener('click', startGame);

  renderSet();
})();
