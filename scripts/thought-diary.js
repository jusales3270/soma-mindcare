/**
 * SOMA MINDCARE — Thought Diary (Canvas + SVG Bubbles)
 * Renders organic interconnected thought bubbles
 */

export class ThoughtDiary {
  constructor(container) {
    this.container = container;
    this.bubbles = [];
    this.connections = [];
    this.init();
  }

  init() {
    this.container.innerHTML = '';
    this.container.style.position = 'relative';

    // Create SVG for connections
    this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.svg.classList.add('thought-connections');
    this.svg.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;';
    this.container.appendChild(this.svg);

    // Define bubble data
    const bubbleData = [
      { label: 'Pensamento', type: 'pensamento', x: 18, y: 15, size: 110 },
      { label: 'Emoção', type: 'emocao', x: 62, y: 10, size: 100 },
      { label: 'Emoção', type: 'emocao', x: 15, y: 65, size: 95 },
      { label: 'Pensamento', type: 'pensamento', x: 55, y: 72, size: 105 },
      { label: 'Gatilho', type: 'gatilho', x: 72, y: 50, size: 90 },
    ];

    // Create bubbles
    bubbleData.forEach((data, i) => {
      const bubble = document.createElement('div');
      bubble.className = `thought-bubble thought-bubble-${data.type}`;
      bubble.style.cssText = `
        left: ${data.x}%;
        top: ${data.y}%;
        width: ${data.size}px;
        height: ${data.size}px;
        font-size: ${data.size > 100 ? '14px' : '13px'};
        transform: translate(-50%, -50%);
        z-index: 1;
        animation: breathe ${3 + i * 0.5}s ease-in-out infinite;
        animation-delay: ${i * 0.3}s;
      `;
      bubble.textContent = data.label;
      this.container.appendChild(bubble);
      this.bubbles.push({ el: bubble, ...data });
    });

    // Create center prompt
    const prompt = document.createElement('div');
    prompt.className = 'thought-center-prompt';
    prompt.innerHTML = `
      <p>Como você está se sentindo agora?<br/>
      Vamos dar clareza aos pensamentos.</p>
    `;
    this.container.appendChild(prompt);

    // Draw connections
    this.drawConnections([
      [0, 1], [0, 2], [1, 4], [2, 3], [3, 4]
    ]);
  }

  drawConnections(pairs) {
    // Wait for layout
    requestAnimationFrame(() => {
      const containerRect = this.container.getBoundingClientRect();
      this.svg.innerHTML = '';

      // Add a soft filter for glow
      const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      defs.innerHTML = `
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      `;
      this.svg.appendChild(defs);

      pairs.forEach(([i, j]) => {
        const a = this.bubbles[i];
        const b = this.bubbles[j];
        if (!a || !b) return;

        const aRect = a.el.getBoundingClientRect();
        const bRect = b.el.getBoundingClientRect();

        const x1 = aRect.left + aRect.width / 2 - containerRect.left;
        const y1 = aRect.top + aRect.height / 2 - containerRect.top;
        const x2 = bRect.left + bRect.width / 2 - containerRect.left;
        const y2 = bRect.top + bRect.height / 2 - containerRect.top;

        // Curved path
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2 - 20;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', 'rgba(163, 177, 138, 0.25)');
        path.setAttribute('stroke-width', '2');
        path.setAttribute('stroke-dasharray', '6,4');
        path.setAttribute('filter', 'url(#glow)');
        this.svg.appendChild(path);
      });
    });
  }
}
