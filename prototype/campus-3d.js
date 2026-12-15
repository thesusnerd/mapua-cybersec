// Mepwe Institute of Tekinolojia — Realistic 3D Campus Network & Threat Diorama
// Built with Three.js (100% offline procedural textures, real shadows, multi-part architecture)

window.Campus3D = (function () {
  const NODE_ZONE_MAP = {
    D01: { target: "dean", link: ["edge", "dean"], alert: "Spear-Phishing Pretext Incoming" },
    D02: { target: "registrar", link: ["dean", "registrar"], alert: "Verified Scholarship Batch Upload" },
    D03: { target: "dean", link: ["dean", "registrar"], alert: "Helpdesk Identity & MFA Policy" },
    D04: { target: "edge", link: ["edge", "registrar"], alert: "Exposed Staging Portal Probing" },
    D05: { target: "cashier", link: ["cashier", "registrar"], alert: "Physical USB Baiting Drop" },
    D06: { target: "edge", link: ["edge", "registrar"], alert: "Competing Vendor Advisories" },
    D07: { target: "union", link: ["union", "registrar"], alert: "Rogue Wi-Fi MITM Certificate" },
    D08: { target: "registrar", link: ["edge", "registrar"], alert: "SQL Patch SHA-256 Mismatch" },
    D09: { target: "registrar", link: ["dean", "registrar"], alert: "Student PII Export & Encryption" },
    D10: { target: "union", link: ["union", "registrar"], alert: "Leaked Signing Key & Revocation" },
    D11: { target: "cashier", link: ["cashier", "registrar"], alert: "EDR Ransomware Dropper Active" },
    D12: { target: "cashier", link: ["cashier", "registrar"], alert: "Unpatched Endpoint Fleet Audit" },
    D13: { target: "vault", link: ["vault", "registrar"], alert: "Final-Day Recovery & Backup Vault" },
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
      // Rack LEDs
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
    // Dark architectural concrete base
    ctx.fillStyle = "#111013";
    ctx.fillRect(0, 0, 512, 512);

    // Subtle tile grid
    ctx.strokeStyle = "rgba(255,255,255,0.035)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 512; i += 32) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
    }

    // Subtle landscaped campus quad patches
    ctx.fillStyle = "rgba(16, 68, 48, 0.24)";
    ctx.beginPath(); ctx.arc(256, 256, 170, 0, Math.PI * 2); ctx.fill();

    // Paved courtyard cross walkways
    ctx.fillStyle = "rgba(42, 36, 39, 0.72)";
    ctx.fillRect(236, 40, 40, 432);
    ctx.fillRect(40, 236, 432, 40);

    // Central plaza ring
    ctx.strokeStyle = "rgba(242, 183, 5, 0.28)";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(256, 256, 74, 0, Math.PI * 2); ctx.stroke();

    // Outer cardinal perimeter track
    ctx.strokeStyle = "rgba(200, 16, 46, 0.35)";
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(256, 256, 232, 0, Math.PI * 2); ctx.stroke();

    return new THREE.CanvasTexture(c);
  }

  function createCampusScene(containerEl, labelsLayerEl, captionEl, inspectEl) {
    if (!window.THREE || !containerEl) {
      return {
        updateState: () => {},
        triggerFeedback: () => {},
        resetCamera: () => {},
        resize: () => {},
        setPaused: () => {},
        setTheme: () => {}
      };
    }

    const THREE = window.THREE;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b090a, 0.022);

    const width = containerEl.clientWidth || 720;
    const height = containerEl.clientHeight || 290;
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 120);
    camera.position.set(0.8, 10.5, 13.8);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (e) {
      containerEl.innerHTML = `<div style="padding:20px;color:#938882;font-size:0.84rem;">WebGL unavailable — 3D campus map disabled in this browser.</div>`;
      return { updateState: () => {}, triggerFeedback: () => {}, resetCamera: () => {}, resize: () => {}, setPaused: () => {} };
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    containerEl.innerHTML = "";
    containerEl.appendChild(renderer.domElement);

    // Realistic Architectural Lighting + Shadows
    const hemiLight = new THREE.HemisphereLight(0xfff1d6, 0x1a1416, 0.72);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff6e5, 0.95);
    sunLight.position.set(11, 18, 10);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 45;
    sunLight.shadow.camera.left = -12;
    sunLight.shadow.camera.right = 12;
    sunLight.shadow.camera.top = 12;
    sunLight.shadow.camera.bottom = -12;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const rimLight = new THREE.PointLight(0xc8102e, 0.65, 28);
    rimLight.position.set(-9, 6, -7);
    scene.add(rimLight);

    const goldAccentLight = new THREE.PointLight(0xf2b705, 0.55, 22);
    goldAccentLight.position.set(0.2, 4.5, -0.2);
    scene.add(goldAccentLight);

    // Shared procedural textures & materials
    const officeTex = makeWindowTexture(THREE, 5, 6, "#fde68a", "#262124");
    const hallTex = makeWindowTexture(THREE, 6, 3, "#fef3c7", "#231e21");
    const rackTex = makeServerRackTexture(THREE);
    const groundTex = makeCampusGroundTexture(THREE);

    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x262124, roughness: 0.85, metalness: 0.15 });
    const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x1a171a, roughness: 0.45, metalness: 0.65 });
    const cardinalTrimMat = new THREE.MeshStandardMaterial({ color: 0xb11226, roughness: 0.4, metalness: 0.25 });
    const goldTrimMat = new THREE.MeshStandardMaterial({ color: 0xd49b00, roughness: 0.35, metalness: 0.6 });

    // Campus Ground Disc + Shadow Receiver
    const campusBase = new THREE.Mesh(
      new THREE.CylinderGeometry(11.4, 11.9, 0.36, 64),
      new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.88, metalness: 0.12 })
    );
    campusBase.position.y = -0.18;
    campusBase.receiveShadow = true;
    scene.add(campusBase);

    // Subtle Stylized Campus Trees around Courtyard (gives instant architectural scale!)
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

    // Helper to build a realistic architectural building per zone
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

    ZONES.forEach((z) => {
      const group = new THREE.Group();
      group.position.set(z.x, 0, z.z);

      // Architectural concrete foundation plinth
      const plinth = registerClickable(
        new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.16, 2.35), concreteMat),
        z.id
      );
      plinth.position.y = 0.08;
      group.add(plinth);

      // Status-reactive LED trim ring around plinth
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

      if (z.id === "dean") {
        // Multi-story Mepwe Admin Tower with lit windows + entrance portico + Cardinal crown
        const towerMat = new THREE.MeshStandardMaterial({ map: officeTex, roughness: 0.45, metalness: 0.2 });
        const tower = registerClickable(new THREE.Mesh(new THREE.BoxGeometry(1.55, 2.4, 1.45), towerMat), z.id);
        tower.position.y = 1.36;
        group.add(tower);

        const crown = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.18, 1.54), cardinalTrimMat);
        crown.position.y = 2.6;
        crown.castShadow = true;
        group.add(crown);

        const penthouse = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.42, 0.85), darkSteelMat);
        penthouse.position.y = 2.88;
        group.add(penthouse);

        // Front portico canopy
        const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.55), goldTrimMat);
        canopy.position.set(0, 0.65, 0.92);
        group.add(canopy);

        // Rooftop comm mast
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.85, 8), darkSteelMat);
        mast.position.set(0.2, 3.45, -0.1);
        group.add(mast);
        const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), statusMat);
        beacon.position.set(0.2, 3.88, -0.1);
        group.add(beacon);
      } else if (z.id === "edge") {
        // Edge Firewall & Staging Data Center with Server Rack Facade + Satellite Uplink Dish
        const dcMat = new THREE.MeshStandardMaterial({ map: rackTex, roughness: 0.4, metalness: 0.45 });
        const mainBlock = registerClickable(new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.35, 1.55), dcMat), z.id);
        mainBlock.position.y = 0.84;
        group.add(mainBlock);

        // Roof HVAC units
        for (let i = -0.5; i <= 0.5; i += 0.5) {
          const hvac = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.45), darkSteelMat);
          hvac.position.set(i, 1.63, -0.25);
          group.add(hvac);
        }

        // External Internet Uplink Dish
        const dishPole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.7, 8), darkSteelMat);
        dishPole.position.set(-0.65, 1.85, 0.35);
        group.add(dishPole);
        const dish = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.22, 14, 1, true), goldTrimMat);
        dish.position.set(-0.65, 2.25, 0.35);
        dish.rotation.z = 0.7;
        group.add(dish);
      } else if (z.id === "registrar") {
        // Centerpiece Mepwe Registrar Core Data Center — Glass Atrium + Glowing Core Blades + Orbital Ring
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

        // Inner glowing data monoliths
        const coreCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.48, 0), statusMat);
        coreCrystal.position.y = 1.56;
        group.add(coreCrystal);
        animatedPart = coreCrystal;

        // Cardinal Red & Gold architectural roof collar
        const collar = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.07, 10, 24), cardinalTrimMat);
        collar.rotation.x = Math.PI / 2;
        collar.position.y = 2.1;
        group.add(collar);
      } else if (z.id === "union") {
        // Student Union Hall + Vaulted Roof + Enterprise Eduroam Wi-Fi Tower
        const hallMat = new THREE.MeshStandardMaterial({ map: hallTex, roughness: 0.45, metalness: 0.2 });
        const hall = registerClickable(new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.95, 1.6), hallMat), z.id);
        hall.position.y = 0.64;
        group.add(hall);

        const roof = new THREE.Mesh(
          new THREE.CylinderGeometry(0.82, 0.82, 2.08, 16, 1, false, 0, Math.PI),
          cardinalTrimMat
        );
        roof.rotation.z = Math.PI / 2;
        roof.position.y = 1.12;
        roof.castShadow = true;
        group.add(roof);

        // Rooftop Eduroam Wi-Fi Mast + Signal Ring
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
        // Cashier & Advising Service Wing with Workstation Skylight Bays
        const wingMat = new THREE.MeshStandardMaterial({ map: hallTex, roughness: 0.5, metalness: 0.2 });
        const wing = registerClickable(new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.82, 1.45), wingMat), z.id);
        wing.position.y = 0.57;
        group.add(wing);

        // Modern sloped roof awning + skylight bars
        const awning = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 1.65), darkSteelMat);
        awning.position.y = 1.04;
        awning.rotation.x = 0.06;
        group.add(awning);

        // 3 miniature terminal monitors visible on upper mezzanine pad
        for (let i = -0.6; i <= 0.6; i += 0.6) {
          const term = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.22), statusMat);
          term.position.set(i, 1.2, 0);
          group.add(term);
        }
      } else {
        // Air-Gapped Offline Immutable Backup Vault (Reinforced Concrete Bunker + Armored Door)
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
        opacity: 0.22,
        wireframe: true
      });
      const shield = new THREE.Mesh(
        new THREE.SphereGeometry(1.85, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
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
        status: "normal",
        statusText: "ONLINE"
      };

      const lbl = document.createElement("div");
      lbl.className = "campus-label";
      lbl.innerHTML = `<span class="cl-name">${z.label}</span><span class="cl-status">ONLINE</span>`;
      labelsLayerEl.appendChild(lbl);
      labelEls[z.id] = lbl;
    });

    // Rogue Wi-Fi AP Unit (miniature Raspberry Pi / rogue antenna near Student Union)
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

    // Fiber-Optic Network Conduits + Multi-Packet Streams (3 staggered packets per link)
    const linkObjects = [];
    LINKS.forEach((lk) => {
      const a = zoneObjects[lk.from].group.position;
      const b = zoneObjects[lk.to].group.position;
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(a.x, 0.3, a.z),
        new THREE.Vector3((a.x + b.x) / 2, lk.airgapped ? 1.85 : 0.72, (a.z + b.z) / 2),
        new THREE.Vector3(b.x, 0.3, b.z)
      );

      // Sleek 3D Fiber Tube instead of a 1px flat line!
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
    let yaw = 0.08;
    let targetYaw = 0.08;
    let pitch = 0.64;
    let targetPitch = 0.64;
    let camRadius = 16.0;
    let targetRadius = 16.0;
    const lookTarget = new THREE.Vector3(0, 0.5, 0);
    const desiredLook = new THREE.Vector3(0, 0.5, 0);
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
      targetRadius = Math.max(9.5, Math.min(22.0, targetRadius + e.deltaY * 0.01));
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
            const zObj = zoneObjects[zId];
            if (zObj && inspectEl) {
              inspectEl.textContent = `${zObj.data.label} (${zObj.data.vlan}) — ${zObj.data.role} [${zObj.statusText}]`;
              inspectEl.classList.remove("hidden");
              desiredLook.set(zObj.group.position.x * 0.42, 0.6, zObj.group.position.z * 0.42);
            }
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
      targetPitch = Math.max(0.32, Math.min(1.12, targetPitch + dy * 0.005));
    });

    let activeZoneId = "registrar";
    let paused = false;

    function setZoneVisual(id, status, statusText) {
      const z = zoneObjects[id];
      if (!z) return;
      z.status = status;
      z.statusText = statusText;
      let color = z.data.color;
      let intensity = 0.45;

      if (status === "alert") {
        color = 0xf59e0b;
        intensity = 0.9;
      } else if (status === "compromised") {
        color = 0xef4444;
        intensity = 1.15;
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
        lbl.className = `campus-label status-${status}`;
        lbl.querySelector(".cl-status").textContent = statusText;
      }
    }

    function updateState(nodeId, flags) {
      const info = NODE_ZONE_MAP[nodeId] || { target: "registrar", link: null, alert: "Mepwe Campus Network" };
      activeZoneId = info.target;

      ZONES.forEach((z) => {
        zoneObjects[z.id].shield.visible = false;
        setZoneVisual(z.id, z.id === "vault" ? "secure" : "normal", z.id === "vault" ? "AIR-GAPPED" : "ONLINE");
      });

      if (flags.B1 === "B1_COMPROMISED") setZoneVisual("dean", "compromised", "ADMIN COMPROMISED");
      else if (flags.B1 === "B1_VERIFIED") setZoneVisual("dean", "secure", "IOC LOGGED");
      else if (flags.B1 === "B1_DELAYED") setZoneVisual("dean", "alert", "UNRESOLVED");

      if (flags.B2 === "B2_HARDENED") {
        setZoneVisual("edge", "secure", "VPN + WAF");
        zoneObjects.edge.shield.visible = true;
        zoneObjects.edge.shieldMat.color.setHex(0x10b981);
      } else if (flags.B2 === "B2_LEFT_OPEN") {
        setZoneVisual("edge", "compromised", "STAGING EXPOSED");
      } else if (flags.B2 === "B2_IPBLOCK_ONLY") {
        setZoneVisual("edge", "alert", "PROXY BYPASS");
      }

      rogueGroup.visible = nodeId === "D07" || flags.B3 === "B3_CERT_BYPASSED" || flags.B3 === "B3_ROLLBACK_BLIND";
      if (flags.B3 === "B3_MITM_STOPPED") {
        setZoneVisual("union", "secure", "TLS 1.3 + HSTS");
        zoneObjects.union.shield.visible = true;
        zoneObjects.union.shieldMat.color.setHex(0x38bdf8);
      } else if (flags.B3 === "B3_CERT_BYPASSED") {
        setZoneVisual("union", "compromised", "MITM ACTIVE");
      } else if (flags.B3 === "B3_ROLLBACK_BLIND") {
        setZoneVisual("union", "alert", "ROGUE AP ACTIVE");
      }

      if (flags.B4 === "B4_ISOLATED_CLEAN") {
        setZoneVisual("cashier", "isolated", "EDR ISOLATED");
        zoneObjects.cashier.shield.visible = true;
        zoneObjects.cashier.shieldMat.color.setHex(0x38bdf8);
      } else if (flags.B4 === "B4_IGNORED_LIVE") {
        setZoneVisual("cashier", "compromised", "RANSOMWARE LIVE");
        setZoneVisual("registrar", "compromised", "SHARES LOCKED");
      } else if (flags.B4 === "B4_REBOOTED_SPREAD") {
        setZoneVisual("cashier", "compromised", "PERSISTENCE SPREAD");
      }

      if (zoneObjects[activeZoneId] && zoneObjects[activeZoneId].status !== "compromised") {
        setZoneVisual(activeZoneId, "alert", "ACTIVE INCIDENT");
      }

      linkObjects.forEach((lk) => {
        const isTargetLink =
          info.link &&
          ((lk.from === info.link[0] && lk.to === info.link[1]) ||
            (lk.from === info.link[1] && lk.to === info.link[0]));

        if (lk.airgapped) {
          const activeRestore = nodeId === "D13";
          lk.tubeMat.opacity = activeRestore ? 0.92 : 0.12;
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

      const pos = zoneObjects[activeZoneId].group.position;
      desiredLook.set(pos.x * 0.28, 0.55, pos.z * 0.28);

      if (captionEl) captionEl.textContent = `${nodeId} · ${info.alert}`;
      if (inspectEl) inspectEl.classList.add("hidden");
    }

    function triggerFeedback(rating, nodeId) {
      const info = NODE_ZONE_MAP[nodeId] || { target: "registrar" };
      const targetPos = zoneObjects[info.target].group.position;
      const color = rating === "optimal" ? 0x10b981 : rating === "mixed" ? 0xf59e0b : 0xef4444;
      const ringMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.92, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.72, 32), ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(targetPos.x, 0.24, targetPos.z);
      scene.add(ring);
      shockwaves.push({ mesh: ring, mat: ringMat, scale: 1 });
    }

    function resetCamera() {
      targetYaw = 0.08;
      targetPitch = 0.64;
      targetRadius = 16.0;
      desiredLook.set(0, 0.5, 0);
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
        scene.fog = new THREE.FogExp2(0xe8e2d8, 0.016);
        hemiLight.intensity = 1.05;
        sunLight.intensity = 1.15;
      } else {
        scene.fog = new THREE.FogExp2(0x0b090a, 0.022);
        hemiLight.intensity = 0.72;
        sunLight.intensity = 0.95;
      }
    }

    window.addEventListener("resize", resize);

    let clock = 0;
    const projVec = new THREE.Vector3();

    function animate() {
      requestAnimationFrame(animate);
      if (paused) return;

      clock += 0.025;
      if (!dragging) targetYaw += 0.00045;

      yaw += (targetYaw - yaw) * 0.06;
      pitch += (targetPitch - pitch) * 0.06;
      camRadius += (targetRadius - camRadius) * 0.08;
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

      ZONES.forEach((z) => {
        const obj = zoneObjects[z.id];
        const isActive = z.id === activeZoneId;
        const pulse = isActive ? 1 + Math.sin(clock * 3.2) * 0.08 : 1;
        obj.halo.scale.set(pulse, pulse, 1);
        obj.haloMat.opacity = isActive ? 0.85 : 0.25;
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
        sw.mat.opacity -= 0.03;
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
          const labelY = z.id === "dean" ? 3.55 : z.id === "registrar" ? 2.65 : 2.35;
          projVec.set(obj.group.position.x, labelY, obj.group.position.z);
          projVec.project(camera);
          const x = (projVec.x * 0.5 + 0.5) * cw;
          const y = (-projVec.y * 0.5 + 0.5) * ch;
          const lbl = labelEls[z.id];
          if (lbl) {
            lbl.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
            lbl.style.opacity = projVec.z < 1 ? "1" : "0";
          }
        });
      }
    }

    animate();

    return { updateState, triggerFeedback, resetCamera, resize, setPaused, setTheme };
  }

  return { createCampusScene };
})();
