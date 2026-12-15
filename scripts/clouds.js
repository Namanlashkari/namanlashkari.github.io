(function createCloudScene(window) {
  const scene = document.querySelector("[data-cloud-scene]");
  const canvas = document.querySelector("[data-cloud-canvas]");
  if (!scene || !canvas) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  const TAU = Math.PI * 2;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const smallScreen = window.matchMedia("(max-width: 700px)");
  const pointer = { x: 0, y: 0, offsetX: 0, offsetY: 0, active: false };
  const gust = { x: 0, y: 0, life: 0 };
  let width = 0;
  let height = 0;
  let frame = 0;
  let lastTime = 0;
  let clouds = [];
  let visible = true;
  let resizeFrame = 0;
  let pixelRatio = 1;

  function seededRandom(seed) {
    const value = Math.sin(seed * 999.91) * 43758.5453;
    return value - Math.floor(value);
  }

  function makeCloud(index, count) {
    const depth = 0.34 + seededRandom(index + 2) * 0.66;
    const puffCount = 5 + Math.floor(seededRandom(index + 7) * 4);
    // Bottoms are aligned on y = 0 and radii peak in the middle, so the puffs
    // union into a cumulus silhouette instead of reading as separate circles.
    const puffs = Array.from({ length: puffCount }, (_, puffIndex) => {
      const position = puffCount === 1 ? 0.5 : puffIndex / (puffCount - 1);
      const centered = 1 - Math.abs(position - 0.5) * 2;
      const radius = 0.26 + centered * 0.36 + seededRandom(index * 31 + puffIndex + 8) * 0.1;
      return {
        x: (position - 0.5) * 2.15 + (seededRandom(index * 17 + puffIndex + 1) - 0.5) * 0.22,
        y: -radius + (seededRandom(index * 29 + puffIndex + 4) - 0.5) * 0.12,
        radius,
      };
    });

    const restY = height * (0.16 + seededRandom(index + 20) * 0.66);

    return {
      x: seededRandom(index + 10) * width,
      y: restY,
      restY,
      vx: 0,
      vy: 0,
      driftX: 0,
      driftY: 0,
      depth,
      scale: (width / count) * (0.62 + seededRandom(index + 40) * 0.5),
      speed: 4 + depth * 9,
      puffs,
    };
  }

  function cloudCount() {
    if (smallScreen.matches) return 6;
    return window.innerWidth > 1200 ? 9 : 7;
  }

  function palette() {
    const dark = document.documentElement.dataset.theme === "dark";
    return dark
      ? { body: "#e2e9f4", shade: "rgba(74, 96, 128, 0.55)", wind: "255, 255, 255" }
      : { body: "#ffffff", shade: "rgba(96, 122, 150, 0.42)", wind: "255, 255, 255" };
  }

  function buildCloudSprite(cloud, colors) {
    const scale = cloud.scale;
    const blur = 2 + cloud.depth * 3;
    let left = Infinity;
    let right = -Infinity;
    let top = Infinity;

    cloud.puffs.forEach((puff) => {
      left = Math.min(left, (puff.x - puff.radius) * scale);
      right = Math.max(right, (puff.x + puff.radius) * scale);
      top = Math.min(top, (puff.y - puff.radius) * scale);
    });

    const padding = blur * 2 + 2;
    const originX = -left + padding;
    const originY = -top + padding;
    const spriteWidth = Math.ceil(right - left + padding * 2);
    const spriteHeight = Math.ceil(-top + padding * 2);

    const sprite = document.createElement("canvas");
    sprite.width = Math.ceil(spriteWidth * pixelRatio);
    sprite.height = Math.ceil(spriteHeight * pixelRatio);
    const spriteContext = sprite.getContext("2d");
    if (!spriteContext) return;

    spriteContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    spriteContext.translate(originX, originY);

    if (typeof spriteContext.filter === "string") {
      spriteContext.filter = `blur(${blur}px)`;
    }

    // One path for every puff, filled once, so overlaps never double up.
    spriteContext.fillStyle = colors.body;
    spriteContext.beginPath();
    cloud.puffs.forEach((puff) => {
      spriteContext.moveTo((puff.x + puff.radius) * scale, puff.y * scale);
      spriteContext.arc(puff.x * scale, puff.y * scale, puff.radius * scale, 0, TAU);
    });
    spriteContext.fill();
    spriteContext.filter = "none";

    const shading = spriteContext.createLinearGradient(0, top, 0, 0);
    shading.addColorStop(0, "rgba(255, 255, 255, 0)");
    shading.addColorStop(1, colors.shade);
    spriteContext.globalCompositeOperation = "source-atop";
    spriteContext.fillStyle = shading;
    spriteContext.fillRect(left - padding, top - padding, spriteWidth, spriteHeight);
    spriteContext.globalCompositeOperation = "source-over";

    cloud.sprite = sprite;
    cloud.spriteWidth = spriteWidth;
    cloud.spriteHeight = spriteHeight;
    cloud.originX = originX;
    cloud.originY = originY;
  }

  function rebuildCloudSprites() {
    const colors = palette();
    clouds.forEach((cloud) => buildCloudSprite(cloud, colors));
  }

  function drawWind(colors) {
    if (pointer.active) {
      const radius = 120;
      const halo = context.createRadialGradient(
        pointer.x,
        pointer.y,
        0,
        pointer.x,
        pointer.y,
        radius,
      );
      halo.addColorStop(0, `rgba(${colors.wind}, 0.16)`);
      halo.addColorStop(1, `rgba(${colors.wind}, 0)`);
      context.fillStyle = halo;
      context.beginPath();
      context.arc(pointer.x, pointer.y, radius, 0, TAU);
      context.fill();
    }

    if (gust.life > 0) {
      context.save();
      context.globalAlpha = gust.life * 0.5;
      context.strokeStyle = `rgba(${colors.wind}, 0.7)`;
      context.lineWidth = 2;
      context.beginPath();
      context.arc(gust.x, gust.y, (1 - gust.life) * 190, 0, TAU);
      context.stroke();
      context.restore();
    }
  }

  function draw() {
    const colors = palette();
    context.clearRect(0, 0, width, height);
    drawWind(colors);

    clouds.forEach((cloud) => {
      if (!cloud.sprite) return;
      context.save();
      context.globalAlpha = 0.5 + cloud.depth * 0.45;
      context.drawImage(
        cloud.sprite,
        cloud.x + cloud.driftX - cloud.originX,
        cloud.y + cloud.driftY - cloud.originY,
        cloud.spriteWidth,
        cloud.spriteHeight,
      );
      context.restore();
    });
  }

  function update(delta) {
    const ease = 1 - Math.pow(0.001, delta);
    if (gust.life > 0) gust.life = Math.max(0, gust.life - delta * 1.6);

    clouds.forEach((cloud) => {
      // Parallax follows the pointer continuously, which is what makes the
      // scene read as interactive the moment the cursor moves.
      const targetX = pointer.active ? pointer.offsetX * 46 * cloud.depth : 0;
      const targetY = pointer.active ? pointer.offsetY * 30 * cloud.depth : 0;
      cloud.driftX += (targetX - cloud.driftX) * ease;
      cloud.driftY += (targetY - cloud.driftY) * ease;

      const dx = cloud.x + cloud.driftX - pointer.x;
      const dy = cloud.y + cloud.driftY - pointer.y;
      const distance = Math.max(30, Math.hypot(dx, dy));
      const influence = 210 + cloud.scale;

      if (pointer.active && distance < influence) {
        const push = (1 - distance / influence) * 460 * cloud.depth;
        cloud.vx += (dx / distance) * push * delta;
        cloud.vy += (dy / distance) * push * delta;
      }

      if (gust.life > 0) {
        const gx = cloud.x + cloud.driftX - gust.x;
        const gy = cloud.y + cloud.driftY - gust.y;
        const gustDistance = Math.max(30, Math.hypot(gx, gy));
        if (gustDistance < 420) {
          const blow = (1 - gustDistance / 420) * gust.life * 1400;
          cloud.vx += (gx / gustDistance) * blow * delta;
          cloud.vy += (gy / gustDistance) * blow * delta;
        }
      }

      cloud.vy += (cloud.restY - cloud.y) * 1.1 * delta;
      cloud.vx *= Math.pow(0.93, delta * 60);
      cloud.vy *= Math.pow(0.9, delta * 60);
      cloud.x += (cloud.speed + cloud.vx) * delta;
      cloud.y += cloud.vy * delta;

      const edge = cloud.spriteWidth || cloud.scale * 2;
      if (cloud.x - edge > width) cloud.x = -edge;
      if (cloud.x + edge < 0) cloud.x = width + edge;
    });
  }

  function animate(time) {
    const delta = Math.min((time - lastTime) / 1000 || 0, 0.034);
    lastTime = time;
    update(delta);
    draw();
    frame = window.requestAnimationFrame(animate);
  }

  function stopAnimation() {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
  }

  function startAnimation() {
    stopAnimation();
    if (reducedMotion.matches || !visible) {
      draw();
      return;
    }
    lastTime = performance.now();
    frame = window.requestAnimationFrame(animate);
  }

  function resize() {
    const bounds = scene.getBoundingClientRect();
    width = Math.max(1, bounds.width);
    height = Math.max(1, bounds.height);
    pixelRatio = Math.min(window.devicePixelRatio || 1, smallScreen.matches ? 1.5 : 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    const count = cloudCount();
    clouds = Array.from({ length: count }, (_, index) => makeCloud(index, count));
    clouds.sort((a, b) => a.depth - b.depth);
    rebuildCloudSprites();
    draw();
  }

  function scheduleResize() {
    window.cancelAnimationFrame(resizeFrame);
    resizeFrame = window.requestAnimationFrame(() => {
      resizeFrame = 0;
      resize();
    });
  }

  function updatePointer(event) {
    const bounds = scene.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
    pointer.offsetX = pointer.x / Math.max(1, bounds.width) - 0.5;
    pointer.offsetY = pointer.y / Math.max(1, bounds.height) - 0.5;
    pointer.active = true;
  }

  scene.addEventListener("pointermove", updatePointer, { passive: true });
  scene.addEventListener("pointerenter", updatePointer, { passive: true });
  scene.addEventListener("pointerleave", () => {
    pointer.active = false;
  });
  scene.addEventListener("pointerdown", (event) => {
    updatePointer(event);
    gust.x = pointer.x;
    gust.y = pointer.y;
    gust.life = 1;
  });

  const themeObserver = new MutationObserver(() => {
    rebuildCloudSprites();
    draw();
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  const resizeObserver = new ResizeObserver(scheduleResize);
  resizeObserver.observe(scene);
  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    startAnimation();
  });
  intersectionObserver.observe(scene);

  function bindMediaChange(mediaQuery, callback) {
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", callback);
    } else {
      mediaQuery.addListener(callback);
    }
  }

  bindMediaChange(reducedMotion, startAnimation);
  bindMediaChange(smallScreen, scheduleResize);

  resize();
  startAnimation();
})(window);
