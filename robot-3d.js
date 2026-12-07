(() => {
    const mount = document.getElementById("canvas-mount");
    const widget = document.getElementById("robot-widget");
    const THREE = window.THREE;

    if (!mount || !widget) {
        return;
    }

    if (!THREE) {
        console.error("The interactive robot could not load because Three.js is unavailable.");
        return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.18, 7.4);

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (error) {
        console.error("The interactive robot could not initialize WebGL.", error);
        return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.domElement.setAttribute("aria-hidden", "true");
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffe6c6, 0.72));

    const keyLight = new THREE.DirectionalLight(0xfff4df, 1.15);
    keyLight.position.set(4.5, 6.5, 5.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xc17a3d, 0.5);
    fillLight.position.set(-5, 2, 3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf0b766, 0.8);
    rimLight.position.set(-3, 4, -5);
    scene.add(rimLight);

    const coreLight = new THREE.PointLight(0xd85b12, 0.55, 6);
    coreLight.position.set(0, -0.35, 2);
    scene.add(coreLight);

    const headLight = new THREE.PointLight(0xe8a36a, 0.25, 5);
    headLight.position.set(0, 1.85, 0.8);
    scene.add(headLight);

    const ceramic = new THREE.MeshStandardMaterial({ color: 0x7a4a2d, roughness: 0.26, metalness: 0.22 });
    const cobalt = new THREE.MeshStandardMaterial({ color: 0x3a1c11, roughness: 0.26, metalness: 0.42 });
    const blueTrim = new THREE.MeshStandardMaterial({ color: 0xd79a52, roughness: 0.22, metalness: 0.48 });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xf0c77e, roughness: 0.18, metalness: 0.78 });
    const visorMaterial = new THREE.MeshStandardMaterial({ color: 0x170b07, roughness: 0.08, metalness: 0.75 });
    const eyeMaterial = new THREE.MeshStandardMaterial({
        color: 0xffd27a,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.25,
        roughness: 0.08
    });
    const coreMaterial = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xf97316,
        emissiveIntensity: 0.65,
        roughness: 0.15,
        metalness: 0.1
    });
    const orange = new THREE.MeshStandardMaterial({
        color: 0xd85b12,
        emissive: 0xb94716,
        emissiveIntensity: 0.6,
        roughness: 0.2,
        metalness: 0.2
    });
    const haloMaterial = new THREE.MeshBasicMaterial({
        color: 0xf4ba63,
        transparent: true,
        opacity: 0,
        depthWrite: false
    });

    const robot = new THREE.Group();
    scene.add(robot);

    const shadow = new THREE.Mesh(
        new THREE.CircleGeometry(0.95, 48),
        new THREE.MeshBasicMaterial({ color: 0x3a1c11, transparent: true, opacity: 0.13 })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -1.78;
    scene.add(shadow);

    const floorRing = new THREE.Mesh(
        new THREE.RingGeometry(1.12, 1.18, 64),
        new THREE.MeshBasicMaterial({ color: 0xd79a52, side: THREE.DoubleSide, transparent: true, opacity: 0.26 })
    );
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = -1.77;
    scene.add(floorRing);

    const pingRingMaterial = new THREE.MeshBasicMaterial({
        color: 0xf97316,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0
    });
    const pingRing = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.06, 64), pingRingMaterial);
    pingRing.rotation.x = -Math.PI / 2;
    pingRing.position.y = -1.76;
    scene.add(pingRing);

    const torso = new THREE.Group();
    torso.position.y = -0.56;
    robot.add(torso);

    torso.add(new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.56, 1.08, 40), ceramic));

    const shoulderRim = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.075, 20, 48), cobalt);
    shoulderRim.rotation.x = Math.PI / 2;
    shoulderRim.position.y = 0.52;
    torso.add(shoulderRim);

    const chestHousing = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.055, 20, 48), cobalt);
    chestHousing.position.set(0, 0.06, 0.7);
    torso.add(chestHousing);

    const chestTrim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.025, 16, 36), chrome);
    chestTrim.position.set(0, 0.06, 0.72);
    torso.add(chestTrim);

    const chestCore = new THREE.Mesh(new THREE.SphereGeometry(0.135, 28, 28), coreMaterial);
    chestCore.position.set(0, 0.06, 0.72);
    torso.add(chestCore);

    const chestHalo = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 24), haloMaterial);
    chestHalo.position.set(0, 0.06, 0.72);
    torso.add(chestHalo);

    const thruster = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.26, 0.3, 32), cobalt);
    thruster.position.y = -0.66;
    torso.add(thruster);

    const thrusterRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 16, 36), orange);
    thrusterRing.rotation.x = Math.PI / 2;
    thrusterRing.position.y = -0.82;
    torso.add(thrusterRing);

    function createArm(side) {
        const pivot = new THREE.Group();
        pivot.position.set(side * 0.94, 0.28, 0);

        const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 24), cobalt);
        pivot.add(shoulder);

        const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, 0.34, 20), chrome);
        upperArm.position.set(side * 0.06, -0.22, 0.02);
        upperArm.rotation.z = side * 0.16;
        pivot.add(upperArm);

        const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.115, 20, 20), blueTrim);
        elbow.position.set(side * 0.11, -0.4, 0.05);
        pivot.add(elbow);

        const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.125, 0.38, 24), ceramic);
        forearm.position.set(side * 0.13, -0.62, 0.1);
        forearm.rotation.x = -0.18;
        pivot.add(forearm);

        const handRing = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.035, 16, 28), orange);
        handRing.position.set(side * 0.13, -0.85, 0.15);
        handRing.rotation.y = Math.PI / 2;
        pivot.add(handRing);

        return pivot;
    }

    const leftArm = createArm(-1);
    const rightArm = createArm(1);
    torso.add(leftArm, rightArm);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.25, 0.28, 28), chrome);
    neck.position.y = 0.16;
    robot.add(neck);

    const head = new THREE.Group();
    head.position.y = 0.88;
    robot.add(head);

    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.86, 40, 32), ceramic);
    shell.scale.set(1.2, 0.85, 0.94);
    head.add(shell);

    const brow = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.03, 12, 48, Math.PI * 0.72), blueTrim);
    brow.rotation.x = Math.PI / 2 - 0.35;
    brow.rotation.z = Math.PI * 0.14;
    brow.position.set(0, 0.34, 0.14);
    head.add(brow);

    const visor = new THREE.Mesh(new THREE.SphereGeometry(0.78, 36, 28), visorMaterial);
    visor.scale.set(1.07, 0.62, 0.68);
    visor.position.set(0, -0.02, 0.36);
    head.add(visor);

    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(0, -0.02, 0.86);
    head.add(eyeGroup);

    const leftEye = new THREE.Mesh(new THREE.SphereGeometry(0.135, 24, 24), eyeMaterial);
    leftEye.position.x = -0.29;
    leftEye.scale.set(1.05, 1.15, 0.5);
    eyeGroup.add(leftEye);

    const rightEye = new THREE.Mesh(new THREE.SphereGeometry(0.135, 24, 24), eyeMaterial);
    rightEye.position.x = 0.29;
    rightEye.scale.set(1.05, 1.15, 0.5);
    eyeGroup.add(rightEye);

    const expressionCanvas = document.createElement("canvas");
    expressionCanvas.width = 512;
    expressionCanvas.height = 256;
    const expressionContext = expressionCanvas.getContext("2d");
    const expressionTexture = new THREE.CanvasTexture(expressionCanvas);
    const expressionMaterial = new THREE.MeshBasicMaterial({
        map: expressionTexture,
        transparent: true,
        opacity: 0,
        depthWrite: false
    });
    const expression = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 0.56), expressionMaterial);
    expression.position.set(0, -0.02, 0.9);
    head.add(expression);

    function drawGreeting(color) {
        expressionContext.clearRect(0, 0, 512, 256);
        expressionContext.save();
        expressionContext.font = 'bold 148px "Inter", sans-serif';
        expressionContext.textAlign = "center";
        expressionContext.textBaseline = "middle";
        expressionContext.shadowColor = color;
        expressionContext.shadowBlur = 28;
        expressionContext.fillStyle = "#FFFFFF";
        expressionContext.fillText("Hi !!", 256, 132);
        expressionContext.restore();
        expressionTexture.needsUpdate = true;
    }

    const moods = [
        { eye: 0xffd27a, glow: "#FFD27A", core: 0xf59e0b, coreGlow: 0xf97316 },
        { eye: 0xff9868, glow: "#FF9868", core: 0xd85b12, coreGlow: 0xb94716 },
        { eye: 0xf5dfc4, glow: "#F5DFC4", core: 0xe8a36a, coreGlow: 0xc17a3d },
        { eye: 0xffc46a, glow: "#FFC46A", core: 0xf4ba63, coreGlow: 0xd85b12 }
    ];
    let moodIndex = 0;
    let greetingUntil = 0;

    function applyMood(index) {
        const mood = moods[index % moods.length];
        eyeMaterial.color.setHex(mood.eye);
        eyeMaterial.emissive.setHex(mood.eye);
        coreMaterial.color.setHex(mood.core);
        coreMaterial.emissive.setHex(mood.coreGlow);
        pingRingMaterial.color.setHex(mood.core);
        coreLight.color.setHex(mood.coreGlow);
        headLight.color.setHex(mood.core);
        rimLight.color.setHex(mood.eye);
        drawGreeting(mood.glow);
    }

    applyMood(0);

    function createEarPod(side) {
        const ear = new THREE.Group();
        ear.position.set(side, 0, 0);

        const outer = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 28), cobalt);
        outer.rotation.z = Math.PI / 2;
        ear.add(outer);

        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.028, 12, 24), blueTrim);
        ring.rotation.y = Math.PI / 2;
        ring.position.x = side * 0.075;
        ear.add(ring);
        return ear;
    }

    head.add(createEarPod(-1), createEarPod(1));

    const antennaHalos = [];
    function createAntenna(side) {
        const antenna = new THREE.Group();
        antenna.position.set(side * 0.48, 0.66, -0.04);
        antenna.rotation.z = side * -0.22;

        const base = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 16), chrome);
        antenna.add(base);

        const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.042, 0.48, 16), cobalt);
        stalk.position.y = 0.24;
        antenna.add(stalk);

        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.09, 20, 20), coreMaterial);
        tip.position.y = 0.49;
        antenna.add(tip);

        const tipHalo = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 20), haloMaterial);
        tipHalo.position.y = 0.49;
        antenna.add(tipHalo);
        antennaHalos.push(tipHalo);
        return antenna;
    }

    const leftAntenna = createAntenna(-1);
    const rightAntenna = createAntenna(1);
    head.add(leftAntenna, rightAntenna);

    let targetX = 0.12;
    let targetY = -0.06;
    let currentX = targetX;
    let currentY = targetY;
    let scrollLevel = 0;
    let pingProgress = 1;
    let welcomeProgress = 0;
    let nextBlinkAt = performance.now() + 2600;
    let blinkAmount = 0;

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    window.addEventListener("pointermove", (event) => {
        targetX = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
        targetY = -((event.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    }, { passive: true });

    widget.addEventListener("click", () => {
        moodIndex = (moodIndex + 1) % moods.length;
        applyMood(moodIndex);
        pingProgress = 0;
        greetingUntil = performance.now() + 1100;
    });

    widget.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            widget.click();
        }
    });

    widget.addEventListener("dblclick", () => {
        welcomeProgress = 0;
    });

    window.addEventListener("scroll", () => {
        const documentHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        scrollLevel = clamp(window.scrollY / documentHeight, 0, 1);
    }, { passive: true });

    function resize() {
        const width = Math.max(1, mount.clientWidth);
        const height = Math.max(1, mount.clientHeight);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    window.addEventListener("resize", resize, { passive: true });
    resize();

    function animate(now) {
        requestAnimationFrame(animate);

        currentX += (targetX - currentX) * 0.12;
        currentY += (targetY - currentY) * 0.12;
        const time = now * 0.002;
        const welcomeEase = 1 - Math.pow(1 - clamp(welcomeProgress, 0, 1), 3);
        const waveBlend = welcomeProgress < 1 ? Math.sin(welcomeProgress * Math.PI) : 0;
        welcomeProgress = Math.min(1, welcomeProgress + 0.0045);

        if (now > nextBlinkAt) {
            blinkAmount = Math.min(Math.PI, blinkAmount + 0.18);
            if (blinkAmount >= Math.PI) {
                blinkAmount = 0;
                nextBlinkAt = now + 2600 + Math.random() * 2400;
            }
        }
        const eyeScaleY = 1.15 * (1 - Math.sin(blinkAmount) * 0.88);
        leftEye.scale.y = eyeScaleY;
        rightEye.scale.y = eyeScaleY;

        robot.position.y = Math.sin(time) * 0.09 - scrollLevel * 0.22 - (1 - welcomeEase) * 1.1;
        robot.scale.setScalar(0.75 + welcomeEase * 0.25);
        robot.rotation.y = currentX * 0.26 * welcomeEase;
        robot.rotation.x = (-currentY * 0.12 + scrollLevel * 0.18) * welcomeEase;

        head.rotation.y = currentX * 0.5;
        head.rotation.x = -currentY * 0.26 - waveBlend * 0.08;
        head.rotation.z = -currentX * 0.08 + waveBlend * 0.14;
        eyeGroup.position.x = currentX * 0.13;
        eyeGroup.position.y = -0.02 + currentY * 0.085;

        leftAntenna.rotation.z = 0.22 + Math.sin(time * 2.2) * 0.04;
        rightAntenna.rotation.z = -0.22 - Math.sin(time * 2.2) * 0.04;
        leftArm.rotation.x = -currentY * 0.36 + Math.sin(time * 1.5) * 0.06;
        leftArm.rotation.z = 0.08;
        rightArm.rotation.x = currentY * 0.36 - Math.sin(time * 1.5) * 0.06;
        rightArm.rotation.z = -0.08 + waveBlend * (2.35 + Math.sin(time * 8) * 0.32);

        chestCore.scale.setScalar(1 + scrollLevel * 0.2);
        chestHousing.rotation.z += 0.015 + scrollLevel * 0.05;
        shadow.scale.setScalar(clamp(1 - robot.position.y * 0.22, 0.5, 1.2));

        const greeting = now < greetingUntil;
        eyeGroup.visible = !greeting;
        expressionMaterial.opacity = greeting ? 1 : 0;

        if (pingProgress < 1) {
            pingProgress = Math.min(1, pingProgress + 0.0095);
            const glow = Math.sin(pingProgress * Math.PI);
            pingRingMaterial.opacity = (1 - pingProgress) * 0.72;
            pingRing.scale.setScalar(1 + pingProgress * 2.1);
            coreMaterial.emissiveIntensity = 0.65 + glow * 3.2;
            haloMaterial.opacity = glow * 0.52;
            chestHalo.scale.setScalar(1 + glow * 0.85);
            antennaHalos.forEach((halo) => halo.scale.setScalar(1 + glow * 0.85));
            coreLight.intensity = 0.55 + glow * 2.4;
            headLight.intensity = 0.25 + glow * 2.2;
        } else {
            pingRingMaterial.opacity = 0;
            pingRing.scale.setScalar(1);
            coreMaterial.emissiveIntensity = 0.65;
            haloMaterial.opacity = 0;
            chestHalo.scale.setScalar(1);
            antennaHalos.forEach((halo) => halo.scale.setScalar(1));
            coreLight.intensity = 0.55;
            headLight.intensity = 0.25;
        }

        camera.position.z = 7.4 - scrollLevel * 1.1;
        renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
})();
