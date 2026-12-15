// Cyber Choices: Operation Enrollment Shield
// Crisp Zero-Dependency SVG Visualization Suite

window.CyberCharts = (function () {
  function gaugeStatus(val) {
    if (val >= 75) return { text: "OPTIMAL", cls: "good" };
    if (val >= 50) return { text: "STRAINED", cls: "warn" };
    return { text: "CRITICAL", cls: "bad" };
  }

  function renderRadialGauges(containerEl, metrics) {
    if (!containerEl) return;
    const defs = [
      { key: "security", label: "Security Integrity", color: "#10b981", sub: "Confidentiality & Integrity" },
      { key: "continuity", label: "Enrollment Continuity", color: "#f2b705", sub: "System Availability" },
      { key: "trust", label: "Campus Trust", color: "#e11d48", sub: "Stakeholder Confidence" }
    ];
    const r = 34;
    const circ = 2 * Math.PI * r;

    containerEl.innerHTML = defs
      .map((d) => {
        const val = metrics[d.key];
        const offset = circ * (1 - val / 100);
        const st = gaugeStatus(val);
        const stateCls = st.cls === "warn" ? " state-strained" : st.cls === "bad" ? " state-critical" : "";
        return `
          <div class="gauge-card${stateCls}">
            <div class="gauge-svg-wrap">
              <svg viewBox="0 0 84 84" class="gauge-svg" aria-label="${d.label}: ${val}">
                <circle cx="42" cy="42" r="${r}" class="gauge-bg"></circle>
                <circle cx="42" cy="42" r="${r}" class="gauge-fg"
                  stroke="${d.color}"
                  stroke-dasharray="${circ.toFixed(1)}"
                  stroke-dashoffset="${offset.toFixed(1)}"></circle>
              </svg>
              <div class="gauge-center">
                <span class="gauge-num">${val}</span>
              </div>
            </div>
            <div class="gauge-info">
              <div class="gauge-label">${d.label}</div>
              <div class="gauge-sub">${d.sub}</div>
              <span class="gauge-pill ${st.cls}">${st.text}</span>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderTrajectoryChart(containerEl, snapshots) {
    if (!containerEl) return;
    const w = 520;
    const h = 156;
    const padL = 32;
    const padR = 14;
    const padT = 14;
    const padB = 26;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const pts = snapshots.length ? snapshots : [{ label: "Start", security: 75, continuity: 75, trust: 75 }];
    const maxSlots = Math.max(pts.length - 1, 1);

    const xFor = (i) => padL + (i / maxSlots) * plotW;
    const yFor = (v) => padT + (1 - v / 100) * plotH;

    const makePath = (key) =>
      pts.map((p, i) => `${i === 0 ? "M" : "L"} ${xFor(i).toFixed(1)} ${yFor(p[key]).toFixed(1)}`).join(" ");

    const gridLines = [0, 25, 50, 75, 100]
      .map((val) => {
        const y = yFor(val).toFixed(1);
        return `
          <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="rgba(148,163,184,0.14)" stroke-dasharray="3,3" />
          <text x="${padL - 6}" y="${Number(y) + 3}" fill="#7f93b5" font-size="9" text-anchor="end" font-family="ui-monospace,monospace">${val}</text>
        `;
      })
      .join("");

    const xLabels = pts
      .map((p, i) => {
        if (pts.length > 8 && i % 2 === 1 && i !== pts.length - 1) return "";
        return `<text x="${xFor(i).toFixed(1)}" y="${h - 7}" fill="#7f93b5" font-size="9" text-anchor="middle" font-family="ui-monospace,monospace">${p.label}</text>`;
      })
      .join("");

    const last = pts[pts.length - 1];
    const lastX = xFor(pts.length - 1).toFixed(1);

    containerEl.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" class="trajectory-svg" role="img" aria-label="CIA Metrics Trajectory Over Time">
        ${gridLines}
        <path d="${makePath("security")}" fill="none" stroke="#10b981" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />
        <path d="${makePath("continuity")}" fill="none" stroke="#f2b705" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />
        <path d="${makePath("trust")}" fill="none" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5,3" stroke-linejoin="round" stroke-linecap="round" />
        <circle cx="${lastX}" cy="${yFor(last.security).toFixed(1)}" r="4" fill="#10b981" />
        <circle cx="${lastX}" cy="${yFor(last.continuity).toFixed(1)}" r="4" fill="#f2b705" />
        <circle cx="${lastX}" cy="${yFor(last.trust).toFixed(1)}" r="4" fill="#e11d48" />
        ${xLabels}
      </svg>
    `;
  }

  function renderRadarChart(containerEl, chapterStats) {
    if (!containerEl) return;
    const size = 270;
    const cx = size / 2;
    const cy = size / 2 + 4;
    const maxR = 90;
    const n = chapterStats.length;

    const angleFor = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
    const pt = (i, frac) => {
      const a = angleFor(i);
      return [cx + Math.cos(a) * maxR * frac, cy + Math.sin(a) * maxR * frac];
    };

    const rings = [0.25, 0.5, 0.75, 1.0]
      .map((f) => {
        const coords = chapterStats.map((_, i) => pt(i, f).map((v) => v.toFixed(1)).join(",")).join(" ");
        return `<polygon points="${coords}" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="1" />`;
      })
      .join("");

    const axes = chapterStats
      .map((ch, i) => {
        const [x2, y2] = pt(i, 1);
        const [lx, ly] = pt(i, 1.24);
        return `
          <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(148,163,184,0.22)" />
          <text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" fill="#e6edf7" font-size="11" font-weight="700" text-anchor="middle" font-family="ui-monospace,monospace">${ch.id}</text>
          <text x="${lx.toFixed(1)}" y="${(ly + 15).toFixed(1)}" fill="#38bdf8" font-size="9.5" text-anchor="middle" font-family="ui-monospace,monospace">${ch.pct}%</text>
        `;
      })
      .join("");

    const dataPts = chapterStats
      .map((ch, i) => pt(i, Math.max(0.08, ch.pct / 100)).map((v) => v.toFixed(1)).join(","))
      .join(" ");

    const dots = chapterStats
      .map((ch, i) => {
        const [x, y] = pt(i, Math.max(0.08, ch.pct / 100));
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.2" fill="#34d399" stroke="#0b1120" stroke-width="1.5" />`;
      })
      .join("");

    containerEl.innerHTML = `
      <svg viewBox="0 0 ${size} ${size}" class="radar-svg" role="img" aria-label="CompTIA Security+ C1-C5 Mastery Radar Chart">
        ${rings}
        ${axes}
        <polygon points="${dataPts}" fill="rgba(52, 211, 153, 0.22)" stroke="#34d399" stroke-width="2.4" />
        ${dots}
      </svg>
    `;
  }

  function renderStoryMapSVG(containerEl, nodes, state) {
    if (!containerEl) return;
    // Clean 5-row connected flowchart SVG showing D01-D14, B1-B4 branch badges, and 4 endings
    const rowY = { 1: 48, 2: 126, 3: 204, 4: 282, 5: 360 };
    const colX = [170, 460, 750];
    const w = 940;
    const h = 472;

    const positions = {};
    [1, 2, 3, 4, 5].forEach((day) => {
      const dayNodes = nodes.filter((n) => n.day === day);
      dayNodes.forEach((n, idx) => {
        positions[n.id] = { x: colX[idx], y: rowY[day], node: n };
      });
    });

    const currentNodeId = state.started && !state.finished ? nodes[state.nodeIndex].id : null;

    // Edges between consecutive decisions
    let edgesSvg = "";
    for (let i = 0; i < nodes.length - 1; i++) {
      const a = positions[nodes[i].id];
      const b = positions[nodes[i + 1].id];
      const visited = state.visited.has(nodes[i].id) && state.visited.has(nodes[i + 1].id);
      const stroke = visited ? "#34d399" : "#33486e";
      if (a.y === b.y) {
        edgesSvg += `<line x1="${a.x + 108}" y1="${a.y}" x2="${b.x - 108}" y2="${b.y}" stroke="${stroke}" stroke-width="${visited ? 2.6 : 1.6}" />`;
      } else {
        const midY = (a.y + b.y) / 2;
        edgesSvg += `<path d="M ${a.x} ${a.y + 24} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y - 24}" fill="none" stroke="${stroke}" stroke-width="${visited ? 2.6 : 1.6}" stroke-dasharray="${visited ? "" : "4,3"}" />`;
      }
    }

    // Causal branch mutation arcs (B1->D04/D06, B2->D08/D11, B3->D10/EndC, B4->D12/D13/EndD)
    const causalArcs = [
      { from: "D01", to: "D04", color: "#ef4444", label: "B1" },
      { from: "D01", to: "D06", color: "#10b981", label: "B1 IOC" },
      { from: "D04", to: "D08", color: "#ef4444", label: "B2" },
      { from: "D07", to: "D10", color: "#a78bfa", label: "B3" },
      { from: "D11", to: "D13", color: "#ef4444", label: "B4" }
    ]
      .map((c) => {
        const a = positions[c.from];
        const b = positions[c.to];
        const cx = (a.x + b.x) / 2 - 48;
        const cy = (a.y + b.y) / 2;
        return `<path d="M ${a.x - 40} ${a.y + 24} Q ${cx} ${cy}, ${b.x - 40} ${b.y - 24}" fill="none" stroke="${c.color}" stroke-opacity="0.7" stroke-width="1.8" stroke-dasharray="5,3" />`;
      })
      .join("");

    // Day row labels
    const dayLabels = [1, 2, 3, 4, 5]
      .map((d) => `<text x="16" y="${rowY[d] + 4}" fill="#f2b705" font-size="10.5" font-weight="800" font-family="ui-monospace,monospace">DAY ${d}</text>`)
      .join("");

    // Decision boxes
    const nodesSvg = nodes
      .map((n) => {
        const p = positions[n.id];
        const hist = state.history.find((h) => h.nodeId === n.id);
        const isCurrent = n.id === currentNodeId;
        const isVisited = state.visited.has(n.id);
        const stroke = isCurrent ? "#f2b705" : n.branchId ? "#c8102e" : isVisited ? "#10b981" : "#3a2d31";
        const fill = isCurrent ? "#261d12" : isVisited ? "#10231e" : "#181315";
        const shortTitle = n.title.length > 26 ? n.title.slice(0, 25) + "…" : n.title;
        const statusStr = hist ? `Opt ${hist.choiceId} · ${hist.rating}` : n.chapters.join("/");
        return `
          <g transform="translate(${p.x - 108}, ${p.y - 24})">
            <rect width="216" height="48" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${isCurrent ? 2.6 : 1.6}" />
            <text x="10" y="17" fill="${n.branchId ? "#fda4af" : "#f2b705"}" font-size="10" font-weight="800" font-family="ui-monospace,monospace">${n.id}${n.branchId ? ` · BRANCH ${n.branchId}` : ""}</text>
            <text x="206" y="17" fill="#98a8c7" font-size="9.5" text-anchor="end" font-family="ui-monospace,monospace">${statusStr}</text>
            <text x="10" y="35" fill="#e6edf7" font-size="11" font-weight="600" font-family="-apple-system,sans-serif">${shortTitle}</text>
          </g>
        `;
      })
      .join("");

    // Endings row at bottom
    const endings = [
      { id: "A", label: "Ending A: Zero-Breach", x: 145, color: "#34d399" },
      { id: "B", label: "Ending B: Under Pressure", x: 370, color: "#fbbf24" },
      { id: "C", label: "Ending C: Silent Breach", x: 595, color: "#a78bfa" },
      { id: "D", label: "Ending D: Lockdown", x: 815, color: "#f87171" }
    ];
    const d14 = positions.D14;
    const endingEdges = endings
      .map((e) => `<path d="M ${d14.x} ${d14.y + 24} C ${d14.x} 405, ${e.x} 405, ${e.x} 422" fill="none" stroke="${e.color}" stroke-opacity="0.55" stroke-width="1.6" />`)
      .join("");
    const endingNodes = endings
      .map(
        (e) => `
          <g transform="translate(${e.x - 96}, 422)">
            <rect width="192" height="34" rx="8" fill="#11192c" stroke="${e.color}" stroke-width="1.6" />
            <text x="96" y="21" fill="${e.color}" font-size="10.5" font-weight="700" text-anchor="middle" font-family="ui-monospace,monospace">${e.label}</text>
          </g>
        `
      )
      .join("");

    containerEl.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" class="storymap-svg" role="img" aria-label="Interactive Branching Story Map Flowchart">
        ${dayLabels}
        ${edgesSvg}
        ${causalArcs}
        ${endingEdges}
        ${nodesSvg}
        ${endingNodes}
      </svg>
    `;
  }

  return {
    renderRadialGauges,
    renderTrajectoryChart,
    renderRadarChart,
    renderStoryMapSVG
  };
})();
