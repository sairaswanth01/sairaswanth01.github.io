(() => {
    const root = document.getElementById("projects");
    if (!root || root.dataset.galleryInitialized === "true") return;
    root.dataset.galleryInitialized = "true";

    const projects = [
        {
            title: "Chendhuran College Website",
            description: "A comprehensive academic portal providing student and faculty resources.",
            category: "Website",
            tags: ["Web Development", "Education"],
            image: "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fchendhuran.ac.in%2F?w=800",
            href: "https://chendhuran.ac.in/",
            action: "Live Demo",
            aspect: 1.4
        },
        {
            title: "Heart Health Awareness",
            description: "A minimalist social media graphic promoting healthy eating and heart health.",
            category: "Graphic Design",
            tags: ["Social Media", "Design"],
            image: "projects/Apple Transparent -1.webp",
            href: "projects/Apple Transparent -1.jpg",
            action: "View Design",
            aspect: 1.1
        },
        {
            title: "Strawberry Ice Cream Ad",
            description: "A product advertisement focusing on appetite appeal and visual composition.",
            category: "Graphic Design",
            tags: ["Advertisement", "Product"],
            image: "projects/ICE CREAM RGB.webp",
            href: "projects/ICE CREAM RGB.jpg",
            action: "View Design",
            aspect: 1.5
        },
        {
            title: "Polarize Brand Identity",
            description: "A modern brand identity design featuring logo creation and professional presentation.",
            category: "Graphic Design",
            tags: ["Branding", "Logo"],
            image: "projects/AC logo Polarize.webp",
            href: "projects/AC logo Polarize.jpg",
            action: "View Design",
            aspect: 1.3
        },
        {
            title: "Scent Product Poster",
            description: "A sophisticated product poster emphasizing elegance and premium aesthetics.",
            category: "Graphic Design",
            tags: ["Poster", "Product"],
            image: "projects/Scent Poster.webp",
            href: "projects/Scent Poster.jpg",
            action: "View Design",
            aspect: 0.8
        },
        {
            title: "Sprite Refreshment Ad",
            description: "A vibrant advertisement poster focusing on refreshment and brand presentation.",
            category: "Graphic Design",
            tags: ["Advertisement", "Branding"],
            image: "projects/Sprite AD Poster CYMK.webp",
            href: "projects/Sprite AD Poster CYMK.jpg",
            action: "View Design",
            aspect: 0.8
        },
        {
            title: "INVENTRA",
            description: "A smart inventory management system for products, stock, sales, purchases and suppliers.",
            category: "Published Project",
            tags: ["PHP", "MySQL"],
            image: "projects/inventra.webp",
            href: "https://invtmgmtsm.gt.tc/",
            action: "Live Demo",
            aspect: 1.45
        },
        {
            title: "Medi-AI",
            description: "An intelligent healthcare monitoring and patient management system.",
            category: "Published Project",
            tags: ["PHP", "Healthcare"],
            image: "projects/mediai.webp",
            href: "https://mediaism.gt.tc/",
            action: "Live Demo",
            aspect: 1.45
        },
        {
            title: "EduSphere AI",
            description: "An intelligent campus ecosystem for academic analytics and AI-powered learning management.",
            category: "Published Project",
            tags: ["PHP", "AI", "MySQL"],
            image: "projects/edusphere.webp",
            href: "https://edusphereaism.xo.je/",
            action: "Live Demo",
            aspect: 1.45
        },
        {
            title: "Alagu Chettinadu Snacks",
            description: "Pouch Designing",
            category: "Published Project",
            tags: ["CorelDRAW", "Designing", "Photoshop"],
            image: "projects/alagu.webp",
            href: "projects/alagu.jpg",
            action: "View Design",
            aspect: 1.1
        }
    ];

    const canvas = root.querySelector("#project-gallery-canvas");
    const loader = root.querySelector("#project-gallery-loader");
    const loaderBar = root.querySelector("#project-gallery-loader-bar");
    const loaderPercent = root.querySelector("#project-gallery-loader-percent");
    const fallback = root.querySelector("#project-gallery-fallback");
    const status = root.querySelector("#project-gallery-status");
    const errorNotice = root.querySelector("#project-gallery-error");
    const title = root.querySelector("#project-gallery-title");
    const description = root.querySelector("#project-gallery-description");
    const tags = root.querySelector("#project-gallery-tags");
    const category = root.querySelector("#project-gallery-category");
    const counter = root.querySelector("#project-gallery-counter");
    const hint = root.querySelector("#project-gallery-hint");
    const openLink = root.querySelector("#project-gallery-open");
    const closeButton = root.querySelector("#project-gallery-close");
    const previousButton = root.querySelector("#project-gallery-previous");
    const nextButton = root.querySelector("#project-gallery-next");
    const autoplayButton = root.querySelector("#project-gallery-autoplay");
    const fullscreenButton = root.querySelector("#project-gallery-fullscreen");

    const requiredElements = [
        canvas, loader, loaderBar, loaderPercent, fallback, status, errorNotice, title,
        category, description, tags, counter, hint, openLink, closeButton, previousButton,
        nextButton, autoplayButton, fullscreenButton
    ];
    if (requiredElements.some(element => !element)) {
        console.error("Selected Works gallery: Required elements are missing.");
        return;
    }

    function renderFallback(message) {
        root.classList.add("is-gallery-fallback");
        loader.classList.add("is-hidden");
        fallback.hidden = false;
        status.textContent = message;
        fallback.replaceChildren();

        projects.forEach(project => {
            const card = document.createElement("article");
            card.className = "gallery-fallback-card";

            const image = document.createElement("img");
            image.src = project.image;
            image.alt = project.title;
            image.loading = "lazy";
            image.decoding = "async";
            image.addEventListener("error", () => {
                image.hidden = true;
                card.classList.add("has-no-image");
            }, { once: true });

            const details = document.createElement("div");
            details.className = "gallery-fallback-details";

            const type = document.createElement("span");
            type.className = "gallery-fallback-category";
            type.textContent = project.category;

            const heading = document.createElement("h3");
            heading.textContent = project.title;

            const description = document.createElement("p");
            description.textContent = project.description;

            const tags = document.createElement("p");
            tags.className = "gallery-fallback-tags";
            tags.textContent = project.tags.join(" · ");

            const link = document.createElement("a");
            link.href = project.href;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = project.action;

            details.append(type, heading, description, tags, link);
            card.append(image, details);
            fallback.appendChild(card);
        });
    }

    const gl = canvas.getContext("webgl2", {
        alpha: false,
        antialias: true,
        powerPreference: "high-performance"
    });

    if (!gl) {
        renderFallback("3D preview is unavailable in this browser. Browse all projects below.");
        return;
    }

    function showGalleryError(message) {
        errorNotice.textContent = message;
        errorNotice.hidden = false;
    }

    const vertexShaderSource = `#version 300 es
        layout(location = 0) in vec3 aPosition;
        layout(location = 1) in vec2 aTexCoord;

        uniform mat4 uProjection;
        uniform mat4 uView;
        uniform float uCenter;
        uniform float uWidth;
        uniform float uHeight;
        uniform float uAmplitude;
        uniform float uFrequency;
        uniform float uFocus;
        uniform float uFullWidth;
        uniform float uFullHeight;
        uniform float uReflection;

        out vec2 vTexCoord;
        out float vWorldX;
        out float vSlope;
        out float vReflectionY;

        void main() {
            float worldX = uCenter + aPosition.x * uWidth;
            float slope = -uAmplitude * uFrequency * cos(uFrequency * worldX);
            float curveZ = -uAmplitude * sin(uFrequency * worldX);

            float ribbonY = uReflection > 0.5
                ? -aPosition.y * uHeight * 0.52
                : (aPosition.y - 0.5) * uHeight + 0.45;
            vec3 ribbonPosition = vec3(worldX, ribbonY, curveZ);

            float focusY = uReflection > 0.5
                ? -aPosition.y * uFullHeight * 0.42
                : (aPosition.y - 0.5) * uFullHeight + 1.6;
            vec3 focusPosition = vec3(aPosition.x * uFullWidth, focusY, 0.12);

            vec3 position = mix(ribbonPosition, focusPosition, uFocus);
            vTexCoord = aTexCoord;
            vWorldX = mix(worldX, 0.0, uFocus);
            vSlope = mix(slope, 0.0, uFocus);
            vReflectionY = aPosition.y;

            gl_Position = uProjection * uView * vec4(position, 1.0);
        }`;

    const fragmentShaderSource = `#version 300 es
        precision highp float;

        in vec2 vTexCoord;
        in float vWorldX;
        in float vSlope;
        in float vReflectionY;

        uniform sampler2D uTexture;
        uniform float uOpacity;
        uniform float uAspect;
        uniform float uReflection;

        out vec4 fragColor;

        void main() {
            float edgeFade = 1.0 - smoothstep(8.0, 11.0, abs(vWorldX));
            if (edgeFade <= 0.001 || uOpacity <= 0.001) discard;

            vec2 borderWidth = vec2(0.012 / max(uAspect, 0.5), 0.012);
            vec2 borderMask = smoothstep(vec2(0.0), borderWidth, vTexCoord)
                * smoothstep(vec2(0.0), borderWidth, 1.0 - vTexCoord);
            float imageMask = borderMask.x * borderMask.y;

            float normalZ = inversesqrt(1.0 + vSlope * vSlope);
            float shade = 0.88 + 0.12 * clamp(normalZ, 0.0, 1.0);
            vec3 frameColor = vec3(0.98, 0.92, 0.84);
            vec3 imageColor = texture(uTexture, vTexCoord).rgb;
            vec3 color = mix(frameColor, imageColor, imageMask) * shade;

            if (uReflection > 0.5) {
                float fade = pow(1.0 - vReflectionY, 1.7) * 0.34;
                fragColor = vec4(color, fade * uOpacity * edgeFade);
            } else {
                fragColor = vec4(color, uOpacity * edgeFade);
            }
        }`;

    const floorVertexShaderSource = `#version 300 es
        layout(location = 0) in vec3 aPosition;
        uniform mat4 uProjection;
        uniform mat4 uView;
        out vec3 vWorldPosition;

        void main() {
            vWorldPosition = aPosition;
            gl_Position = uProjection * uView * vec4(aPosition, 1.0);
        }`;

    const floorFragmentShaderSource = `#version 300 es
        precision highp float;
        in vec3 vWorldPosition;
        out vec4 fragColor;

        void main() {
            float distanceFromCenter = length(vWorldPosition.xz * vec2(0.24, 0.42));
            float amberGlow = exp(-distanceFromCenter * 0.28);
            vec3 espresso = vec3(0.16, 0.095, 0.065);
            vec3 terracottaLight = vec3(0.12, 0.045, 0.012) * amberGlow;
            fragColor = vec4(espresso + terracottaLight, 1.0);
        }`;

    function compileShader(type, source) {
        const shader = gl.createShader(type);
        if (!shader) throw new Error("Unable to allocate a WebGL shader.");
        gl.shaderSource(shader, source);
        gl.compileShader(shader);

        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            const details = gl.getShaderInfoLog(shader) || "Unknown shader compilation error.";
            gl.deleteShader(shader);
            throw new Error(details);
        }
        return shader;
    }

    function createProgram(vertexSource, fragmentSource) {
        const vertexShader = compileShader(gl.VERTEX_SHADER, vertexSource);
        const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
        const program = gl.createProgram();

        if (!program) {
            gl.deleteShader(vertexShader);
            gl.deleteShader(fragmentShader);
            throw new Error("Unable to allocate a WebGL program.");
        }

        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);

        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            const details = gl.getProgramInfoLog(program) || "Unknown shader link error.";
            gl.deleteProgram(program);
            throw new Error(details);
        }
        return program;
    }

    let cardProgram;
    let floorProgram;
    try {
        cardProgram = createProgram(vertexShaderSource, fragmentShaderSource);
        floorProgram = createProgram(floorVertexShaderSource, floorFragmentShaderSource);
    } catch (error) {
        console.error("Selected Works gallery: WebGL shader setup failed.", error);
        renderFallback("The 3D preview could not start. Browse all projects below.");
        return;
    }

    function makeGeometry(vertices, stride, attributes) {
        const vao = gl.createVertexArray();
        const buffer = gl.createBuffer();
        if (!vao || !buffer) throw new Error("Unable to allocate WebGL geometry.");

        gl.bindVertexArray(vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
        attributes.forEach(attribute => {
            gl.enableVertexAttribArray(attribute.location);
            gl.vertexAttribPointer(
                attribute.location,
                attribute.size,
                gl.FLOAT,
                false,
                stride,
                attribute.offset
            );
        });
        gl.bindVertexArray(null);
        return vao;
    }

    const cardVertices = [];
    const meshSegments = 36;
    for (let index = 0; index <= meshSegments; index++) {
        const u = index / meshSegments;
        const x = u - 0.5;
        cardVertices.push(x, 0, 0, u, 0);
        cardVertices.push(x, 1, 0, u, 1);
    }
    const cardVao = makeGeometry(cardVertices, 20, [
        { location: 0, size: 3, offset: 0 },
        { location: 1, size: 2, offset: 12 }
    ]);

    const floorVertices = [
        -40, 0, -30, 40, 0, -30,
        -40, 0, 30, 40, 0, 30
    ];
    const floorVao = makeGeometry(floorVertices, 12, [
        { location: 0, size: 3, offset: 0 }
    ]);

    function makePlaceholderTexture(project, texture) {
        const placeholder = document.createElement("canvas");
        placeholder.width = 480;
        placeholder.height = 320;
        const context = placeholder.getContext("2d");
        if (!context) throw new Error("Unable to draw a project preview placeholder.");

        const gradient = context.createLinearGradient(0, 0, 480, 320);
        gradient.addColorStop(0, "#59392c");
        gradient.addColorStop(1, "#251a15");
        context.fillStyle = gradient;
        context.fillRect(0, 0, placeholder.width, placeholder.height);
        context.fillStyle = "#f5bd78";
        context.font = "600 15px Arial, sans-serif";
        context.textAlign = "center";
        context.fillText(project.category.toUpperCase(), 240, 145);
        context.fillStyle = "#fff4e8";
        context.font = "32px Georgia, serif";
        context.fillText(project.title.slice(0, 26), 240, 190);

        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, placeholder);
        gl.generateMipmap(gl.TEXTURE_2D);
    }

    const textures = projects.map(project => {
        const texture = gl.createTexture();
        if (!texture) throw new Error("Unable to allocate a project texture.");
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        makePlaceholderTexture(project, texture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

        const image = new Image();
        image.decoding = "async";
        let progressCompleted = false;
        const progressTimeout = window.setTimeout(() => {
            if (progressCompleted) return;
            progressCompleted = true;
            showGalleryError("A project preview took too long to load; its placeholder is shown.");
            updateLoadProgress();
        }, 10000);
        const completeImageProgress = () => {
            if (progressCompleted) return;
            progressCompleted = true;
            window.clearTimeout(progressTimeout);
            updateLoadProgress();
        };
        const imageUrl = new URL(project.image, document.baseURI);
        if (imageUrl.origin !== window.location.origin) image.crossOrigin = "anonymous";

        image.onload = () => {
            if (image.naturalWidth && image.naturalHeight) {
                project.aspect = image.naturalWidth / image.naturalHeight;
                layoutDirty = true;
            }

            let textureSource = image;
            const largestEdge = Math.max(image.naturalWidth, image.naturalHeight);
            if (largestEdge > maxTextureEdge) {
                const scale = maxTextureEdge / largestEdge;
                const resizedImage = document.createElement("canvas");
                resizedImage.width = Math.round(image.naturalWidth * scale);
                resizedImage.height = Math.round(image.naturalHeight * scale);
                const context = resizedImage.getContext("2d");
                if (!context) {
                    showGalleryError("A project preview could not be resized; its placeholder is shown.");
                    scheduleRender();
                    completeImageProgress();
                    return;
                }
                context.imageSmoothingEnabled = true;
                context.imageSmoothingQuality = "high";
                try {
                    context.drawImage(image, 0, 0, resizedImage.width, resizedImage.height);
                } catch (error) {
                    console.error(`Selected Works gallery: Could not resize ${project.title}.`, error);
                    showGalleryError("A project preview could not be prepared; its placeholder is shown.");
                    scheduleRender();
                    completeImageProgress();
                    return;
                }
                textureSource = resizedImage;
            }

            try {
                gl.bindTexture(gl.TEXTURE_2D, texture);
                gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, textureSource);
                gl.generateMipmap(gl.TEXTURE_2D);
            } catch (error) {
                console.error(`Selected Works gallery: Could not upload ${project.title}.`, error);
                showGalleryError("A project preview could not be uploaded; its placeholder is shown.");
                scheduleRender();
                completeImageProgress();
                return;
            }
            scheduleRender();
            completeImageProgress();
        };
        image.onerror = () => {
            showGalleryError("Some project previews could not load; placeholders are shown instead.");
            scheduleRender();
            completeImageProgress();
        };
        image.src = project.image;
        return texture;
    });

    const cardUniforms = {
        projection: gl.getUniformLocation(cardProgram, "uProjection"),
        view: gl.getUniformLocation(cardProgram, "uView"),
        center: gl.getUniformLocation(cardProgram, "uCenter"),
        width: gl.getUniformLocation(cardProgram, "uWidth"),
        height: gl.getUniformLocation(cardProgram, "uHeight"),
        amplitude: gl.getUniformLocation(cardProgram, "uAmplitude"),
        frequency: gl.getUniformLocation(cardProgram, "uFrequency"),
        focus: gl.getUniformLocation(cardProgram, "uFocus"),
        fullWidth: gl.getUniformLocation(cardProgram, "uFullWidth"),
        fullHeight: gl.getUniformLocation(cardProgram, "uFullHeight"),
        reflection: gl.getUniformLocation(cardProgram, "uReflection"),
        opacity: gl.getUniformLocation(cardProgram, "uOpacity"),
        aspect: gl.getUniformLocation(cardProgram, "uAspect"),
        texture: gl.getUniformLocation(cardProgram, "uTexture")
    };

    const floorUniforms = {
        projection: gl.getUniformLocation(floorProgram, "uProjection"),
        view: gl.getUniformLocation(floorProgram, "uView")
    };

    const cardHeight = 1.82;
    const cardGap = 0.46;
    const maxTextureEdge = 1536;
    const curveAmplitude = 1.25;
    const curveFrequency = 0.64;
    const verticalFieldOfView = Math.PI / 4;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const autoplayInterval = 4500;
    let autoplayEnabled = !reducedMotion;
    let autoplayTimer = null;
    let centers = [];
    let cardWidths = [];
    let totalLength = 0;
    let layoutDirty = true;
    let loadedImages = 0;
    let currentIndex = 0;
    let targetIndex = 0;
    let selectedIndex = 0;
    let focusedIndex = null;
    let focusBlend = 0;
    let pointerX = 0;
    let pointerY = 0;
    let dragging = false;
    let previousPointerX = 0;
    let dragDistance = 0;
    let animationFrame = 0;
    let isVisible = true;
    let bounds = [];

    function updateLoadProgress() {
        loadedImages += 1;
        const progress = Math.round((loadedImages / projects.length) * 100);
        loaderBar.style.width = `${progress}%`;
        loaderPercent.textContent = `${progress}%`;

        if (loadedImages === projects.length) {
            window.setTimeout(() => loader.classList.add("is-hidden"), 300);
            syncAutoplayTimer();
        }
    }

    function updateLayout() {
        centers = [];
        cardWidths = [];
        totalLength = 0;

        projects.forEach(project => {
            const width = Math.max(1.3, Math.min(cardHeight * project.aspect, 3.5));
            cardWidths.push(width);
            centers.push(totalLength + width / 2);
            totalLength += width + cardGap;
        });
        layoutDirty = false;
    }

    function syncGalleryChrome() {
        document.body.classList.toggle(
            "gallery-interaction-active",
            focusedIndex !== null || document.fullscreenElement === root
        );
    }

    function positiveModulo(value, modulo) {
        return ((value % modulo) + modulo) % modulo;
    }

    function perspective(fov, aspect, near, far) {
        const scale = 1 / Math.tan(fov / 2);
        const range = 1 / (near - far);
        return new Float32Array([
            scale / aspect, 0, 0, 0,
            0, scale, 0, 0,
            0, 0, (far + near) * range, -1,
            0, 0, 2 * far * near * range, 0
        ]);
    }

    function lookAt(eye, center, up) {
        let z0 = eye[0] - center[0];
        let z1 = eye[1] - center[1];
        let z2 = eye[2] - center[2];
        let length = Math.hypot(z0, z1, z2) || 1;
        z0 /= length;
        z1 /= length;
        z2 /= length;

        let x0 = up[1] * z2 - up[2] * z1;
        let x1 = up[2] * z0 - up[0] * z2;
        let x2 = up[0] * z1 - up[1] * z0;
        length = Math.hypot(x0, x1, x2) || 1;
        x0 /= length;
        x1 /= length;
        x2 /= length;

        const y0 = z1 * x2 - z2 * x1;
        const y1 = z2 * x0 - z0 * x2;
        const y2 = z0 * x1 - z1 * x0;

        return new Float32Array([
            x0, y0, z0, 0,
            x1, y1, z1, 0,
            x2, y2, z2, 0,
            -(x0 * eye[0] + x1 * eye[1] + x2 * eye[2]),
            -(y0 * eye[0] + y1 * eye[1] + y2 * eye[2]),
            -(z0 * eye[0] + z1 * eye[1] + z2 * eye[2]),
            1
        ]);
    }

    function projectPoint(point, view, projection, width, height) {
        const vx = view[0] * point[0] + view[4] * point[1] + view[8] * point[2] + view[12];
        const vy = view[1] * point[0] + view[5] * point[1] + view[9] * point[2] + view[13];
        const vz = view[2] * point[0] + view[6] * point[1] + view[10] * point[2] + view[14];
        const vw = view[3] * point[0] + view[7] * point[1] + view[11] * point[2] + view[15];
        const clipX = projection[0] * vx + projection[4] * vy + projection[8] * vz + projection[12] * vw;
        const clipY = projection[1] * vx + projection[5] * vy + projection[9] * vz + projection[13] * vw;
        const clipW = projection[3] * vx + projection[7] * vy + projection[11] * vz + projection[15] * vw;
        if (clipW <= 0) return null;
        return {
            x: (clipX / clipW * 0.5 + 0.5) * width,
            y: (-clipY / clipW * 0.5 + 0.5) * height
        };
    }

    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
        const width = Math.round(rect.width * pixelRatio);
        const height = Math.round(rect.height * pixelRatio);

        if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
            gl.viewport(0, 0, width, height);
        }
        layoutDirty = true;
        scheduleRender();
    }

    function updateSelectedProject(index) {
        selectedIndex = positiveModulo(index, projects.length);
        const project = projects[selectedIndex];
        title.textContent = project.title;
        description.textContent = project.description;
        tags.textContent = project.tags.join(" · ");
        category.textContent = project.category;
        counter.textContent = `${String(selectedIndex + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
        openLink.href = project.href;
        openLink.textContent = project.action;
        openLink.hidden = !project.href || !project.action;
        root.classList.toggle("is-project-focused", focusedIndex !== null);
        syncGalleryChrome();
        closeButton.hidden = focusedIndex === null;
        hint.textContent = focusedIndex === null
            ? autoplayEnabled
                ? "AUTO-PLAYING · DRAG / ARROWS TO NAVIGATE · PAUSE ANYTIME"
                : "PAUSED · DRAG OR USE ARROWS · PRESS PLAY TO RESUME"
            : "SELECTED PROJECT · PRESS ESC OR CLOSE TO RETURN";
        status.textContent = `Project ${selectedIndex + 1} of ${projects.length}: ${project.title}`;
        updateAutoplayButton();
    }

    function updateAutoplayButton() {
        const label = autoplayEnabled ? "Pause automatic gallery" : "Play automatic gallery";
        autoplayButton.classList.toggle("is-paused", !autoplayEnabled);
        autoplayButton.setAttribute("aria-label", label);
        autoplayButton.title = label;
    }

    function syncAutoplayTimer() {
        const shouldRun = autoplayEnabled
            && loadedImages === projects.length
            && focusedIndex === null
            && !dragging
            && isVisible
            && !document.hidden;

        if (!shouldRun && autoplayTimer !== null) {
            window.clearInterval(autoplayTimer);
            autoplayTimer = null;
        } else if (shouldRun && autoplayTimer === null) {
            autoplayTimer = window.setInterval(() => {
                if (dragging || focusedIndex !== null || document.hidden || !isVisible) {
                    syncAutoplayTimer();
                    return;
                }
                moveSelection(1);
            }, autoplayInterval);
        }
    }

    function setFocus(index) {
        focusedIndex = index === null ? null : positiveModulo(index, projects.length);
        if (focusedIndex !== null) targetIndex = focusedIndex;
        updateSelectedProject(focusedIndex === null ? Math.round(targetIndex) : focusedIndex);
        syncAutoplayTimer();
        scheduleRender();
    }

    function moveSelection(direction) {
        const nextIndex = Math.round(targetIndex) + direction;
        targetIndex = nextIndex;
        if (focusedIndex !== null) focusedIndex = positiveModulo(nextIndex, projects.length);
        updateSelectedProject(nextIndex);
        syncAutoplayTimer();
        scheduleRender();
    }

    function layoutCards(cameraCenter, view, projection, width, height) {
        const items = [];
        bounds = [];

        projects.forEach((project, index) => {
            let center = centers[index] - cameraCenter;
            while (center > totalLength / 2) center -= totalLength;
            while (center < -totalLength / 2) center += totalLength;

            const z = -curveAmplitude * Math.sin(curveFrequency * center);
            const isFocused = focusedIndex === index;
            const focus = reducedMotion
                ? Number(isFocused)
                : focusValues[index];
            const opacity = focusedIndex === null || isFocused ? 1 : 0;
            const fullHeight = Math.min(
                visibleHeight * 0.4,
                visibleWidth * 0.68 / project.aspect
            );
            const fullWidth = fullHeight * project.aspect;

            items.push({
                index,
                center,
                width: cardWidths[index],
                focus,
                opacity,
                depth: isFocused ? 100 : z,
                fullWidth,
                fullHeight
            });

            if (!isFocused || focusedIndex === null) {
                const halfWidth = cardWidths[index] / 2;
                const points = [
                    projectPoint([center - halfWidth, 0.2, z], view, projection, width, height),
                    projectPoint([center + halfWidth, 0.2, z], view, projection, width, height),
                    projectPoint([center - halfWidth, cardHeight + 0.2, z], view, projection, width, height),
                    projectPoint([center + halfWidth, cardHeight + 0.2, z], view, projection, width, height)
                ].filter(Boolean);

                if (points.length) {
                    bounds.push({
                        index,
                        left: Math.min(...points.map(point => point.x)),
                        right: Math.max(...points.map(point => point.x)),
                        top: Math.min(...points.map(point => point.y)),
                        bottom: Math.max(...points.map(point => point.y))
                    });
                }
            }
        });

        items.sort((first, second) => first.depth - second.depth);
        return items;
    }

    const focusValues = projects.map(() => 0);
    let visibleWidth = 0;
    let visibleHeight = 0;

    function drawFloor(projection, view) {
        gl.useProgram(floorProgram);
        gl.bindVertexArray(floorVao);
        gl.uniformMatrix4fv(floorUniforms.projection, false, projection);
        gl.uniformMatrix4fv(floorUniforms.view, false, view);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    function drawCard(item, reflection, projection, view) {
        gl.useProgram(cardProgram);
        gl.bindVertexArray(cardVao);
        gl.uniformMatrix4fv(cardUniforms.projection, false, projection);
        gl.uniformMatrix4fv(cardUniforms.view, false, view);
        gl.uniform1f(cardUniforms.center, item.center);
        gl.uniform1f(cardUniforms.width, item.width);
        gl.uniform1f(cardUniforms.height, cardHeight);
        gl.uniform1f(cardUniforms.amplitude, curveAmplitude);
        gl.uniform1f(cardUniforms.frequency, curveFrequency);
        gl.uniform1f(cardUniforms.focus, item.focus);
        gl.uniform1f(cardUniforms.fullWidth, item.fullWidth);
        gl.uniform1f(cardUniforms.fullHeight, item.fullHeight);
        gl.uniform1f(cardUniforms.reflection, reflection ? 1 : 0);
        gl.uniform1f(cardUniforms.opacity, item.opacity);
        gl.uniform1f(cardUniforms.aspect, projects[item.index].aspect);
        gl.uniform1i(cardUniforms.texture, 0);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textures[item.index]);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, (meshSegments + 1) * 2);
    }

    function render() {
        animationFrame = 0;
        if (!isVisible || root.classList.contains("is-gallery-fallback")) return;
        if (layoutDirty) updateLayout();

        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) {
            scheduleRender();
            return;
        }

        const aspect = rect.width / rect.height;
        const projection = perspective(verticalFieldOfView, aspect, 0.1, 100);
        const focusTarget = focusedIndex === null ? 0 : 1;
        const smoothing = reducedMotion ? 1 : 0.09;
        currentIndex += (targetIndex - currentIndex) * (reducedMotion ? 1 : 0.085);
        if (Math.abs(targetIndex - currentIndex) < 0.0001) currentIndex = targetIndex;
        focusBlend += (focusTarget - focusBlend) * smoothing;
        if (Math.abs(focusTarget - focusBlend) < 0.0001) focusBlend = focusTarget;
        focusValues.forEach((value, index) => {
            const nextValue = focusedIndex === index ? 1 : 0;
            focusValues[index] = value + (nextValue - value) * smoothing;
        });

        const cameraDistance = aspect < 0.75 ? 9 : aspect < 1.2 ? 7.8 : 6.9;
        const cameraX = reducedMotion ? 0 : pointerX * 0.34;
        const cameraY = 2.05 - (reducedMotion ? 0 : pointerY * 0.13);
        const cameraZ = cameraDistance + (4.6 - cameraDistance) * focusBlend;
        const view = lookAt(
            [cameraX, cameraY, cameraZ],
            [0, 0.9 + 0.25 * focusBlend, 0],
            [0, 1, 0]
        );

        const planeDistance = cameraZ - 0.12;
        visibleHeight = 2 * planeDistance * Math.tan(verticalFieldOfView / 2);
        visibleWidth = visibleHeight * aspect;

        const wrapped = positiveModulo(currentIndex, projects.length);
        const baseIndex = Math.floor(wrapped);
        const fraction = wrapped - baseIndex;
        const nextIndex = (baseIndex + 1) % projects.length;
        const start = centers[baseIndex];
        const end = baseIndex === projects.length - 1
            ? totalLength + centers[0]
            : centers[nextIndex];
        const cameraCenter = start + (end - start) * fraction;
        const items = layoutCards(cameraCenter, view, projection, rect.width, rect.height);

        gl.clearColor(0.12, 0.073, 0.05, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.disable(gl.DEPTH_TEST);
        gl.depthMask(false);

        drawFloor(projection, view);
        items.forEach(item => drawCard(item, true, projection, view));
        items.forEach(item => drawCard(item, false, projection, view));

        const nextSelected = positiveModulo(Math.round(targetIndex), projects.length);
        if (nextSelected !== selectedIndex) updateSelectedProject(nextSelected);

        const stillMoving = Math.abs(targetIndex - currentIndex) > 0.0001
            || Math.abs(focusBlend - focusTarget) > 0.0001;
        if (!reducedMotion || stillMoving) {
            scheduleRender();
        }
    }

    function scheduleRender() {
        if (!animationFrame && isVisible && !root.classList.contains("is-gallery-fallback")) {
            animationFrame = window.requestAnimationFrame(render);
        }
    }

    function cardAt(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        const nearest = bounds
            .filter(box => x >= box.left && x <= box.right && y >= box.top && y <= box.bottom)
            .sort((first, second) => {
                const firstCenter = Math.abs((first.left + first.right) / 2 - x);
                const secondCenter = Math.abs((second.left + second.right) / 2 - x);
                return firstCenter - secondCenter;
            });
        return nearest.length ? nearest[0].index : null;
    }

    canvas.addEventListener("pointerdown", event => {
        if (event.button !== undefined && event.button !== 0) return;
        dragging = true;
        previousPointerX = event.clientX;
        dragDistance = 0;
        syncAutoplayTimer();
        if (canvas.setPointerCapture) canvas.setPointerCapture(event.pointerId);
    });

    canvas.addEventListener("pointermove", event => {
        const rect = canvas.getBoundingClientRect();
        pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

        if (dragging && focusedIndex === null) {
            const delta = event.clientX - previousPointerX;
            dragDistance += Math.abs(delta);
            previousPointerX = event.clientX;
            targetIndex -= delta * 0.005;
        }
        scheduleRender();
    });

    function finishPointer(event) {
        if (!dragging) return;
        dragging = false;
        if (canvas.hasPointerCapture && canvas.hasPointerCapture(event.pointerId)) {
            canvas.releasePointerCapture(event.pointerId);
        }

        if (dragDistance < 7) {
            if (focusedIndex !== null) {
                setFocus(null);
            } else {
                const index = cardAt(event.clientX, event.clientY);
                if (index !== null) setFocus(index);
            }
        } else if (focusedIndex === null) {
            targetIndex = Math.round(targetIndex);
        }
        syncAutoplayTimer();
        scheduleRender();
    }

    canvas.addEventListener("pointerup", finishPointer);
    canvas.addEventListener("pointercancel", event => {
        dragging = false;
        if (canvas.hasPointerCapture && canvas.hasPointerCapture(event.pointerId)) {
            canvas.releasePointerCapture(event.pointerId);
        }
        syncAutoplayTimer();
    });

    canvas.addEventListener("wheel", event => {
        if (focusedIndex !== null) return;
        const horizontalInput = Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.shiftKey;
        if (!horizontalInput) return;
        event.preventDefault();
        targetIndex += (event.deltaX || event.deltaY) * 0.002;
        scheduleRender();
    }, { passive: false });

    canvas.addEventListener("keydown", event => {
        if (event.key === "ArrowRight") {
            moveSelection(1);
            event.preventDefault();
        } else if (event.key === "ArrowLeft") {
            moveSelection(-1);
            event.preventDefault();
        } else if (event.key === "Enter" && focusedIndex === null) {
            setFocus(selectedIndex);
        } else if (event.key === "Escape" && focusedIndex !== null) {
            setFocus(null);
        }
    });

    closeButton.addEventListener("click", () => setFocus(null));
    previousButton.addEventListener("click", () => moveSelection(-1));
    nextButton.addEventListener("click", () => moveSelection(1));
    autoplayButton.addEventListener("click", () => {
        autoplayEnabled = !autoplayEnabled;
        updateSelectedProject(selectedIndex);
        syncAutoplayTimer();
    });

    fullscreenButton.addEventListener("click", () => {
        const request = document.fullscreenElement === root
            ? document.exitFullscreen()
            : root.requestFullscreen && root.requestFullscreen();

        if (!request) {
            showGalleryError("Fullscreen is not available in this browser.");
            return;
        }

        request.catch(error => {
            console.error("Selected Works gallery: Fullscreen request failed.", error);
            showGalleryError("Fullscreen could not be opened.");
        });
    });

    document.addEventListener("fullscreenchange", () => {
        const isFullscreen = document.fullscreenElement === root;
        fullscreenButton.classList.toggle("is-fullscreen", isFullscreen);
        fullscreenButton.setAttribute("aria-label", isFullscreen ? "Exit fullscreen" : "Fullscreen");
        fullscreenButton.title = isFullscreen ? "Exit fullscreen" : "Fullscreen";
        syncGalleryChrome();
        resizeCanvas();
    });
    document.addEventListener("visibilitychange", syncAutoplayTimer);

    canvas.addEventListener("webglcontextlost", event => {
        event.preventDefault();
        if (animationFrame) window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        renderFallback("The 3D preview stopped. Browse all projects below.");
    }, { once: true });

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(root);
    window.addEventListener("resize", resizeCanvas, { passive: true });

    if ("IntersectionObserver" in window) {
        const visibilityObserver = new IntersectionObserver(entries => {
            isVisible = entries.some(entry => entry.isIntersecting);
            if (isVisible) {
                scheduleRender();
            } else if (animationFrame) {
                window.cancelAnimationFrame(animationFrame);
                animationFrame = 0;
            }
            syncAutoplayTimer();
        }, { threshold: 0.01 });
        visibilityObserver.observe(root);
    }

    updateLayout();
    resizeCanvas();
    updateSelectedProject(0);
    scheduleRender();
    syncAutoplayTimer();
})();
