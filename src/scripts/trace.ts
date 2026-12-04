/**
 * Plays the Retrieval Trace once when it scrolls into view.
 * Markup is complete without this script; the script only resets it and animates it back.
 */
const SVG = 'http://www.w3.org/2000/svg';
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type Pt = { x: number; y: number };

function anchors(from: DOMRect, to: DOMRect, origin: DOMRect): [Pt, Pt, boolean] {
  const fc = { x: from.left + from.width / 2 - origin.left, y: from.top + from.height / 2 - origin.top };
  const tc = { x: to.left + to.width / 2 - origin.left, y: to.top + to.height / 2 - origin.top };
  const vertical = to.top >= from.bottom - 4 && Math.abs(tc.x - fc.x) < Math.max(from.width, to.width) * 0.75;
  if (vertical) {
    return [{ x: fc.x, y: from.bottom - origin.top }, { x: tc.x, y: to.top - origin.top }, true];
  }
  const rightward = tc.x > fc.x;
  return [
    { x: (rightward ? from.right : from.left) - origin.left, y: fc.y },
    { x: (rightward ? to.left : to.right) - origin.left, y: tc.y },
    false,
  ];
}

function curve(a: Pt, b: Pt, vertical: boolean) {
  if (vertical) {
    const my = (a.y + b.y) / 2;
    return `M${a.x},${a.y} C${a.x},${my} ${b.x},${my} ${b.x},${b.y}`;
  }
  const mx = (a.x + b.x) / 2;
  return `M${a.x},${a.y} C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}`;
}

class Trace {
  root: HTMLElement;
  svg: SVGSVGElement;
  body: HTMLElement;
  q: HTMLElement;
  a: HTMLElement;
  docs: HTMLElement[];
  typeEl: HTMLElement;
  fullText: string;
  words: HTMLElement[];
  sources: HTMLElement[];
  replay: HTMLButtonElement | null;
  run = 0;
  done = true;

  constructor(root: HTMLElement) {
    this.root = root;
    this.svg = root.querySelector('[data-trace-lines]')!;
    this.body = root.querySelector('.trace-body')!;
    this.q = root.querySelector('[data-node="q"]')!;
    this.a = root.querySelector('[data-node="a"]')!;
    this.docs = [...root.querySelectorAll<HTMLElement>('[data-doc]')];
    this.typeEl = root.querySelector('[data-trace-type]')!;
    this.fullText = this.typeEl.textContent ?? '';
    this.words = [...root.querySelectorAll<HTMLElement>('.t-w')];
    this.sources = [...root.querySelectorAll<HTMLElement>('.t-source')];
    this.replay = root.querySelector('[data-trace-replay]');
    this.replay?.addEventListener('click', () => this.play());
    new ResizeObserver(() => this.drawLines(true)).observe(this.body);
  }

  isHit(d: HTMLElement) { return d.classList.contains('t-hit'); }

  /** Builds (or rebuilds) the connector paths. `finished` shows them fully drawn. */
  drawLines(finished = this.done) {
    const o = this.body.getBoundingClientRect();
    if (!o.width) return;
    this.svg.replaceChildren();
    const qr = this.q.getBoundingClientRect();
    const ar = this.a.getBoundingClientRect();
    const docsBelow = this.docs[0].getBoundingClientRect().top >= qr.bottom - 2;
    this.docs.forEach((d, i) => {
      const dr = d.getBoundingClientRect();
      const cy = dr.top + Math.min(dr.height / 2, 22) - o.top;
      let inPath: string;
      if (docsBelow) {
        // A shared spine down the left of the document list, branching into each document.
        const x = dr.left - o.left - 12;
        const y0 = qr.bottom - o.top;
        inPath = `M${x},${y0} V${cy - 8} Q${x},${cy} ${x + 8},${cy} H${dr.left - o.left}`;
      } else {
        const [p1, p2, v] = anchors(qr, dr, o);
        inPath = curve(p1, { x: p2.x, y: cy }, v);
      }
      this.addPath(inPath, `in-${i}`, this.isHit(d), finished);
      if (this.isHit(d) && ar.left >= dr.right - 4) {
        const a = { x: dr.right - o.left, y: cy };
        const b = { x: ar.left - o.left - 2, y: ar.top - o.top + 10 };
        this.addPath(curve(a, b, false), `out-${i}`, true, finished);
      }
    });
  }

  addPath(d: string, key: string, hit: boolean, finished: boolean) {
    const p = document.createElementNS(SVG, 'path');
    p.setAttribute('d', d);
    p.setAttribute('class', 't-line' + (hit && finished ? ' is-hit' : ''));
    p.dataset.key = key;
    p.dataset.hit = String(hit);
    this.svg.append(p);
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len}`;
    p.style.strokeDashoffset = finished ? '0' : `${len}`;
  }

  path(key: string) { return this.svg.querySelector<SVGPathElement>(`[data-key="${key}"]`); }

  reset() {
    this.done = false;
    this.root.dataset.state = 'ready';
    this.docs.forEach((d) => d.classList.remove('is-scanned', 'is-matched'));
    this.words.forEach((w) => w.classList.remove('is-on'));
    this.sources.forEach((s) => s.classList.remove('is-on'));
    this.typeEl.textContent = '';
    this.drawLines(false);
  }

  finish() {
    this.done = true;
    delete this.root.dataset.state;
    this.root.removeAttribute('data-typing');
    this.typeEl.textContent = this.fullText;
    this.docs.forEach((d) => d.classList.remove('is-scanned', 'is-matched'));
    this.words.forEach((w) => w.classList.remove('is-on'));
    this.sources.forEach((s) => s.classList.remove('is-on'));
    this.drawLines(true);
    if (this.replay) this.replay.disabled = false;
  }

  async play() {
    if (reduced()) { this.finish(); return; }
    const id = ++this.run;
    const alive = () => id === this.run;
    if (this.replay) this.replay.disabled = true;
    this.reset();
    await wait(350);

    this.root.setAttribute('data-typing', '');
    for (let i = 1; i <= this.fullText.length; i++) {
      if (!alive()) return;
      this.typeEl.textContent = this.fullText.slice(0, i);
      await wait(this.fullText[i - 1] === ' ' ? 55 : 28);
    }
    await wait(300);
    this.root.removeAttribute('data-typing');

    for (const [i, d] of this.docs.entries()) {
      if (!alive()) return;
      const p = this.path(`in-${i}`);
      if (p) p.style.strokeDashoffset = '0';
      d.classList.add('is-scanned');
      await wait(110);
    }
    await wait(650);

    for (const [i, d] of this.docs.entries()) {
      if (!alive()) return;
      if (!this.isHit(d)) { d.classList.remove('is-scanned'); continue; }
      d.classList.add('is-matched');
      this.path(`in-${i}`)?.classList.add('is-hit');
    }
    await wait(900);

    for (const [i, d] of this.docs.entries()) {
      if (this.isHit(d)) { const p = this.path(`out-${i}`); if (p) p.style.strokeDashoffset = '0'; }
    }
    await wait(550);

    for (const w of this.words) {
      if (!alive()) return;
      w.classList.add('is-on');
      await wait(32);
    }
    await wait(150);
    for (const s of this.sources) {
      if (!alive()) return;
      s.classList.add('is-on');
      await wait(140);
    }
    await wait(500);
    if (alive()) this.finish();
  }
}

export function initTraces() {
  const roots = document.querySelectorAll<HTMLElement>('[data-trace]:not([data-trace-ready])');
  if (!roots.length) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      (e.target as HTMLElement & { _trace?: Trace })._trace?.play();
    }
  }, { threshold: 0.35 });
  roots.forEach((root) => {
    root.setAttribute('data-trace-ready', '');
    const t = new Trace(root);
    (root as HTMLElement & { _trace?: Trace })._trace = t;
    t.drawLines(true);
    if (!reduced()) io.observe(root);
  });
}
