/* DotoriLab · Kinema — 테마 전환, 4단계 워크플로우 도판, 6종 화면 라이트박스, 릴리스 조회 */
(function () {
  "use strict";

  /* 공통 6종 스크린샷 아카이브 (화면 도감 + 라이트박스 단일 데이터) */
  var ATLAS_SHOTS = [
    {
      src: "images/project.png",
      code: "FIG 01 / 06 · PROJECT",
      title: "시작 화면",
      alt: "Kinema 시작 화면: 고정 팔, 바퀴 로봇, 4족 보행, 빈 작업대 틀 카드와 최근 작업대, 이 PC 사양",
      caption: "고정 팔, 바퀴 로봇, 4족 보행, 빈 작업대 중 하나를 고르거나 기존 URDF·MJCF 모델을 불러옵니다. 오른쪽 카드에서 CPU 코어 수와 기록 폴더 사용량을 함께 확인합니다."
    },
    {
      src: "images/assembly.png",
      code: "FIG 02 / 06 · ASSEMBLY",
      title: "3D 조립과 4항목 검사",
      alt: "Kinema 조립 화면: 부품 트리, PBR 3D 치수선, 자유도 3·질량 3.40 kg 표시, 4항목 조립 검사 결과",
      caption: "받침대, 링크, 관절, 바퀴, 다리, 그리퍼를 카드로 이어 붙입니다. PBR 3D 뷰에서 자유도·질량·치수를 확인하고, 단일 루트·끊긴 부품·작업 부위·겹침 4항목을 학습 전에 검사합니다."
    },
    {
      src: "images/scene.png",
      code: "FIG 03 / 06 · TASK & SCENE",
      title: "과제 선택과 3D 목표 배치 상자",
      alt: "Kinema 과제 화면: 도달, 이동, 균형, 보행, 집어서 넣기, 배달 체인 선택과 3D 목표 배치 범위 상자",
      caption: "6종 과제 중 하나를 고르고 목표가 무작위로 나타날 3D 배치 범위 상자와 성공 거리·유지 스텝을 화면에서 직접 지정합니다."
    },
    {
      src: "images/train.png",
      code: "FIG 04 / 06 · RL TRAIN & REPLAY",
      title: "강화학습과 실시간 3D 정책 재생",
      alt: "Kinema 학습 화면: 3D 정책 재생, 손끝 궤적, 성공률·평균 보상·판 길이·속도 지표 카드와 학습 곡선",
      caption: "CPU 병렬 학습 중 현재 정책의 한 판 수행을 3D로 실시간 재생합니다. 손끝 궤적, 자세 잔상, 성공률·보상·속도 지표를 한 화면에서 확인합니다."
    },
    {
      src: "images/monitor.png",
      code: "FIG 05 / 06 · EXPERIMENT NOTE",
      title: "실험 노트와 비교",
      alt: "Kinema 실험 노트 화면: 실험 목록, 평가 성공률 100%, 성공률 곡선, 자동 저장 메모, 바뀐 설정, AI 조언",
      caption: "실험 기록을 시간순으로 모아 보고 Ctrl+클릭으로 두 실험의 곡선과 바뀐 설정을 비교합니다. 끝난 모델에서 이어 학습하거나 메모와 선택형 AI 조언을 남깁니다."
    },
    {
      src: "images/settings.png",
      code: "FIG 06 / 06 · TRAIN SETTINGS",
      title: "알고리즘과 제약 설정",
      alt: "Kinema 학습 설정 화면: SAC·PPO·TD3 알고리즘, 학습 스텝, 학습률 변화, 병렬 환경 수, 명령 방식과 제약 벌점",
      caption: "SAC·PPO·TD3 알고리즘, 학습률 일정·선형 감소, 병렬 환경 수, 부품 그룹 명령 방식과 토크·관절 한계·과속 제약 벌점을 세밀하게 제어합니다."
    }
  ];

  /* 히어로 4단계 워크플로우 도판 (조립 -> 물리·과제 -> 강화학습 -> 달성·기록) */
  var WORKFLOW_STEPS = [
    {
      atlasIndex: 1,
      code: "PLATE 01 / 04 · ASSEMBLY",
      title: "부품 트리, 3D 치수선, 자동 조립 검사",
      src: "images/assembly.png",
      alt: ATLAS_SHOTS[1].alt,
      caption: "받침대, 링크, 회전·직선 관절, 바퀴, 다리, 그리퍼를 카드로 이어 붙입니다. PBR 3D 뷰에서 자유도와 질량, 치수를 바로 확인하고 4항목 조립 검사가 연결 오류를 학습 전에 걸러냅니다.",
      specs: [
        { k: "MODEL TREE", v: "4 부품 · 3 관절" },
        { k: "KINEMATICS", v: "자유도 3 · 질량 3.40 kg" },
        { k: "IMPORT", v: "URDF · MJCF 직접 불러오기" },
        { k: "VALIDATION", v: "루트·연결·역할·겹침 4항목 검사" }
      ]
    },
    {
      atlasIndex: 2,
      code: "PLATE 02 / 04 · SIMULATION & TASK",
      title: "6종 과제 선택과 3D 목표 배치 범위 상자",
      src: "images/scene.png",
      alt: ATLAS_SHOTS[2].alt,
      caption: "도달, 이동, 균형, 보행, 집어서 넣기, 배달 체인 중 하나를 고릅니다. 목표가 무작위로 생성될 3D 상자 크기와 성공 거리·유지 스텝을 화면에서 직접 조정합니다.",
      specs: [
        { k: "TASK PRESETS", v: "도달·이동·균형·보행 등 6종" },
        { k: "GOAL VOLUME", v: "3D 배치 상자 (x·y·z m)" },
        { k: "QUADRUPED", v: "quad_v2 (생존율 1.00)" },
        { k: "SUCCESS RULE", v: "허용 반경 0.03 m · 유지 스텝" }
      ]
    },
    {
      atlasIndex: 3,
      code: "PLATE 03 / 04 · RL POLICY REPLAY",
      title: "CPU 병렬 학습과 실시간 3D 손끝 궤적 재생",
      src: "images/train.png",
      alt: ATLAS_SHOTS[3].alt,
      caption: "숫자 곡선만 기다리지 않고 학습 중인 정책의 움직임을 3D로 실시간 확인합니다. 손끝 궤적과 자세 잔상을 겹쳐 보며, 느린 PC에서는 보기 스위치를 꺼 CPU를 학습에 집중합니다.",
      specs: [
        { k: "ALGORITHMS", v: "SAC · PPO · TD3 (CPU 병렬)" },
        { k: "OBSERVATION", v: "손끝 궤적 · 자세 잔상 · 여러 판" },
        { k: "CONTINUITY", v: "일시정지 · 이어서 학습 지원" },
        { k: "SIDE EFFECT", v: "재생 켜고 꺼도 동일 학습 결과" }
      ]
    },
    {
      atlasIndex: 4,
      code: "PLATE 04 / 04 · EXPERIMENT NOTE",
      title: "평가 성공률 100%, 두 실험 겹쳐 비교와 AI 조언",
      src: "images/monitor.png",
      alt: ATLAS_SHOTS[4].alt,
      caption: "끝난 실험을 시간순으로 기록하고 Ctrl+클릭으로 두 실험의 성공률 곡선과 바뀐 설정을 대조합니다. 자동 저장 메모를 남기거나 동의 시 선택형 AI 조언을 호출할 수 있습니다.",
      specs: [
        { k: "EVALUATION", v: "평가 성공률 · 곡선 겹쳐 비교" },
        { k: "RESUME", v: "완료 모델에서 새 설정으로 이어 학습" },
        { k: "AI ADVISOR", v: "분석가 2명 일치 제안만 (선택)" },
        { k: "LOCAL DATA", v: "문서\\Kinema 로컬 영구 보관" }
      ]
    }
  ];

  /* 1. 라이트/다크 전환 (시스템 prefers-color-scheme 자동 추종 + 수동 토글) */
  (function initTheme() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    var label = btn.querySelector(".theme-label");
    var root = document.documentElement;
    var mq = window.matchMedia("(prefers-color-scheme: dark)");

    function readSaved() {
      try { return localStorage.getItem("kinema-theme"); } catch (_) { return null; }
    }
    function writeSaved(val) {
      try { localStorage.setItem("kinema-theme", val); } catch (_) {}
    }

    function currentEffective() {
      var explicit = root.getAttribute("data-theme");
      if (explicit === "dark" || explicit === "light") return explicit;
      return mq.matches ? "dark" : "light";
    }

    function syncLabel() {
      var eff = currentEffective();
      var nextText = eff === "dark" ? "라이트" : "다크";
      if (label) {
        label.textContent = nextText;
      } else {
        btn.textContent = nextText;
      }
      btn.setAttribute("aria-label", eff === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환");
    }

    var saved = readSaved();
    if (saved === "dark" || saved === "light") {
      root.setAttribute("data-theme", saved);
    }
    syncLabel();

    btn.addEventListener("click", function () {
      var next = currentEffective() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      writeSaved(next);
      syncLabel();
    });

    if (mq.addEventListener) {
      mq.addEventListener("change", syncLabel);
    }
  })();

  /* 2. 라이트박스 확대 보기 (6종 도판 전체 탐색 + 키보드 접근성) */
  var openLightbox = function () {};

  (function initLightbox() {
    var modal = document.getElementById("lightbox");
    var img = document.getElementById("lb-img");
    var code = document.getElementById("lb-code");
    var title = document.getElementById("lb-title");
    var caption = document.getElementById("lb-caption");
    var prevBtn = document.getElementById("lb-prev");
    var nextBtn = document.getElementById("lb-next");
    var closeBtn = document.getElementById("lb-close");
    if (!modal || !img || !code || !title || !caption) return;

    var current = 0;
    var lastTrigger = null;

    function render(index) {
      var len = ATLAS_SHOTS.length;
      current = ((index % len) + len) % len;
      var item = ATLAS_SHOTS[current];
      img.src = item.src;
      img.alt = item.alt;
      code.textContent = item.code;
      title.textContent = item.title;
      caption.textContent = item.caption;
    }

    function close() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.classList.remove("lb-open");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    openLightbox = function (index, trigger) {
      lastTrigger = trigger || document.activeElement;
      render(index);
      modal.hidden = false;
      document.body.classList.add("lb-open");
      if (closeBtn) closeBtn.focus();
    };

    if (prevBtn) prevBtn.addEventListener("click", function () { render(current - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { render(current + 1); });

    modal.querySelectorAll("[data-lb-close]").forEach(function (el) {
      el.addEventListener("click", close);
    });

    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        render(current - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        render(current + 1);
      }
    });

    document.querySelectorAll(".atlas-card[data-atlas-index]").forEach(function (card) {
      card.addEventListener("click", function () {
        var idx = parseInt(card.getAttribute("data-atlas-index"), 10);
        if (!isNaN(idx)) openLightbox(idx, card);
      });
    });
  })();

  /* 3. 히어로 4단계 워크플로우 도판 전환 */
  (function initWorkflow() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".stage-tab[role='tab']"));
    var panel = document.getElementById("wf-panel");
    var code = document.getElementById("wf-code");
    var title = document.getElementById("wf-title");
    var img = document.getElementById("wf-img");
    var caption = document.getElementById("wf-caption");
    var specs = document.getElementById("wf-specs");
    var viewport = document.getElementById("wf-viewport");
    var zoomBtn = document.getElementById("wf-zoom");
    if (!tabs.length || !panel || !img || !specs) return;

    var activeStep = 0;
    var switchTimer = 0;
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function renderSpecs(list) {
      specs.textContent = "";
      list.forEach(function (pair) {
        var box = document.createElement("div");
        var dt = document.createElement("dt");
        dt.textContent = pair.k;
        var dd = document.createElement("dd");
        dd.textContent = pair.v;
        box.append(dt, dd);
        specs.appendChild(box);
      });
    }

    function activate(index, focusTab) {
      var step = WORKFLOW_STEPS[index];
      if (!step) return;
      activeStep = index;

      tabs.forEach(function (tab, i) {
        var selected = i === index;
        tab.setAttribute("aria-selected", selected ? "true" : "false");
        tab.setAttribute("tabindex", selected ? "0" : "-1");
      });

      panel.setAttribute("aria-labelledby", tabs[index].id);
      if (code) code.textContent = step.code;
      if (title) title.textContent = step.title;
      if (caption) caption.textContent = step.caption;
      renderSpecs(step.specs);

      clearTimeout(switchTimer);
      if (reducedMotion.matches || !viewport) {
        img.src = step.src;
        img.alt = step.alt;
      } else {
        viewport.classList.add("is-switching");
        switchTimer = setTimeout(function () {
          img.src = step.src;
          img.alt = step.alt;
          viewport.classList.remove("is-switching");
        }, 90);
      }

      if (focusTab) tabs[index].focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { activate(i, false); });
      tab.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          activate((i + 1) % tabs.length, true);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          activate((i - 1 + tabs.length) % tabs.length, true);
        } else if (e.key === "Home") {
          e.preventDefault();
          activate(0, true);
        } else if (e.key === "End") {
          e.preventDefault();
          activate(tabs.length - 1, true);
        }
      });
    });

    function openCurrentInLightbox(trigger) {
      var step = WORKFLOW_STEPS[activeStep];
      if (step) openLightbox(step.atlasIndex, trigger);
    }

    if (viewport) {
      viewport.addEventListener("click", function () { openCurrentInLightbox(viewport); });
    }
    if (zoomBtn) {
      zoomBtn.addEventListener("click", function () { openCurrentInLightbox(zoomBtn); });
    }
  })();

  /* 4. SHA-256 복사 버튼 */
  (function initShaCopy() {
    var btn = document.getElementById("copy-sha");
    var val = document.getElementById("sha-val");
    if (!btn || !val) return;

    function done() {
      btn.textContent = "복사됨";
      setTimeout(function () { btn.textContent = "복사"; }, 1800);
    }

    btn.addEventListener("click", function () {
      var text = val.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {
          btn.textContent = "직접 복사";
        });
        return;
      }
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        done();
      } catch (_) {
        btn.textContent = "직접 복사";
      }
    });
  })();

  /* 5. GitHub Releases 목록 점진 갱신 (오프라인·제한 시 정적 v1.2.0~v1.0.0 유지) */
  (function initReleases() {
    var ul = document.getElementById("vlist");
    if (!ul || typeof fetch !== "function") return;

    function makeLink(text, href) {
      var a = document.createElement("a");
      a.textContent = text;
      a.href = href;
      return a;
    }

    fetch("https://api.github.com/repos/DotoriLab/Kinema/releases?per_page=20")
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (rels) {
        rels = rels.filter(function (r) { return !r.draft && !r.prerelease; });
        if (!rels.length) return;
        var verBadge = document.getElementById("ver-badge");
        if (verBadge) verBadge.textContent = rels[0].tag_name;
        var verInline = document.getElementById("ver-inline");
        if (verInline) verInline.textContent = rels[0].tag_name;

        ul.textContent = "";
        rels.forEach(function (rel) {
          var li = document.createElement("li");
          var b = document.createElement("b");
          b.textContent = rel.tag_name;
          var d = document.createElement("span");
          d.className = "when";
          d.textContent = (rel.published_at || "").slice(0, 10);
          var note = document.createElement("span");
          note.className = "ver-note";
          note.textContent = rel.name || rel.tag_name;
          li.append(b, d, note);

          var exe = (rel.assets || []).find(function (x) { return /Setup.*\.exe$/i.test(x.name); });
          if (exe) {
            li.append(makeLink(exe.name, exe.browser_download_url));
          }
          li.append(makeLink("릴리스 노트", rel.html_url));
          ul.appendChild(li);
        });
      })
      .catch(function () {
        /* 정적 기본 목록을 그대로 유지한다 */
      });
  })();
})();
