/**
 * SOMA MINDCARE — Mood Map Aurora Renderer
 * Renders fluid gradient "aurora borealis" visualization on canvas
 */

export class MoodMapAurora {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.blobs = [];
    this.animationId = null;
    this.time = 0;

    // Mood colors
    this.colors = options.colors || [
      { r: 232, g: 213, b: 196, a: 0.7 },   // warm/neutral
      { r: 181, g: 201, b: 168, a: 0.65 },   // calm/sage
      { r: 212, g: 135, b: 143, a: 0.5 },    // stress/rose
      { r: 123, g: 167, b: 194, a: 0.45 },   // sadness/blue
      { r: 240, g: 217, b: 140, a: 0.4 },    // joy/gold
    ];

    this.init();
  }

  init() {
    this.resize();
    this.createBlobs();
    this.animate();

    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;
    this.canvas.style.width = rect.width + 'px';
    this.canvas.style.height = rect.height + 'px';
    this.ctx.scale(dpr, dpr);
    this.width = rect.width;
    this.height = rect.height;
  }

  createBlobs() {
    this.blobs = this.colors.map((color, i) => ({
      x: this.width * (0.2 + Math.random() * 0.6),
      y: this.height * (0.2 + Math.random() * 0.6),
      radius: Math.max(this.width, this.height) * (0.25 + Math.random() * 0.2),
      color,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.3,
      phase: Math.random() * Math.PI * 2,
      pulseSpeed: 0.005 + Math.random() * 0.008,
    }));
  }

  animate() {
    this.time += 0.016;
    this.draw();
    this.animationId = requestAnimationFrame(() => this.animate());
  }

  draw() {
    const { ctx, width, height } = this;

    // Clear with background
    ctx.fillStyle = '#F9F6F1';
    ctx.fillRect(0, 0, width, height);

    // Draw each blob
    this.blobs.forEach(blob => {
      // Organic movement
      blob.x += Math.sin(this.time * blob.speedX + blob.phase) * 0.3;
      blob.y += Math.cos(this.time * blob.speedY + blob.phase * 0.7) * 0.25;

      // Pulse radius
      const pulsedRadius = blob.radius + Math.sin(this.time * blob.pulseSpeed * 60 + blob.phase) * blob.radius * 0.08;

      // Radial gradient
      const gradient = ctx.createRadialGradient(
        blob.x, blob.y, 0,
        blob.x, blob.y, pulsedRadius
      );

      const { r, g, b, a } = blob.color;
      gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${a})`);
      gradient.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${a * 0.5})`);
      gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    });

    // Soft vignette overlay
    const vignette = ctx.createRadialGradient(
      width / 2, height / 2, height * 0.2,
      width / 2, height / 2, Math.max(width, height) * 0.7
    );
    vignette.addColorStop(0, 'rgba(249, 246, 241, 0)');
    vignette.addColorStop(1, 'rgba(249, 246, 241, 0.3)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }

  /** Update mood emphasis — shifts blob sizes based on current emotional state */
  setMoodWeights(weights = {}) {
    const keys = ['warm', 'calm', 'stress', 'sadness', 'joy'];
    keys.forEach((key, i) => {
      if (this.blobs[i] && weights[key] !== undefined) {
        const baseRadius = Math.max(this.width, this.height) * 0.25;
        this.blobs[i].radius = baseRadius * (0.5 + weights[key] * 1.2);
      }
    });
  }
}
