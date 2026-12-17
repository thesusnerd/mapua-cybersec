// Cyber Choices: Operation Enrollment Shield — Full-Screen 3D SOC Simulator Engine

(function () {
  const DATA = window.GAME_DATA;
  const CHARTS = window.CyberCharts;
  const SFX = window.CyberSound || {
    isMuted: () => true,
    toggleMute: () => true,
    playClick: () => {},
    playTab: () => {},
    playOptimal: () => {},
    playMixed: () => {},
    playRisky: () => {},
    playStrainedAlert: () => {}
  };
  const SAVE_KEY = "mepwe_enrollment_shield_save_v5";
  const THEME_KEY = "mepwe_ui_theme";

  const state = {
    started: false,
    finished: false,
    presenterMode: false,
    testerId: "",
    nodeIndex: 0,
    metrics: { security: 75, continuity: 75, trust: 75 },
    snapshots: [{ label: "Start", security: 75, continuity: 75, trust: 75 }],
    flags: { B1: null, B2: null, B3: null, B4: null },
    history: [],
    visited: new Set(),
    completedChecks: new Set(),
    currentChoiceMade: false,
    activeCheckIndex: -1,
    drawerOpen: false,
    trajectoryOpen: false,
    elapsedSeconds: 0,
    timerInterval: null,
    guideDismissed: false
  };

  let campus3D = null;
  const $ = (id) => document.getElementById(id);

  function clamp(val) {
    return Math.max(0, Math.min(100, val));
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function startTimer() {
    if (state.timerInterval) clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      if (state.started && !state.finished) {
        state.elapsedSeconds += 1;
        $("timer-display").textContent = formatTime(state.elapsedSeconds);
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function applyTheme(theme) {
    const t = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    const btn = $("btn-theme");
    if (btn) btn.textContent = t === "light" ? "☾ Dark" : "☀ Light";
    if (campus3D && campus3D.setTheme) campus3D.setTheme(t);
  }

  function setDrawerOpen(open) {
    state.drawerOpen = !!open;
    const drawer = $("investigation-drawer");
    if (drawer) drawer.classList.toggle("drawer-collapsed", !state.drawerOpen);

    const toggleBtn = $("btn-toggle-drawer");
    if (toggleBtn) {
      if (state.drawerOpen) {
        toggleBtn.textContent = "Hide Drawer ✕";
        toggleBtn.classList.remove("btn-pulse");
      } else {
        toggleBtn.textContent = "Investigate Tower →";
        toggleBtn.classList.add("btn-pulse");
      }
    }
  }

  function setTrajectoryOpen(open) {
    state.trajectoryOpen = !!open;
    const pop = $("trajectory-pop");
    const btn = $("btn-toggle-trajectory");
    if (pop) pop.classList.toggle("hidden", !state.trajectoryOpen);
    if (btn) {
      btn.textContent = state.trajectoryOpen ? "Trajectory ▾" : "Trajectory ▴";
      btn.setAttribute("aria-expanded", String(state.trajectoryOpen));
    }
  }

  function ensureCampus3D() {
    if (!campus3D && window.Campus3D) {
      campus3D = window.Campus3D.createCampusScene(
        $("campus-3d-canvas"),
        $("campus-labels"),
        $("campus-caption"),
        $("campus-inspect"),
        {
          onSelectZone: (zoneId, isActive) => {
            if (isActive) {
              SFX.playClick();
              setDrawerOpen(true);
            } else {
              SFX.playTab();
            }
          }
        }
      );
      const curTheme = document.documentElement.getAttribute("data-theme") || "dark";
      if (campus3D.setTheme) campus3D.setTheme(curTheme);
    }
    if (campus3D) {
      campus3D.setPaused(false);
      setTimeout(() => campus3D.resize(), 40);
    }
  }

  function showScreen(screenId) {
    ["screen-title", "screen-game", "screen-debrief"].forEach((id) => {
      $(id).classList.toggle("hidden", id !== screenId);
    });
    $("topbar-progress").classList.toggle("hidden", screenId !== "screen-game");
    if (screenId === "screen-game") {
      ensureCampus3D();
    } else if (campus3D) {
      campus3D.setPaused(true);
    }
  }

  function saveProgress() {
    if (!state.started || state.finished) return;
    try {
      const payload = {
        testerId: state.testerId,
        nodeIndex: state.nodeIndex,
        metrics: state.metrics,
        snapshots: state.snapshots,
        flags: state.flags,
        history: state.history,
        visited: Array.from(state.visited),
        completedChecks: Array.from(state.completedChecks),
        elapsedSeconds: state.elapsedSeconds,
        guideDismissed: state.guideDismissed
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    } catch (e) {}
  }

  function clearSavedProgress() {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
    const btn = $("btn-resume-game");
    if (btn) btn.classList.add("hidden");
  }

  function checkSavedProgress() {
    const btn = $("btn-resume-game");
    if (!btn) return;
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) { btn.classList.add("hidden"); return; }
      const saved = JSON.parse(raw);
      if (typeof saved.nodeIndex === "number" && saved.nodeIndex >= 0 && saved.nodeIndex < DATA.nodes.length) {
        const nodeId = DATA.nodes[saved.nodeIndex].id;
        btn.textContent = `Resume Saved Shift (${nodeId} · ${formatTime(saved.elapsedSeconds || 0)})`;
        btn.classList.remove("hidden");
      }
    } catch (e) {
      btn.classList.add("hidden");
    }
  }

  function resumeSavedGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return resetGame();
      const saved = JSON.parse(raw);
      state.started = true;
      state.finished = false;
      state.testerId = saved.testerId || "ANON";
      state.nodeIndex = saved.nodeIndex || 0;
      state.metrics = saved.metrics || { security: 75, continuity: 75, trust: 75 };
      state.snapshots = saved.snapshots || [{ label: "Start", security: 75, continuity: 75, trust: 75 }];
      state.flags = saved.flags || { B1: null, B2: null, B3: null, B4: null };
      state.history = saved.history || [];
      state.visited = new Set(saved.visited || []);
      state.completedChecks = new Set(saved.completedChecks || saved.seenTabs || []);
      state.elapsedSeconds = saved.elapsedSeconds || 0;
      state.guideDismissed = !!saved.guideDismissed;
      state.currentChoiceMade = false;
      state.activeCheckIndex = -1;
      $("timer-display").textContent = formatTime(state.elapsedSeconds);
      startTimer();
      syncPresenterControls();
      showScreen("screen-game");
      renderNode();
    } catch (e) {
      resetGame();
    }
  }

  function resetGame() {
    clearSavedProgress();
    state.started = true;
    state.finished = false;
    state.testerId = ($("tester-id-input").value || "ANON").trim();
    state.nodeIndex = 0;
    state.metrics = { security: 75, continuity: 75, trust: 75 };
    state.snapshots = [{ label: "Start", security: 75, continuity: 75, trust: 75 }];
    state.flags = { B1: null, B2: null, B3: null, B4: null };
    state.history = [];
    state.visited = new Set();
    state.completedChecks = new Set();
    state.currentChoiceMade = false;
    state.activeCheckIndex = -1;
    state.elapsedSeconds = 0;
    $("timer-display").textContent = "00:00";
    startTimer();
    syncPresenterControls();
    showScreen("screen-game");
    setTrajectoryOpen(false);
    renderNode();
  }

  function getChoicesForNode(node) {
    return typeof node.getChoices === "function" ? node.getChoices(state) : node.choices;
  }

  function getChecksForNode(node, artifacts) {
    if (typeof node.getChecks === "function") {
      const list = node.getChecks(state);
      if (Array.isArray(list) && list.length > 0) return list;
    }
    // Graceful fallback if getChecks is not present
    return (artifacts || []).map((art, idx) => ({
      id: `ev-${idx}`,
      stepTitle: `Inspect ${art.tab || art.type || `Artifact ${idx + 1}`}`,
      toolLabel: art.type || "FORENSIC LOG",
      summary: art.badge ? `Review ${art.badge} details before deciding.` : "Verify technical fields and anomalies.",
      artifactIndex: idx
    }));
  }

  function updateHUD() {
    const node = DATA.nodes[state.nodeIndex];
    const total = DATA.nodes.length;
    $("hud-day").textContent = node.dayLabel;
    $("hud-time").textContent = node.time;
    $("hud-counter").textContent = `${node.id} (${state.nodeIndex + 1}/${total})`;
    $("progress-fill").style.width = `${Math.round(((state.nodeIndex + 1) / total) * 100)}%`;

    // Update Top-Left Floating Incident Card
    const zoneMeta = window.Campus3D && window.Campus3D.getZoneById
      ? window.Campus3D.getZoneById(node.towerId || "registrar")
      : { label: "Mepwe Campus Network" };

    if ($("hud-card-daytime")) $("hud-card-daytime").textContent = `${node.dayLabel} · ${node.time}`;
    if ($("hud-card-node")) $("hud-card-node").textContent = `${node.id} · ${state.nodeIndex + 1}/${total}`;
    if ($("hud-card-tower")) $("hud-card-tower").textContent = zoneMeta.label;
    if ($("hud-card-tag")) $("hud-card-tag").textContent = node.incidentTag || node.title;

    const cardBranch = $("hud-card-branch");
    if (cardBranch) {
      if (node.branchId) {
        cardBranch.textContent = `BRANCH ${node.branchId}`;
        cardBranch.classList.remove("hidden");
      } else {
        cardBranch.classList.add("hidden");
      }
    }

    CHARTS.renderRadialGauges($("gauges-container"), state.metrics);
    CHARTS.renderTrajectoryChart($("trajectory-container"), state.snapshots);
    updatePostureBanner();

    if (campus3D) {
      campus3D.updateState(node.id, state.flags, {
        towerId: node.towerId,
        incidentTag: node.incidentTag
      });
    }

    const incBadge = $("card-incident-badge");
    if (incBadge) {
      incBadge.textContent = node.branchId ? `DECISION · MAJOR BRANCH ${node.branchId}` : `DECISION · ${node.id}`;
    }

    const flagsList = $("flags-list");
    flagsList.innerHTML = "";
    const activeFlags = Object.values(state.flags).filter(Boolean);
    if (activeFlags.length === 0) {
      const span = document.createElement("span");
      span.className = "flag-chip neutral";
      span.textContent = "No branch flags yet";
      flagsList.appendChild(span);
    } else {
      activeFlags.forEach((flagKey) => {
        const meta = DATA.flagMeta[flagKey];
        const span = document.createElement("span");
        span.className = `flag-chip ${meta ? meta.tone : "neutral"}`;
        span.textContent = meta ? meta.label : flagKey;
        flagsList.appendChild(span);
      });
    }
  }

  function updatePostureBanner() {
    const banner = $("posture-banner");
    const textEl = $("posture-text");
    if (!banner || !textEl) return;

    const labels = [
      ["Security", state.metrics.security],
      ["Continuity", state.metrics.continuity],
      ["Trust", state.metrics.trust]
    ];
    const critical = labels.filter(([, v]) => v < 50);
    const strained = labels.filter(([, v]) => v >= 50 && v < 75);

    if (critical.length > 0) {
      banner.className = "posture-banner critical";
      const list = critical.map(([k, v]) => `${k} (${v})`).join(", ");
      textEl.textContent = `CRITICAL POSTURE: ${list} — Immediate Lockdown risk (Ending D)!`;
    } else if (strained.length > 0) {
      banner.className = "posture-banner strained";
      const list = strained.map(([k, v]) => `${k} (${v})`).join(", ");
      textEl.textContent = `POSTURE STRAINED: ${list} — Protect CIA balance for Ending A!`;
    } else {
      banner.className = "posture-banner optimal";
      textEl.textContent = "ALL CIA METRICS OPTIMAL (75+ across Security, Continuity, Trust)";
    }
  }

  function buildHashDiffElement(hc) {
    const expected = String(hc.expected || "").trim();
    const actual = String(hc.actual || "").trim();
    const maxLen = Math.max(expected.length, actual.length);
    let mismatches = 0;

    let expHtml = "";
    let actHtml = "";
    for (let i = 0; i < maxLen; i++) {
      const cExp = expected[i] || "";
      const cAct = actual[i] || "";
      if (cExp === cAct) {
        expHtml += `<span class="hash-char-ok">${escapeHtml(cExp)}</span>`;
        actHtml += `<span class="hash-char-ok">${escapeHtml(cAct)}</span>`;
      } else {
        mismatches++;
        if (cExp) expHtml += `<span class="hash-char-bad">${escapeHtml(cExp)}</span>`;
        if (cAct) actHtml += `<span class="hash-char-bad">${escapeHtml(cAct)}</span>`;
      }
    }

    const box = document.createElement("div");
    box.className = "hash-diff-box";
    const isMatch = mismatches === 0 && expected.length > 0;
    box.innerHTML = `
      <div class="hash-diff-header">
        <span class="hash-diff-title">SHA-256 CHARACTER DIFF VERIFIER</span>
        <span class="hash-diff-status ${isMatch ? "match" : "mismatch"}">
          ${isMatch ? `EXACT MATCH (${maxLen}/${maxLen} hex chars)` : `MISMATCH DETECTED (${mismatches} chars differ)`}
        </span>
      </div>
      <div class="hash-diff-row">
        <div class="hash-diff-label">${escapeHtml(hc.expectedLabel || "Expected Official Digest")}</div>
        <div class="hash-diff-chars">${expHtml}</div>
      </div>
      <div class="hash-diff-row" style="margin-bottom:0;">
        <div class="hash-diff-label">${escapeHtml(hc.actualLabel || "Computed Local Digest")}</div>
        <div class="hash-diff-chars">${actHtml}</div>
      </div>
    `;
    return box;
  }

  function renderInvestigation(node) {
    const artifacts = node.getEvidence(state) || [];
    const checks = getChecksForNode(node, artifacts);

    const completedCount = checks.filter((chk) => state.completedChecks.has(`${node.id}:${chk.id}`)).length;
    const progressEl = $("checks-progress");
    if (progressEl) {
      progressEl.textContent = completedCount === checks.length
        ? `${completedCount}/${checks.length} Checks Completed ✓`
        : `${completedCount}/${checks.length} Checks Completed`;
    }

    const remaining = checks.length - completedCount;
    const hintEl = $("unread-evidence-hint");
    if (hintEl) {
      if (remaining > 0 && !state.currentChoiceMade) {
        hintEl.textContent = `${remaining} logical check${remaining === 1 ? "" : "s"} remaining — inspect evidence first`;
        hintEl.classList.remove("hidden");
      } else {
        hintEl.classList.add("hidden");
      }
    }

    const checksEl = $("checks-list");
    checksEl.innerHTML = "";
    checks.forEach((chk, idx) => {
      const isChecked = state.completedChecks.has(`${node.id}:${chk.id}`);
      const isActive = idx === state.activeCheckIndex;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `check-item${isChecked ? " checked" : ""}${isActive ? " active" : ""}`;
      btn.innerHTML = `
        <span class="check-box" aria-hidden="true">${isChecked ? "✓" : ""}</span>
        <div class="check-copy">
          <div class="check-top-row">
            <span class="check-title">${escapeHtml(chk.stepTitle)}</span>
            <span class="check-tool">${escapeHtml(chk.toolLabel || "CHECK")}</span>
          </div>
          <div class="check-summary">${escapeHtml(chk.summary || "")}</div>
        </div>
      `;
      btn.addEventListener("click", () => {
        SFX.playTab();
        state.completedChecks.add(`${node.id}:${chk.id}`);
        state.activeCheckIndex = idx;
        renderInvestigation(node);
        saveProgress();
      });
      checksEl.appendChild(btn);
    });

    const viewer = $("evidence-viewer");
    viewer.innerHTML = "";

    if (state.activeCheckIndex < 0 || state.activeCheckIndex >= checks.length) {
      viewer.innerHTML = `
        <div class="evidence-placeholder">
          <strong>Select a forensic check above to inspect live evidence</strong>
          <span>Verify logs, headers, certificates, or hashes before making your decision below.</span>
        </div>
      `;
    } else {
      const activeChk = checks[state.activeCheckIndex];
      const art = activeChk.extraArtifact || artifacts[activeChk.artifactIndex] || artifacts[0];
      const hashCompare = activeChk.hashCompare || (art && art.hashCompare) || null;

      if (art) {
        const header = document.createElement("div");
        header.className = "artifact-header-bar";
        header.innerHTML = `
          <span class="artifact-type">${escapeHtml(art.type || activeChk.toolLabel || "FORENSIC ARTIFACT")}</span>
          <span class="artifact-badge ${art.badgeTone || ""}">${escapeHtml(art.badge || "INSPECTED")}</span>
        `;
        viewer.appendChild(header);

        if (art.meta && art.meta.length > 0) {
          const tbl = document.createElement("table");
          tbl.className = "meta-table";
          art.meta.forEach(([k, v, tone]) => {
            const tr = document.createElement("tr");
            const td1 = document.createElement("td");
            td1.textContent = k;
            const td2 = document.createElement("td");
            td2.textContent = v;
            if (tone) td2.className = `meta-val-${tone}`;
            tr.appendChild(td1);
            tr.appendChild(td2);
            tbl.appendChild(tr);
          });
          viewer.appendChild(tbl);
        }

        if (art.pre) {
          const pre = document.createElement("pre");
          pre.className = "artifact-pre";
          pre.textContent = art.pre;
          viewer.appendChild(pre);
        }

        if (art.body) {
          const div = document.createElement("div");
          div.className = "artifact-body";
          div.textContent = art.body;
          viewer.appendChild(div);
        }
      }

      if (hashCompare) {
        viewer.appendChild(buildHashDiffElement(hashCompare));
      }
    }

    const allArtifacts = [...artifacts, ...checks.map((c) => c.extraArtifact).filter(Boolean)];
    renderSmartGlossaryChips(node, allArtifacts);
  }

  function renderSmartGlossaryChips(node, artifacts) {
    const bar = $("smart-terms-bar");
    const listEl = $("smart-terms-list");
    if (!bar || !listEl) return;
    const glossary = window.GLOSSARY_DATA || [];
    const blob = [
      node.title,
      node.narrative,
      ...artifacts.map((a) => [a.tab || "", a.type || "", a.body || "", a.pre || "", ...(a.meta || []).flat()].join(" "))
    ]
      .join(" ")
      .toLowerCase();

    const matches = glossary.filter((item) => {
      const mainKey = item.term.split("(")[0].trim().toLowerCase();
      const parenMatch = item.term.match(/\(([^)]+)\)/);
      const altKey = parenMatch ? parenMatch[1].toLowerCase() : "";
      return (mainKey.length >= 3 && blob.includes(mainKey)) || (altKey.length >= 3 && blob.includes(altKey));
    }).slice(0, 6);

    listEl.innerHTML = "";
    if (matches.length === 0) {
      bar.classList.add("hidden");
      return;
    }
    bar.classList.remove("hidden");
    matches.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "term-chip";
      btn.textContent = item.term.split("(")[0].trim();
      btn.addEventListener("click", () => openGlossaryWithQuery(item.term.split("(")[0].trim()));
      listEl.appendChild(btn);
    });
  }

  function renderNode() {
    const node = DATA.nodes[state.nodeIndex];
    state.visited.add(node.id);
    state.currentChoiceMade = false;
    state.activeCheckIndex = -1;

    const guide = $("guide-banner");
    if (guide) guide.classList.toggle("hidden", state.guideDismissed || state.nodeIndex > 0);

    updateHUD();
    syncPresenterControls();

    $("scene-chapter").textContent = `Security+ ${node.chapters.join(" · ")}`;
    const branchTag = $("scene-branch-tag");
    if (node.branchId) {
      branchTag.textContent = `BRANCH ${node.branchId}`;
      branchTag.classList.remove("hidden");
    } else {
      branchTag.classList.add("hidden");
    }

    const hintTag = $("scene-hint-tag");
    if (node.hintTag) {
      hintTag.textContent = node.hintTag;
      hintTag.classList.remove("hidden");
    } else {
      hintTag.classList.add("hidden");
    }

    $("scene-title").textContent = `${node.id}: ${node.title}`;
    $("scene-narrative").textContent = node.narrative;

    const cb = node.getCallback ? node.getCallback(state) : null;
    const cbBox = $("callback-box");
    if (cb) {
      cbBox.className = `callback-box ${cb.tone || ""}`;
      $("callback-title").textContent = cb.title;
      $("callback-text").textContent = cb.text;
    } else {
      cbBox.className = "callback-box hidden";
    }

    const choices = getChoicesForNode(node);
    const choicesList = $("choices-list");
    choicesList.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    choices.forEach((ch, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", "false");
      btn.dataset.choiceId = ch.id;
      btn.dataset.keyIdx = String(idx + 1);
      btn.innerHTML = `
        <span class="choice-letter">${letters[idx] || (idx + 1)}</span>
        <div class="choice-body">
          <div class="choice-label">${escapeHtml(ch.label)}</div>
          <div class="choice-desc">${escapeHtml(ch.desc)}</div>
        </div>
        <span class="choice-radio" aria-hidden="true"></span>
      `;
      btn.addEventListener("click", () => handleChoice(node, ch));
      choicesList.appendChild(btn);
    });

    $("outcome-box").classList.add("hidden");
    renderInvestigation(node);

    // Show the active incident drawer right away and focus the alerting 3D tower
    setDrawerOpen(true);
    if (campus3D && node.towerId) {
      campus3D.focusZone(node.towerId, true);
    }

    const drawerScroll = $("drawer-scroll");
    if (drawerScroll) drawerScroll.scrollTop = 0;
    saveProgress();
  }

  function handleChoice(node, choice) {
    if (state.currentChoiceMade) return;
    state.currentChoiceMade = true;

    document.querySelectorAll(".choice-btn").forEach((b) => {
      b.disabled = true;
      if (b.dataset.choiceId === choice.id) {
        b.classList.add("selected");
        b.setAttribute("aria-checked", "true");
      }
    });

    state.metrics.security = clamp(state.metrics.security + choice.deltas.security);
    state.metrics.continuity = clamp(state.metrics.continuity + choice.deltas.continuity);
    state.metrics.trust = clamp(state.metrics.trust + choice.deltas.trust);

    if (choice.setFlag) {
      state.flags[choice.setFlag.branch] = choice.setFlag.value;
    }

    const entry = {
      order: state.nodeIndex,
      nodeId: node.id,
      day: node.day,
      title: node.title,
      chapters: node.chapters,
      choiceId: choice.id,
      choiceLabel: choice.label,
      rating: choice.rating,
      deltas: { ...choice.deltas },
      concept: choice.concept,
      branchSet: choice.setFlag ? choice.setFlag.value : null
    };
    const existingIdx = state.history.findIndex((h) => h.nodeId === node.id);
    if (existingIdx >= 0) state.history[existingIdx] = entry;
    else state.history.push(entry);
    state.history.sort((a, b) => a.order - b.order);

    const snap = {
      order: state.nodeIndex,
      label: node.id,
      security: state.metrics.security,
      continuity: state.metrics.continuity,
      trust: state.metrics.trust
    };
    const snapIdx = state.snapshots.findIndex((s) => s.label === node.id);
    if (snapIdx >= 0) state.snapshots[snapIdx] = snap;
    else state.snapshots.push(snap);
    state.snapshots.sort((a, b) => (a.order ?? -1) - (b.order ?? -1));

    updateHUD();
    syncPresenterControls();

    if (campus3D) {
      campus3D.triggerFeedback(choice.rating, node.id, node.towerId);
    }

    if (choice.rating === "optimal") SFX.playOptimal();
    else if (choice.rating === "mixed") SFX.playMixed();
    else SFX.playRisky();

    const anyStrained =
      state.metrics.security < 75 ||
      state.metrics.continuity < 75 ||
      state.metrics.trust < 75;
    if (anyStrained && choice.rating !== "optimal") {
      SFX.playStrainedAlert();
    }

    const badge = $("outcome-badge");
    badge.className = `outcome-badge ${choice.rating}`;
    badge.textContent =
      choice.rating === "optimal"
        ? "STRONG SECURITY DECISION"
        : choice.rating === "mixed"
        ? "OPERATIONAL TRADE-OFF"
        : "HIGH-RISK CONSEQUENCE";

    const deltasEl = $("outcome-deltas");
    deltasEl.innerHTML = "";
    [
      ["SEC", choice.deltas.security],
      ["CONT", choice.deltas.continuity],
      ["TRUST", choice.deltas.trust]
    ].forEach(([lbl, val]) => {
      const span = document.createElement("span");
      span.className = `delta-pill ${val > 0 ? "pos" : val < 0 ? "neg" : "zero"}`;
      span.textContent = `${lbl} ${val > 0 ? "+" : ""}${val}`;
      deltasEl.appendChild(span);
    });

    $("outcome-summary").textContent = choice.outcome;

    const branchImpactEl = $("outcome-branch-impact");
    if (choice.branchImpact) {
      branchImpactEl.textContent = choice.branchImpact;
      branchImpactEl.classList.remove("hidden");
    } else {
      branchImpactEl.classList.add("hidden");
    }

    $("outcome-concept-text").textContent = choice.concept;

    const nextBtn = $("btn-next-scene");
    if (state.nodeIndex >= DATA.nodes.length - 1) {
      nextBtn.textContent = "Complete Shift & View Debrief →";
    } else {
      const nextNode = DATA.nodes[state.nodeIndex + 1];
      nextBtn.textContent = `Continue to Next Incident (${nextNode.id}) →`;
    }

    const outcomeBox = $("outcome-box");
    outcomeBox.classList.remove("hidden");
    const hintEl = $("unread-evidence-hint");
    if (hintEl) hintEl.classList.add("hidden");
    saveProgress();

    setTimeout(() => {
      outcomeBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 60);
  }

  function evaluateEnding() {
    const { security, continuity, trust } = state.metrics;
    const f = state.flags;

    if (f.B4 === "B4_IGNORED_LIVE") {
      return { ending: DATA.endings.D, reason: "Triggered by: Uncontained Cashier ransomware alert on Day 4 (B4_IGNORED_LIVE)." };
    }
    if (f.B4 === "B4_REBOOTED_SPREAD" && security < 50) {
      return { ending: DATA.endings.D, reason: "Triggered by: Malware persistence after reboot (B4_REBOOTED_SPREAD) with Security < 50." };
    }
    if (security < 40 || continuity < 30) {
      return { ending: DATA.endings.D, reason: `Triggered by: Critical metric collapse (SEC ${security}/100, CONT ${continuity}/100).` };
    }

    if (f.B3 === "B3_CERT_BYPASSED") {
      return { ending: DATA.endings.C, reason: "Triggered by: Students instructed to bypass TLS certificate warnings on Day 3 (B3_CERT_BYPASSED)." };
    }
    if (f.B1 === "B1_COMPROMISED" && (f.B2 === "B2_LEFT_OPEN" || security < 60)) {
      return { ending: DATA.endings.C, reason: "Triggered by: Unmitigated spoofed Dean admin compromise (B1_COMPROMISED)." };
    }

    if (
      security >= 75 &&
      continuity >= 60 &&
      trust >= 65 &&
      f.B1 !== "B1_COMPROMISED" &&
      f.B2 !== "B2_LEFT_OPEN" &&
      f.B3 !== "B3_CERT_BYPASSED" &&
      f.B4 !== "B4_IGNORED_LIVE"
    ) {
      return { ending: DATA.endings.A, reason: `Triggered by: Clean branch posture & balanced CIA metrics (SEC ${security}, CONT ${continuity}, TRUST ${trust}).` };
    }

    return { ending: DATA.endings.B, reason: `Triggered by: No catastrophic shutdown, but operational or security trade-offs kept metrics/flags below Ending A thresholds.` };
  }

  function renderDebrief() {
    state.finished = true;
    stopTimer();
    clearSavedProgress();
    showScreen("screen-debrief");

    const { ending, reason } = evaluateEnding();
    const hero = $("debrief-hero");
    hero.className = `card debrief-hero ending-${ending.id}`;
    $("debrief-ending-tag").textContent = ending.tag;
    $("debrief-ending-title").textContent = ending.title;
    $("debrief-ending-summary").textContent = `${ending.summary} ${ending.lesson}`;
    $("debrief-ending-reason").textContent = reason;

    $("debrief-sec").textContent = `${state.metrics.security}/100`;
    $("debrief-cont").textContent = `${state.metrics.continuity}/100`;
    $("debrief-trust").textContent = `${state.metrics.trust}/100`;
    $("debrief-time").textContent = formatTime(state.elapsedSeconds);

    const chapStats = [];
    const chapContainer = $("debrief-chapters");
    chapContainer.innerHTML = "";

    Object.values(DATA.chapters).forEach((ch) => {
      const relevant = state.history.filter((h) => h.chapters.includes(ch.id));
      const optimalCount = relevant.filter((h) => h.rating === "optimal").length;
      const pct = relevant.length ? Math.round((optimalCount / relevant.length) * 100) : 0;
      chapStats.push({ id: ch.id, pct });

      const card = document.createElement("div");
      card.className = "chapter-card";
      card.innerHTML = `
        <div class="chapter-card-top">
          <strong>${escapeHtml(ch.id)}</strong>
          <span class="chapter-score">${optimalCount}/${relevant.length} (${pct}%)</span>
        </div>
        <div style="font-size:0.82rem;font-weight:600;margin-bottom:4px;">${escapeHtml(ch.name.replace(/^C\d:\s*/, ""))}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:8px;">${escapeHtml(ch.topics)}</div>
        <div class="meter-track"><div class="meter-fill" style="width:${pct}%"></div></div>
      `;
      chapContainer.appendChild(card);
    });

    CHARTS.renderRadarChart($("debrief-radar"), chapStats);
    CHARTS.renderTrajectoryChart($("debrief-trajectory"), state.snapshots);

    const branchRecap = $("debrief-branches");
    branchRecap.innerHTML = "";
    const branchDefs = [
      { key: "B1", title: "Branch B1 · D01 (Day 1)", desc: "Spoofed Dean override — controlled whether attacker gained credentials or was logged as an IOC." },
      { key: "B2", title: "Branch B2 · D04 (Day 2)", desc: "Exposed staging portal — controlled whether internal patch mirrors & VLANs stayed protected." },
      { key: "B3", title: "Branch B3 · D07 (Day 3)", desc: "Payment TLS warning — controlled whether students bypassed a rogue MITM proxy (Ending C risk)." },
      { key: "B4", title: "Branch B4 · D11 (Day 4)", desc: "Cashier EDR alert — controlled whether Friday escalated into a ransomware lockout (Ending D risk)." }
    ];
    branchDefs.forEach((b) => {
      const flagVal = state.flags[b.key];
      const meta = flagVal ? DATA.flagMeta[flagVal] : null;
      const card = document.createElement("div");
      card.className = "branch-recap-card";
      card.innerHTML = `
        <div style="font-family:var(--font-mono);font-size:0.73rem;color:var(--accent);font-weight:700;margin-bottom:5px;">${escapeHtml(b.title)}</div>
        <div style="margin-bottom:7px;"><span class="flag-chip ${meta ? meta.tone : "neutral"}">${escapeHtml(meta ? meta.label : "Not Reached")}</span></div>
        <div style="font-size:0.79rem;color:var(--text-muted);">${escapeHtml(b.desc)}</div>
      `;
      branchRecap.appendChild(card);
    });

    const audit = $("debrief-audit");
    audit.innerHTML = "";
    if (state.history.length === 0) {
      audit.innerHTML = `<div class="audit-item">No decisions recorded yet (Presenter Debrief Preview).</div>`;
    } else {
      state.history.forEach((h) => {
        const item = document.createElement("div");
        item.className = "audit-item";
        item.innerHTML = `
          <div class="audit-top">
            <strong>${escapeHtml(h.nodeId)}: ${escapeHtml(h.title)}</strong>
            <span class="outcome-badge ${h.rating}">${escapeHtml(h.chapters.join(" · "))} · ${h.rating.toUpperCase()}</span>
          </div>
          <div class="audit-choice">Choice ${escapeHtml(h.choiceId)}: ${escapeHtml(h.choiceLabel)}</div>
          <div class="audit-concept">${escapeHtml(h.concept)}</div>
        `;
        audit.appendChild(item);
      });
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderStoryMapModal() {
    CHARTS.renderStoryMapSVG($("storymap-container"), DATA.nodes, state);
  }

  let glossaryChapter = "ALL";
  let glossaryQuery = "";

  function renderGlossary() {
    const list = window.GLOSSARY_DATA || [];
    const q = glossaryQuery.trim().toLowerCase();
    const filtered = list.filter((item) => {
      const chapOk = glossaryChapter === "ALL" || item.chapter === glossaryChapter;
      const textOk =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.short.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q) ||
        item.chapter.toLowerCase().includes(q);
      return chapOk && textOk;
    });

    $("glossary-count").textContent = `Showing ${filtered.length} of ${list.length} cybersecurity terms`;
    const grid = $("glossary-grid");
    grid.innerHTML = "";

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="gloss-card"><div class="gloss-def">No matching terms found for "${escapeHtml(glossaryQuery)}".</div></div>`;
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement("div");
      card.className = "gloss-card";
      card.innerHTML = `
        <div class="gloss-top">
          <span class="gloss-term">${escapeHtml(item.term)}</span>
          <span class="gloss-chap">${escapeHtml(item.chapter)}</span>
        </div>
        <p class="gloss-def">${escapeHtml(item.short)}</p>
        <p class="gloss-ex"><strong>In-Game Context:</strong> ${escapeHtml(item.example)}</p>
      `;
      grid.appendChild(card);
    });
  }

  function initPresenterControls() {
    const sel = $("presenter-node-select");
    const fbSel = $("fb-tricky");
    sel.innerHTML = "";
    if (fbSel) fbSel.innerHTML = `<option value="None">None / All Clear</option>`;
    DATA.nodes.forEach((n, idx) => {
      const opt = document.createElement("option");
      opt.value = idx;
      opt.textContent = `${n.id} (Day ${n.day}) — ${n.title}`;
      sel.appendChild(opt);
      if (fbSel) {
        const fopt = document.createElement("option");
        fopt.value = `${n.id}: ${n.title}`;
        fopt.textContent = `${n.id} — ${n.title}`;
        fbSel.appendChild(fopt);
      }
    });
  }

  function syncPresenterControls() {
    $("presenter-node-select").value = String(state.nodeIndex);
    $("presenter-b1").value = state.flags.B1 || "";
    $("presenter-b2").value = state.flags.B2 || "";
    $("presenter-b3").value = state.flags.B3 || "";
    $("presenter-b4").value = state.flags.B4 || "";
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function getTesterFeedback() {
    return {
      clarityRating: $("fb-clarity") ? $("fb-clarity").value || "Not rated" : "Not rated",
      trickiestNode: $("fb-tricky") ? $("fb-tricky").value || "None" : "None",
      notes: $("fb-notes") ? ($("fb-notes").value || "").trim() || "None" : "None"
    };
  }

  function buildMarkdownSummary() {
    const { ending, reason } = evaluateEnding();
    const fb = getTesterFeedback();
    const lines = [
      `# Playtest Session Log — Mepwe Institute of Tekinolojia: Operation Enrollment Shield`,
      ``,
      `- **Tester ID:** ${state.testerId || "ANON"}`,
      `- **Timestamp:** ${new Date().toISOString()}`,
      `- **Playtime (excl. debrief):** ${formatTime(state.elapsedSeconds)}`,
      `- **Ending Reached:** ${ending.tag} — ${ending.title}`,
      `- **Ending Reason:** ${reason}`,
      `- **Final Metrics:** Security=${state.metrics.security}, Continuity=${state.metrics.continuity}, Trust=${state.metrics.trust}`,
      `- **Branch Flags:** B1=${state.flags.B1 || "None"}, B2=${state.flags.B2 || "None"}, B3=${state.flags.B3 || "None"}, B4=${state.flags.B4 || "None"}`,
      ``,
      `## Tester Feedback`,
      `- **Post-Debrief Clarity (1–5):** ${fb.clarityRating}`,
      `- **Trickiest / Most Confusing Node:** ${fb.trickiestNode}`,
      `- **Comments:** ${fb.notes}`,
      ``,
      `## Decisions Recorded`,
      ``
    ];
    state.history.forEach((h) => {
      lines.push(`- **${h.nodeId} (${h.chapters.join(", ")}) — ${h.title}:** Choice ${h.choiceId} (*${h.rating}*) — ${h.choiceLabel}`);
    });
    return lines.join("\n");
  }

  function exportMarkdownLog() {
    downloadFile(`playtest-${(state.testerId || "anon").toLowerCase()}.md`, buildMarkdownSummary(), "text/markdown");
  }

  async function copyPlaytestSummary() {
    const btn = $("btn-copy-summary");
    const text = buildMarkdownSummary();
    try {
      await navigator.clipboard.writeText(text);
      if (btn) {
        btn.textContent = "Copied Summary ✓ — Paste in Chat / Form";
        setTimeout(() => (btn.textContent = "Copy Playtest Summary (To Send/Paste)"), 2600);
      }
    } catch (e) {
      window.prompt("Copy your playtest summary below:", text);
    }
  }

  function exportJsonLog() {
    const { ending, reason } = evaluateEnding();
    const payload = {
      game: "Mepwe Institute of Tekinolojia: Operation Enrollment Shield",
      testerId: state.testerId || "ANON",
      timestamp: new Date().toISOString(),
      playtimeSeconds: state.elapsedSeconds,
      ending: { id: ending.id, title: ending.title, reason },
      metrics: state.metrics,
      snapshots: state.snapshots,
      flags: state.flags,
      feedback: getTesterFeedback(),
      decisions: state.history
    };
    downloadFile(`playtest-${(state.testerId || "anon").toLowerCase()}.json`, JSON.stringify(payload, null, 2), "application/json");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function advanceScene() {
    if (state.nodeIndex >= DATA.nodes.length - 1) {
      renderDebrief();
    } else {
      state.nodeIndex += 1;
      setDrawerOpen(false);
      renderNode();
    }
  }

  function openGlossaryWithQuery(queryText) {
    glossaryChapter = "ALL";
    glossaryQuery = queryText || "";
    const searchEl = $("glossary-search");
    if (searchEl) searchEl.value = glossaryQuery;
    document.querySelectorAll("#glossary-filters .filter-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.chap === "ALL");
    });
    renderGlossary();
    $("modal-glossary").classList.remove("hidden");
    setTimeout(() => searchEl && searchEl.focus(), 40);
  }

  function init() {
    initPresenterControls();
    checkSavedProgress();
    $("topbar-progress").classList.add("hidden");

    let savedTheme = "dark";
    try { savedTheme = localStorage.getItem(THEME_KEY) || "dark"; } catch (e) {}
    applyTheme(savedTheme);
    const soundStateEl = $("sound-state");
    if (soundStateEl) soundStateEl.textContent = SFX.isMuted() ? "OFF" : "ON";

    $("btn-theme").addEventListener("click", () => {
      SFX.playClick();
      const cur = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(cur === "dark" ? "light" : "dark");
    });

    $("btn-sound").addEventListener("click", () => {
      const nowMuted = SFX.toggleMute();
      if (soundStateEl) soundStateEl.textContent = nowMuted ? "OFF" : "ON";
    });

    $("btn-start-game").addEventListener("click", () => { SFX.playClick(); resetGame(); });
    $("btn-resume-game").addEventListener("click", () => { SFX.playClick(); resumeSavedGame(); });
    $("btn-replay").addEventListener("click", () => { SFX.playClick(); resetGame(); });

    $("btn-dismiss-guide").addEventListener("click", () => {
      state.guideDismissed = true;
      $("guide-banner").classList.add("hidden");
      saveProgress();
    });

    $("btn-reset-cam").addEventListener("click", () => {
      SFX.playClick();
      if (campus3D) campus3D.resetCamera();
    });

    $("btn-toggle-drawer").addEventListener("click", () => {
      SFX.playClick();
      const nextOpen = !state.drawerOpen;
      setDrawerOpen(nextOpen);
      if (nextOpen && campus3D) {
        const node = DATA.nodes[state.nodeIndex];
        if (node && node.towerId) campus3D.focusZone(node.towerId, true);
      }
    });

    $("btn-close-drawer").addEventListener("click", () => {
      SFX.playClick();
      setDrawerOpen(false);
    });

    $("btn-toggle-trajectory").addEventListener("click", () => {
      SFX.playTab();
      setTrajectoryOpen(!state.trajectoryOpen);
    });

    $("btn-next-scene").addEventListener("click", () => { SFX.playClick(); advanceScene(); });

    const openModal = (id) => $(id).classList.remove("hidden");
    const closeModal = (id) => $(id).classList.add("hidden");

    $("btn-instructions").addEventListener("click", () => openModal("modal-instructions"));
    $("btn-title-instructions").addEventListener("click", () => openModal("modal-instructions"));

    const openGlossary = () => openGlossaryWithQuery("");
    $("btn-glossary").addEventListener("click", openGlossary);
    $("btn-evidence-glossary").addEventListener("click", openGlossary);

    $("glossary-search").addEventListener("input", (e) => {
      glossaryQuery = e.target.value;
      renderGlossary();
    });
    $("glossary-filters").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      glossaryChapter = btn.dataset.chap;
      document.querySelectorAll("#glossary-filters .filter-pill").forEach((p) => {
        p.classList.toggle("active", p === btn);
      });
      renderGlossary();
    });

    $("btn-story-map").addEventListener("click", () => {
      renderStoryMapModal();
      openModal("modal-storymap");
    });
    $("btn-debrief-storymap").addEventListener("click", () => {
      renderStoryMapModal();
      openModal("modal-storymap");
    });

    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });
    document.querySelectorAll(".modal-backdrop").forEach((bg) => {
      bg.addEventListener("click", (e) => {
        if (e.target === bg) bg.classList.add("hidden");
      });
    });

    $("btn-presenter").addEventListener("click", () => {
      state.presenterMode = !state.presenterMode;
      $("presenter-state").textContent = state.presenterMode ? "ON" : "OFF";
      $("presenter-bar").classList.toggle("hidden", !state.presenterMode);
      syncPresenterControls();
      setTimeout(() => campus3D && campus3D.resize(), 60);
    });

    $("btn-presenter-apply").addEventListener("click", () => {
      state.started = true;
      state.finished = false;
      state.flags.B1 = $("presenter-b1").value || null;
      state.flags.B2 = $("presenter-b2").value || null;
      state.flags.B3 = $("presenter-b3").value || null;
      state.flags.B4 = $("presenter-b4").value || null;
      state.nodeIndex = parseInt($("presenter-node-select").value, 10) || 0;
      startTimer();
      showScreen("screen-game");
      setDrawerOpen(true);
      renderNode();
    });

    $("btn-presenter-debrief").addEventListener("click", () => {
      state.started = true;
      state.flags.B1 = $("presenter-b1").value || null;
      state.flags.B2 = $("presenter-b2").value || null;
      state.flags.B3 = $("presenter-b3").value || null;
      state.flags.B4 = $("presenter-b4").value || null;
      renderDebrief();
    });

    const copyBtn = $("btn-copy-summary");
    if (copyBtn) copyBtn.addEventListener("click", () => { SFX.playClick(); copyPlaytestSummary(); });
    $("btn-export-md").addEventListener("click", exportMarkdownLog);
    $("btn-export-json").addEventListener("click", exportJsonLog);

    // Keyboard shortcuts (1/2/3 to pick choice, Enter to continue, Esc to close modals or collapse drawer)
    document.addEventListener("keydown", (e) => {
      if (e.target && ["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName)) return;
      if (e.key === "Escape") {
        const openModals = Array.from(document.querySelectorAll(".modal-backdrop")).filter(
          (m) => !m.classList.contains("hidden")
        );
        if (openModals.length > 0) {
          openModals.forEach((m) => m.classList.add("hidden"));
        } else if (state.drawerOpen) {
          setDrawerOpen(false);
        }
        return;
      }
      if (!state.started || state.finished) return;
      const anyModalOpen = Array.from(document.querySelectorAll(".modal-backdrop")).some(
        (m) => !m.classList.contains("hidden")
      );
      if (anyModalOpen) return;

      if (!state.currentChoiceMade && ["1", "2", "3"].includes(e.key)) {
        if (!state.drawerOpen) setDrawerOpen(true);
        const btn = document.querySelector(`.choice-btn[data-key-idx="${e.key}"]`);
        if (btn && !btn.disabled) btn.click();
      } else if (state.currentChoiceMade && e.key === "Enter") {
        e.preventDefault();
        advanceScene();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
