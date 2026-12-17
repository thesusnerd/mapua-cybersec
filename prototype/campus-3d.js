// Mepwe Institute of Tekinolojia — Full-Screen Interactive 3D Campus Network & Threat Diorama
// Built with Three.js (100% offline procedural textures, real shadows, multi-part architecture)

window.Campus3D = (function () {
  const NODE_ZONE_MAP = {
    D01: { target: "dean", link: ["edge", "dean"], alert: "Suspicious Dean Email" },
    D02: { target: "registrar", link: ["dean", "registrar"], alert: "Scholarship Batch Ticket" },
    D03: { target: "dean", link: ["dean", "registrar"], alert: "Helpdesk IAM & MFA Policy" },
    D04: { target: "edge", link: ["edge", "registrar"], alert: "Exposed Staging :8443" },
    D05: { target: "cashier", link: ["cashier", "registrar"], alert: "Physical USB Drop Found" },
    D06: { target: "edge", link: ["edge", "registrar"], alert: "Competing Vendor Advisories" },
    D07: { target: "union", link: ["union", "registrar"], alert: "Rogue Wi-Fi Cert Alert" },
    D08: { target: "registrar", link: ["edge", "registrar"], alert: "SQL Hash Discrepancy" },
    D09: { target: "registrar", link: ["dean", "registrar"], alert: "Student PII Export Request" },
    D10: { target: "union", link: ["union", "registrar"], alert: "Leaked Signing Key Revocation" },
    D11: { target: "cashier", link: ["cashier", "registrar"], alert: "Cashier EDR Ransomware Alert" },
    D12: { target: "cashier", link: ["cashier", "registrar"], alert: "Unpatched Endpoint Fleet Audit" },
    D13: { target: "vault", link: ["vault", "registrar"], alert: "Backup Recovery Crisis" },
    D14: { target: "registrar", link: ["dean", "registrar"], alert: "Executive Disclosure & Governance" }
  };

  const ZONES = [
    { id: "edge", label: "Edge & Staging DC", role: "Perimeter Firewall, WAF & Staging Port 8443", vlan: "DMZ / VLAN 10", x: -6.6, z: -0.4, color: 0xf2b705 },
    { id: "dean", label: "Dean & Admin Tower", role: "Mepwe Admin Offices, IAM Policy & Helpdesk", vlan: "VLAN 12", x: -2.2, z: -5.0, color: 0xc8102e },
    { id: "registrar", label: "Registrar Core DC", role: "Primary Enrollment Database (6,500 Cardinals)", vlan: "VLAN 10 (CORE)", x: 0.2, z: -0.2, color: 0xf2b705 },
    { id: "union", label: "Student Union & Wi-Fi", role: "Campus Wireless & Tuition Payment Gateway", vlan: "VLAN 30 (WIFI)", x: 5.8, z: -2.2, color: 0xd97706 },
    { id: "cashier", label: "Cashier & Advising", role: "Cashier & Advising Endpoints (EDR Monitored)", vlan: "VLAN 20", x: 4.0, z: 3.9, color: 0xe11d48 },
    { id: "vault", label: "Offline Backup Vault", role: "Air-Gapped Immutable AES-256 Bunker", vlan: "AIR-GAPPED", x: -4.4, z: 4.2, color: 0x10b981 }
  ];

  const LINKS = [
    { from: "edge", to: "dean", label: "SMTP / IAM" },
    { from: "edge", to: "registrar", label: "NAT / HTTPS" },
    { from: "dean", to: "registrar", label: "SSO / API" },
    { from: "union", to: "registrar", label: "TLS 1.3 PAY" },
    { from: "cashier", to: "registrar", label: "SMB / 445" },
    { from: "vault", to: "registrar", airgapped: true, label: "OFFLINE RESTORE" }
  ];

  function getZoneById(id) {
    return ZONES.find((z) => z.id === id) || ZONES[2];
  }

  // Procedural Canvas Textures (Zero external images — 100% offline!)
  function makeWindowTexture(THREE, cols, rows, litHex, baseHex) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);

    const padX = 10;
    const padY = 12;
    const cellW = (256 - padX * 2) / cols;
    const cellH = (256 - padY * 2) / rows;

    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const isLit = ((r * 7 + col * 13) % 5) !== 0;
        ctx.fillStyle = isLit ? litHex : "#1b181b";
        ctx.fillRect(
          padX + col * cellW + 4,
          padY + r * cellH + 5,
          cellW - 8,
          cellH - 10
        );
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  function makeServerRackTexture(THREE) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#111014";
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 10; y < 246; y += 16) {
      ctx.fillStyle = "#1e1b20";
      ctx.fillRect(14, y, 228, 11);
      for (let x = 22; x < 220; x += 22) {
        const mod = (x + y) % 3;
        ctx.fillStyle = mod === 0 ? "#10b981" : mod === 1 ? "#f2b705" : "#38bdf8";
        ctx.fillRect(x, y + 4, 6, 3);
      }
    }
    return new THREE.CanvasTexture(c);
  }

  function makeCampusGroundTexture(THREE) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#111013";
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = "rgba(255,255,255,0.035)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 512; i += 32) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
    }

    ctx.fillStyle = "rgba(16, 68, 48, 0.24)";
    ctx.beginPath(); ctx.arc(256, 256, 170, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "rgba(42, 36, 39, 0.72)";
    ctx.fillRect(236, 40, 40, 432);
    ctx.fillRect(40, 236, 432, 40);

    ctx.strokeStyle = "rgba(242, 183, 5, 0.28)";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(256, 256, 74, 0, Math.PI * 2); ctx.stroke();

    ctx.strokeStyle = "rgba(200, 16, 46, 0.35)";
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(256, 256, 232, 0, Math.PI * 2); ctx.stroke();

    return new THREE.CanvasTexture(c);
  }

  function createCampusScene(containerEl, labelsLayerEl, captionEl, inspectEl, options) {
    const opts = options || {};
    const onSelectZone = typeof opts.onSelectZone === "function" ? opts.onSelectZone : null;

    if (!window.THREE || !containerEl) {
      return {
        updateState: () => {},
        triggerFeedback: () => {},
        focusZone: () => {},
        resetCamera: () => {},
        resize: () => {},
        setPaused: () => {},
        setTheme: () => {},
        getZoneMeta: getZoneById
      };
    }

    const THREE = window.THREE;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b090a, 0.018);

    const width = containerEl.clientWidth || window.innerWidth || 1024;
    const height = containerEl.clientHeight || window.innerHeight || 640;
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 140);
    camera.position.set(1.0, 10.5, 14.2);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (e) {
      containerEl.innerHTML = `<div style="padding:24px;color:#938882;font-size:0.86rem;">WebGL unavailable — 3D campus map disabled in this browser.</div>`;
      return {
        updateState: () => {},
        triggerFeedback: () => {},
        focusZone: () => {},
        resetCamera: () => {},
        resize: () => {},
        setPaused: () => {},
        setTheme: () => {},
        getZoneMeta: getZoneById
      };
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    containerEl.innerHTML = "";
    containerEl.appendChild(renderer.domElement);

    // Architectural Lighting + Shadows
    const hemiLight = new THREE.HemisphereLight(0xfff1d6, 0x1a1416, 0.76);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff6e5, 0.98);
    sunLight.position.set(11, 19, 10);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 48;
    sunLight.shadow.camera.left = -13;
    sunLight.shadow.camera.right = 13;
    sunLight.shadow.camera.top = 13;
    sunLight.shadow.camera.bottom = -13;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const rimLight = new THREE.PointLight(0xc8102e, 0.68, 30);
    rimLight.position.set(-9, 6.5, -7);
    scene.add(rimLight);

    const goldAccentLight = new THREE.PointLight(0xf2b705, 0.58, 24);
    goldAccentLight.position.set(0.2, 4.8, -0.2);
    scene.add(goldAccentLight);

    // Procedural Textures & Materials
    const officeTex = makeWindowTexture(THREE, 5, 6, "#fde68a", "#262124");
    const hallTex = makeWindowTexture(THREE, 6, 3, "#fef3c7", "#231e21");
    const rackTex = makeServerRackTexture(THREE);
    const groundTex = makeCampusGroundTexture(THREE);

    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x262124, roughness: 0.85, metalness: 0.15 });
    const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x1a171a, roughness: 0.45, metalness: 0.65 });
    const cardinalTrimMat = new THREE.MeshStandardMaterial({ color: 0xb11226, roughness: 0.4, metalness: 0.25 });
    const goldTrimMat = new THREE.MeshStandardMaterial({ color: 0xd49b00, roughness: 0.35, metalness: 0.6 });

    // Campus Ground Disc
    const campusBase = new THREE.Mesh(
      new THREE.CylinderGeometry(11.6, 12.1, 0.36, 64),
      new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.88, metalness: 0.12 })
    );
    campusBase.position.y = -0.18;
    campusBase.receiveShadow = true;
    scene.add(campusBase);

    // Stylized Campus Trees
    const treeCoords = [
      [-4.2, -3.4], [-0.4, -3.6], [3.0, -3.8], [2.8, 1.5],
      [-2.3, 2.2], [-6.2, 2.2], [6.6, 1.2], [0.5, 4.4]
    ];
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3b2c25, roughness: 0.9 });
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x144532, roughness: 0.82 });
    treeCoords.forEach(([tx, tz]) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.45, 6), trunkMat);
      trunk.position.set(tx, 0.22, tz);
      trunk.castShadow = true;
      scene.add(trunk);
      const canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), foliageMat);
      canopy.position.set(tx, 0.58, tz);
      canopy.castShadow = true;
      scene.add(canopy);
    });

    // Buildings & Clickable Labels
    const zoneObjects = {};
    const clickableMeshes = [];
    const labelEls = {};
    labelsLayerEl.innerHTML = "";

    function registerClickable(mesh, zoneId) {
      mesh.userData.zoneId = zoneId;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      clickableMeshes.push(mesh);
      return mesh;
    }

    let activeZoneId = "dean";
    let currentIncidentTag = "Suspicious Dean Email";
    let paused = false;

    function handleZoneClick(zoneId) {
      const zObj = zoneObjects[zoneId];
      if (!zObj) return;
      const isActive = zoneId === activeZoneId;

      if (isActive) {
        focusZone(zoneId, true);
        if (inspectEl) inspectEl.classList.add("hidden");
      } else {
        focusZone(zoneId, false);
        if (inspectEl) {
          inspectEl.innerHTML = `
            <span class="inspect-badge">${zObj.data.vlan}</span>
            <span class="inspect-copy"><strong>${zObj.data.label}</strong> — ${zObj.data.role} <em>[${zObj.statusText}]</em></span>
            <button type="button" class="inspect-close" aria-label="Dismiss inspection">✕</button>
          `;
          const closeBtn = inspectEl.querySelector(".inspect-close");
          if (closeBtn) {
            closeBtn.addEventListener("click", (ev) => {
              ev.stopPropagation();
              inspectEl.classList.add("hidden");
            });
          }
          inspectEl.classList.remove("hidden");
        }
      }

      if (onSelectZone) {
        onSelectZone(zoneId, isActive, zObj.data);
      }
    }

    ZONES.forEach((z) => {
      const group = new THREE.Group();
      group.position.set(z.x, 0, z.z);

      const plinth = registerClickable(
        new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.16, 2.35), concreteMat),
        z.id
      );
      plinth.position.y = 0.08;
      group.add(plinth);

      const statusMat = new THREE.MeshStandardMaterial({
        color: z.color,
        emissive: z.color,
        emissiveIntensity: 0.45,
        roughness: 0.3
      });
      const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(2.62, 0.05, 2.42), statusMat);
      ledStrip.position.y = 0.16;
      group.add(ledStrip);

      let animatedPart = null;
      let roofHeight = 2.4;

      if (z.id === "dean") {
        roofHeight = 3.9;
        const towerMat = new THREE.MeshStandardMaterial({ map: officeTex, roughness: 0.45, metalness: 0.2 });
        const tower = registerClickable(new THREE.Mesh(new THREE.BoxGeometry(1.55, 2.4, 1.45), towerMat), z.id);
        tower.position.y = 1.36;
        group.add(tower);

        const crown = registerClickable(new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.18, 1.54), cardinalTrimMat), z.id);
        crown.position.y = 2.6;
        group.add(crown);

        const penthouse = registerClickable(new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.42, 0.85), darkSteelMat), z.id);
        penthouse.position.y = 2.88;
        group.add(penthouse);

        const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.55), goldTrimMat);
        canopy.position.set(0, 0.65, 0.92);
        group.add(canopy);

        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.85, 8), darkSteelMat);
        mast.position.set(0.2, 3.45, -0.1);
        group.add(mast);
        const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), statusMat);
        beacon.position.set(0.2, 3.88, -0.1);
        group.add(beacon);
      } else if (z.id === "edge") {
        roofHeight = 2.5;
        const dcMat = new THREE.MeshStandardMaterial({ map: rackTex, roughness: 0.4, metalness: 0.45 });
        const mainBlock = registerClickable(new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.35, 1.55), dcMat), z.id);
        mainBlock.position.y = 0.84;
        group.add(mainBlock);

        for (let i = -0.5; i <= 0.5; i += 0.5) {
          const hvac = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.45), darkSteelMat);
          hvac.position.set(i, 1.63, -0.25);
          group.add(hvac);
        }

        const dishPole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.7, 8), darkSteelMat);
        dishPole.position.set(-0.65, 1.85, 0.35);
        group.add(dishPole);
        const dish = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.22, 14, 1, true), goldTrimMat);
        dish.position.set(-0.65, 2.25, 0.35);
        dish.rotation.z = 0.7;
        group.add(dish);
      } else if (z.id === "registrar") {
        roofHeight = 2.7;
        const baseHall = registerClickable(new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.32, 0.85, 8), darkSteelMat), z.id);
        baseHall.position.y = 0.58;
        group.add(baseHall);

        const glassAtrium = registerClickable(
          new THREE.Mesh(
            new THREE.CylinderGeometry(0.95, 1.05, 1.15, 8),
            new THREE.MeshStandardMaterial({ color: 0x2a2326, transparent: true, opacity: 0.55, roughness: 0.15, metalness: 0.5 })
          ),
          z.id
        );
        glassAtrium.position.y = 1.52;
        group.add(glassAtrium);

        const coreCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.48, 0), statusMat);
        coreCrystal.position.y = 1.56;
        group.add(coreCrystal);
        animatedPart = coreCrystal;

        const collar = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.07, 10, 24), cardinalTrimMat);
        collar.rotation.x = Math.PI / 2;
        collar.position.y = 2.1;
        group.add(collar);
      } else if (z.id === "union") {
        roofHeight = 2.6;
        const hallMat = new THREE.MeshStandardMaterial({ map: hallTex, roughness: 0.45, metalness: 0.2 });
        const hall = registerClickable(new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.95, 1.6), hallMat), z.id);
        hall.position.y = 0.64;
        group.add(hall);

        const roof = registerClickable(
          new THREE.Mesh(
            new THREE.CylinderGeometry(0.82, 0.82, 2.08, 16, 1, false, 0, Math.PI),
            cardinalTrimMat
          ),
          z.id
        );
        roof.rotation.z = Math.PI / 2;
        roof.position.y = 1.12;
        group.add(roof);

        const wifiPole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.9, 8), darkSteelMat);
        wifiPole.position.set(0.65, 1.9, 0);
        group.add(wifiPole);
        const wifiRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.32, 0.03, 8, 24),
          new THREE.MeshBasicMaterial({ color: 0xf2b705, transparent: true, opacity: 0.65 })
        );
        wifiRing.rotation.x = Math.PI / 2;
        wifiRing.position.set(0.65, 2.28, 0);
        group.add(wifiRing);
        animatedPart = wifiRing;
      } else if (z.id === "cashier") {
        roofHeight = 2.2;
        const wingMat = new THREE.MeshStandardMaterial({ map: hallTex, roughness: 0.5, metalness: 0.2 });
        const wing = registerClickable(new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.82, 1.45), wingMat), z.id);
        wing.position.y = 0.57;
        group.add(wing);

        const awning = registerClickable(new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 1.65), darkSteelMat), z.id);
        awning.position.y = 1.04;
        awning.rotation.x = 0.06;
        group.add(awning);

        for (let i = -0.6; i <= 0.6; i += 0.6) {
          const term = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.22), statusMat);
          term.position.set(i, 1.2, 0);
          group.add(term);
        }
      } else {
        roofHeight = 2.2;
        const bunker = registerClickable(new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.05, 1.55), darkSteelMat), z.id);
        bunker.position.y = 0.68;
        group.add(bunker);

        const vaultDoor = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.12, 16), goldTrimMat);
        vaultDoor.rotation.x = Math.PI / 2;
        vaultDoor.position.set(0, 0.65, 0.78);
        group.add(vaultDoor);

        const roofBeacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), statusMat);
        roofBeacon.position.y = 1.48;
        group.add(roofBeacon);
        animatedPart = roofBeacon;
      }

      // Ground Selection / Active Incident Halo
      const haloMat = new THREE.MeshBasicMaterial({ color: z.color, transparent: true, opacity: 0.3 });
      const halo = new THREE.Mesh(new THREE.RingGeometry(1.52, 1.68, 36), haloMat);
      halo.rotation.x = -Math.PI / 2;
      halo.position.y = 0.03;
      group.add(halo);

      // Defense Shield Dome (WAF / HSTS / EDR Quarantine Cage)
      const shieldMat = new THREE.MeshBasicMaterial({
        color: 0x10b981,
        transparent: true,
        opacity: 0.24,
        wireframe: true
      });
      const shield = new THREE.Mesh(
        new THREE.SphereGeometry(1.88, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
        shieldMat
      );
      shield.position.y = 0.08;
      shield.visible = false;
      group.add(shield);

      scene.add(group);
      zoneObjects[z.id] = {
        data: z,
        group,
        statusMat,
        halo,
        haloMat,
        shield,
        shieldMat,
        animatedPart,
        roofHeight,
        status: "normal",
        statusText: "ONLINE"
      };

      const lbl = document.createElement("button");
      lbl.type = "button";
      lbl.className = "campus-label";
      lbl.dataset.zoneId = z.id;
      lbl.innerHTML = `<span class="cl-name">${z.label}</span><span class="cl-status">ONLINE</span>`;
      lbl.addEventListener("click", (e) => {
        e.stopPropagation();
        handleZoneClick(z.id);
      });
      labelsLayerEl.appendChild(lbl);
      labelEls[z.id] = lbl;
    });

    // Pulsing 3D Incident Alert Beacon (Vertical Glowing Pillar + Animated Target Rings + Floating Marker)
    const incidentBeaconGroup = new THREE.Group();

    const pillarOuterMat = new THREE.MeshBasicMaterial({
      color: 0xf2b705,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const pillarOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.52, 5.6, 20, 1, true),
      pillarOuterMat
    );
    pillarOuter.position.y = 3.0;
    incidentBeaconGroup.add(pillarOuter);

    const pillarCoreMat = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const pillarCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.14, 5.8, 14, 1, true),
      pillarCoreMat
    );
    pillarCore.position.y = 3.1;
    incidentBeaconGroup.add(pillarCore);

    const targetRing1Mat = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const targetRing1 = new THREE.Mesh(new THREE.RingGeometry(1.65, 1.88, 40), targetRing1Mat);
    targetRing1.rotation.x = -Math.PI / 2;
    targetRing1.position.y = 0.09;
    incidentBeaconGroup.add(targetRing1);

    const targetRing2Mat = new THREE.MeshBasicMaterial({
      color: 0xf2b705,
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const targetRing2 = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.72, 32), targetRing2Mat);
    targetRing2.rotation.x = -Math.PI / 2;
    targetRing2.position.y = 3.4;
    incidentBeaconGroup.add(targetRing2);

    const beaconDiamondMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xef4444,
      emissiveIntensity: 1.1,
      roughness: 0.25,
      metalness: 0.3
    });
    const beaconDiamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), beaconDiamondMat);
    beaconDiamond.position.y = 4.2;
    incidentBeaconGroup.add(beaconDiamond);

    scene.add(incidentBeaconGroup);

    // Rogue Wi-Fi AP Unit (near Student Union)
    const rogueGroup = new THREE.Group();
    rogueGroup.position.set(7.4, 0.35, -0.3);
    const rogueBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.25, 0.35),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.7 })
    );
    rogueGroup.add(rogueBox);
    const rogueAnt = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.6, 6), darkSteelMat);
    rogueAnt.position.y = 0.4;
    rogueGroup.add(rogueAnt);
    const rogueWave = new THREE.Mesh(
      new THREE.RingGeometry(0.35, 0.48, 24),
      new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.75, side: THREE.DoubleSide })
    );
    rogueWave.rotation.x = -Math.PI / 2;
    rogueWave.position.y = 0.62;
    rogueGroup.add(rogueWave);
    rogueGroup.visible = false;
    scene.add(rogueGroup);

    // Fiber-Optic Network Conduits + Multi-Packet Streams
    const linkObjects = [];
    LINKS.forEach((lk) => {
      const a = zoneObjects[lk.from].group.position;
      const b = zoneObjects[lk.to].group.position;
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(a.x, 0.3, a.z),
        new THREE.Vector3((a.x + b.x) / 2, lk.airgapped ? 1.85 : 0.72, (a.z + b.z) / 2),
        new THREE.Vector3(b.x, 0.3, b.z)
      );

      const tubeGeo = new THREE.TubeGeometry(curve, 24, lk.airgapped ? 0.032 : 0.042, 6, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: lk.airgapped ? 0x10b981 : 0x3b2c30,
        emissive: lk.airgapped ? 0x10b981 : 0x261c20,
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: lk.airgapped ? 0.16 : 0.78
      });
      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      scene.add(tube);

      const pktMat = new THREE.MeshBasicMaterial({ color: 0xf2b705 });
      const packets = [0, 0.33, 0.66].map((offset) => {
        const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), pktMat);
        scene.add(mesh);
        return { mesh, t: offset };
      });

      linkObjects.push({
        from: lk.from,
        to: lk.to,
        airgapped: !!lk.airgapped,
        curve,
        tubeMat,
        pktMat,
        packets,
        speed: 0.0045 + Math.random() * 0.002
      });
    });

    const shockwaves = [];

    // Camera Orbit + Scroll Zoom + Building Raycasting
    let yaw = 0.12;
    let targetYaw = 0.12;
    let pitch = 0.60;
    let targetPitch = 0.60;
    let camRadius = 15.6;
    let targetRadius = 15.6;
    const lookTarget = new THREE.Vector3(0, 0.6, 0);
    const desiredLook = new THREE.Vector3(0, 0.6, 0);
    let dragging = false;
    let dragMoved = false;
    let lastX = 0;
    let lastY = 0;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    renderer.domElement.addEventListener("pointerdown", (e) => {
      dragging = true;
      dragMoved = false;
      lastX = e.clientX;
      lastY = e.clientY;
    });

    renderer.domElement.addEventListener("wheel", (e) => {
      e.preventDefault();
      targetRadius = Math.max(8.5, Math.min(24.0, targetRadius + e.deltaY * 0.01));
    }, { passive: false });

    window.addEventListener("pointerup", (e) => {
      if (dragging && !dragMoved) {
        const rect = renderer.domElement.getBoundingClientRect();
        if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
          pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointer, camera);
          const hits = raycaster.intersectObjects(clickableMeshes, false);
          if (hits.length > 0) {
            const zId = hits[0].object.userData.zoneId;
            handleZoneClick(zId);
          }
        }
      }
      dragging = false;
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved = true;
      lastX = e.clientX;
      lastY = e.clientY;
      targetYaw -= dx * 0.0065;
      targetPitch = Math.max(0.28, Math.min(1.16, targetPitch + dy * 0.005));
    });

    function setZoneVisual(id, status, statusText, isActiveIncident) {
      const z = zoneObjects[id];
      if (!z) return;
      z.status = status;
      z.statusText = statusText;
      let color = z.data.color;
      let intensity = 0.45;

      if (status === "alert") {
        color = 0xf59e0b;
        intensity = 0.95;
      } else if (status === "compromised") {
        color = 0xef4444;
        intensity = 1.2;
      } else if (status === "secure" || status === "isolated") {
        color = 0x10b981;
        intensity = 0.85;
      }

      z.statusMat.color.setHex(color);
      z.statusMat.emissive.setHex(color);
      z.statusMat.emissiveIntensity = intensity;
      z.haloMat.color.setHex(color);

      const lbl = labelEls[id];
      if (lbl) {
        lbl.className = `campus-label status-${status}${isActiveIncident ? " is-active-incident" : ""}`;
        if (isActiveIncident) {
          lbl.innerHTML = `
            <span class="cl-alert-pill">! INCIDENT · CLICK TO INVESTIGATE</span>
            <span class="cl-name">${z.data.label}</span>
            <span class="cl-status">${currentIncidentTag}</span>
          `;
        } else {
          lbl.innerHTML = `
            <span class="cl-name">${z.data.label}</span>
            <span class="cl-status">${statusText}</span>
          `;
        }
      }
    }

    function focusZone(zoneId, zoomIn) {
      const zObj = zoneObjects[zoneId];
      if (!zObj) return;
      desiredLook.set(zObj.group.position.x * 0.58, 0.85, zObj.group.position.z * 0.58);
      if (zoomIn) {
        targetRadius = 11.4;
        targetPitch = 0.54;
      } else {
        targetRadius = Math.min(targetRadius, 14.2);
      }
    }

    function updateState(nodeId, flags, nodeMeta) {
      const fallback = NODE_ZONE_MAP[nodeId] || { target: "registrar", link: null, alert: "Mepwe Campus Network" };
      const targetId = (nodeMeta && nodeMeta.towerId && zoneObjects[nodeMeta.towerId]) ? nodeMeta.towerId : fallback.target;
      const alertLabel = (nodeMeta && nodeMeta.incidentTag) ? nodeMeta.incidentTag : fallback.alert;

      activeZoneId = targetId;
      currentIncidentTag = alertLabel;

      ZONES.forEach((z) => {
        zoneObjects[z.id].shield.visible = false;
        setZoneVisual(z.id, z.id === "vault" ? "secure" : "normal", z.id === "vault" ? "AIR-GAPPED" : "ONLINE", false);
      });

      if (flags.B1 === "B1_COMPROMISED") setZoneVisual("dean", "compromised", "ADMIN COMPROMISED", false);
      else if (flags.B1 === "B1_VERIFIED") setZoneVisual("dean", "secure", "IOC LOGGED", false);
      else if (flags.B1 === "B1_DELAYED") setZoneVisual("dean", "alert", "UNRESOLVED", false);

      if (flags.B2 === "B2_HARDENED") {
        setZoneVisual("edge", "secure", "VPN + WAF", false);
        zoneObjects.edge.shield.visible = true;
        zoneObjects.edge.shieldMat.color.setHex(0x10b981);
      } else if (flags.B2 === "B2_LEFT_OPEN") {
        setZoneVisual("edge", "compromised", "STAGING EXPOSED", false);
      } else if (flags.B2 === "B2_IPBLOCK_ONLY") {
        setZoneVisual("edge", "alert", "PROXY BYPASS", false);
      }

      rogueGroup.visible = nodeId === "D07" || flags.B3 === "B3_CERT_BYPASSED" || flags.B3 === "B3_ROLLBACK_BLIND";
      if (flags.B3 === "B3_MITM_STOPPED") {
        setZoneVisual("union", "secure", "TLS 1.3 + HSTS", false);
        zoneObjects.union.shield.visible = true;
        zoneObjects.union.shieldMat.color.setHex(0x38bdf8);
      } else if (flags.B3 === "B3_CERT_BYPASSED") {
        setZoneVisual("union", "compromised", "MITM ACTIVE", false);
      } else if (flags.B3 === "B3_ROLLBACK_BLIND") {
        setZoneVisual("union", "alert", "ROGUE AP ACTIVE", false);
      }

      if (flags.B4 === "B4_ISOLATED_CLEAN") {
        setZoneVisual("cashier", "isolated", "EDR ISOLATED", false);
        zoneObjects.cashier.shield.visible = true;
        zoneObjects.cashier.shieldMat.color.setHex(0x38bdf8);
      } else if (flags.B4 === "B4_IGNORED_LIVE") {
        setZoneVisual("cashier", "compromised", "RANSOMWARE LIVE", false);
        setZoneVisual("registrar", "compromised", "SHARES LOCKED", false);
      } else if (flags.B4 === "B4_REBOOTED_SPREAD") {
        setZoneVisual("cashier", "compromised", "PERSISTENCE SPREAD", false);
      }

      // Apply active incident highlight & move 3D beacon to active tower
      const activeObj = zoneObjects[activeZoneId];
      if (activeObj) {
        const activeStatus = activeObj.status === "compromised" ? "compromised" : "alert";
        setZoneVisual(activeZoneId, activeStatus, alertLabel, true);

        incidentBeaconGroup.position.set(activeObj.group.position.x, 0.05, activeObj.group.position.z);
        const beaconColor = activeStatus === "compromised" ? 0xef4444 : 0xf2b705;
        pillarOuterMat.color.setHex(beaconColor);
        pillarCoreMat.color.setHex(activeStatus === "compromised" ? 0xff3b5c : 0xef4444);
        targetRing2.position.y = activeObj.roofHeight + 0.45;
        beaconDiamond.position.y = activeObj.roofHeight + 1.05;
        incidentBeaconGroup.visible = true;
      }

      const targetLink = fallback.link || (activeZoneId !== "registrar" ? [activeZoneId, "registrar"] : ["dean", "registrar"]);

      linkObjects.forEach((lk) => {
        const isTargetLink =
          targetLink &&
          ((lk.from === targetLink[0] && lk.to === targetLink[1]) ||
            (lk.from === targetLink[1] && lk.to === targetLink[0]));

        if (lk.airgapped) {
          const activeRestore = nodeId === "D13";
          lk.tubeMat.opacity = activeRestore ? 0.92 : 0.14;
          lk.packets.forEach((p) => { p.mesh.visible = activeRestore; });
          return;
        }

        const anyCompromised =
          zoneObjects[lk.from].status === "compromised" ||
          zoneObjects[lk.to].status === "compromised";

        if (anyCompromised) {
          lk.tubeMat.color.setHex(0xef4444);
          lk.tubeMat.emissive.setHex(0xef4444);
          lk.pktMat.color.setHex(0xfca5a5);
          lk.tubeMat.opacity = 0.92;
          lk.speed = 0.0095;
        } else if (isTargetLink) {
          lk.tubeMat.color.setHex(0xf2b705);
          lk.tubeMat.emissive.setHex(0xd97706);
          lk.pktMat.color.setHex(0xfef08a);
          lk.tubeMat.opacity = 0.92;
          lk.speed = 0.0075;
        } else {
          lk.tubeMat.color.setHex(0x4b3439);
          lk.tubeMat.emissive.setHex(0x281a1e);
          lk.pktMat.color.setHex(0xf2b705);
          lk.tubeMat.opacity = 0.65;
          lk.speed = 0.0045;
        }
      });

      if (activeObj) {
        desiredLook.set(activeObj.group.position.x * 0.34, 0.7, activeObj.group.position.z * 0.34);
        targetRadius = 14.8;
      }

      if (captionEl) captionEl.textContent = `${nodeId} · ${alertLabel}`;
      if (inspectEl) inspectEl.classList.add("hidden");
    }

    function triggerFeedback(rating, nodeId, towerId) {
      const targetId = (towerId && zoneObjects[towerId]) ? towerId : (NODE_ZONE_MAP[nodeId] || { target: "registrar" }).target;
      const targetPos = zoneObjects[targetId].group.position;
      const color = rating === "optimal" ? 0x10b981 : rating === "mixed" ? 0xf59e0b : 0xef4444;
      const ringMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.94, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.78, 36), ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(targetPos.x, 0.24, targetPos.z);
      scene.add(ring);
      shockwaves.push({ mesh: ring, mat: ringMat, scale: 1 });
    }

    function resetCamera() {
      targetYaw = 0.12;
      targetPitch = 0.60;
      targetRadius = 15.6;
      desiredLook.set(0, 0.6, 0);
      if (inspectEl) inspectEl.classList.add("hidden");
    }

    function resize() {
      const w = containerEl.clientWidth;
      const h = containerEl.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    function setPaused(val) { paused = !!val; }

    function setTheme(theme) {
      if (theme === "light") {
        scene.fog = new THREE.FogExp2(0xe8e2d8, 0.013);
        hemiLight.intensity = 1.08;
        sunLight.intensity = 1.18;
      } else {
        scene.fog = new THREE.FogExp2(0x0b090a, 0.018);
        hemiLight.intensity = 0.76;
        sunLight.intensity = 0.98;
      }
    }

    window.addEventListener("resize", resize);

    let clock = 0;
    const projVec = new THREE.Vector3();

    function animate() {
      requestAnimationFrame(animate);
      if (paused) return;

      clock += 0.025;
      if (!dragging) targetYaw += 0.00038;

      yaw += (targetYaw - yaw) * 0.06;
      pitch += (targetPitch - pitch) * 0.06;
      camRadius += (targetRadius - camRadius) * 0.07;
      lookTarget.lerp(desiredLook, 0.06);

      camera.position.x = lookTarget.x + Math.sin(yaw) * Math.cos(pitch) * camRadius;
      camera.position.y = Math.sin(pitch) * camRadius + 1.0;
      camera.position.z = lookTarget.z + Math.cos(yaw) * Math.cos(pitch) * camRadius;
      camera.lookAt(lookTarget);

      // Animate core crystal, Wi-Fi pulse, vault beacon & rogue wave
      if (zoneObjects.registrar.animatedPart) zoneObjects.registrar.animatedPart.rotation.y += 0.015;
      if (zoneObjects.vault.animatedPart) zoneObjects.vault.animatedPart.rotation.y -= 0.012;
      if (zoneObjects.union.animatedPart) {
        const s = 1 + ((clock * 0.8) % 1.4);
        zoneObjects.union.animatedPart.scale.set(s, s, 1);
        zoneObjects.union.animatedPart.material.opacity = Math.max(0, 0.7 - ((clock * 0.8) % 1.4) * 0.5);
      }
      if (rogueGroup.visible) {
        const rs = 1 + ((clock * 1.6) % 1.8);
        rogueWave.scale.set(rs, rs, 1);
        rogueWave.material.opacity = Math.max(0, 0.85 - ((clock * 1.6) % 1.8) * 0.45);
      }

      // Animate 3D Incident Alert Beacon
      if (incidentBeaconGroup.visible) {
        const wave1 = (clock * 0.85) % 1.0;
        const r1Scale = 0.95 + wave1 * 0.85;
        targetRing1.scale.set(r1Scale, r1Scale, 1);
        targetRing1Mat.opacity = Math.max(0, (1 - wave1) * 0.88);

        const wave2 = ((clock * 0.85) + 0.5) % 1.0;
        const r2Scale = 0.8 + wave2 * 1.25;
        targetRing2.scale.set(r2Scale, r2Scale, 1);
        targetRing2Mat.opacity = Math.max(0, (1 - wave2) * 0.72);

        pillarOuterMat.opacity = 0.16 + Math.sin(clock * 3.0) * 0.08;
        pillarCoreMat.opacity = 0.34 + Math.sin(clock * 4.2) * 0.14;
        beaconDiamond.rotation.y += 0.045;
        const activeObj = zoneObjects[activeZoneId];
        const baseY = activeObj ? activeObj.roofHeight + 1.0 : 3.8;
        beaconDiamond.position.y = baseY + Math.sin(clock * 3.4) * 0.22;
      }

      ZONES.forEach((z) => {
        const obj = zoneObjects[z.id];
        const isActive = z.id === activeZoneId;
        const pulse = isActive ? 1 + Math.sin(clock * 3.2) * 0.09 : 1;
        obj.halo.scale.set(pulse, pulse, 1);
        obj.haloMat.opacity = isActive ? 0.9 : 0.25;
      });

      linkObjects.forEach((lk) => {
        lk.packets.forEach((p) => {
          if (!p.mesh.visible) return;
          p.t = (p.t + lk.speed) % 1;
          lk.curve.getPoint(p.t, p.mesh.position);
        });
      });

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.scale += 0.14;
        sw.mesh.scale.set(sw.scale, sw.scale, 1);
        sw.mat.opacity -= 0.028;
        if (sw.mat.opacity <= 0) {
          scene.remove(sw.mesh);
          sw.mesh.geometry.dispose();
          sw.mat.dispose();
          shockwaves.splice(i, 1);
        }
      }

      renderer.render(scene, camera);

      const cw = containerEl.clientWidth;
      const ch = containerEl.clientHeight;
      if (cw > 0 && ch > 0) {
        ZONES.forEach((z) => {
          const obj = zoneObjects[z.id];
          const isActive = z.id === activeZoneId;
          const labelY = isActive
            ? obj.roofHeight + 1.85
            : z.id === "dean"
            ? 3.55
            : z.id === "registrar"
            ? 2.65
            : 2.35;
          projVec.set(obj.group.position.x, labelY, obj.group.position.z);
          projVec.project(camera);
          const x = (projVec.x * 0.5 + 0.5) * cw;
          const y = (-projVec.y * 0.5 + 0.5) * ch;
          const lbl = labelEls[z.id];
          if (lbl) {
            lbl.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
            lbl.style.opacity = projVec.z < 1 ? "1" : "0";
            lbl.style.pointerEvents = projVec.z < 1 ? "auto" : "none";
          }
        });
      }
    }

    animate();

    return {
      updateState,
      triggerFeedback,
      focusZone,
      resetCamera,
      resize,
      setPaused,
      setTheme,
      getZoneMeta: getZoneById
    };
  }

  return { createCampusScene, getZoneById };
})();
