/** Reveals the messages of an illustrative thread one by one, once, when it scrolls into view. */
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setup(root: HTMLElement) {
  const items = [...root.querySelectorAll<HTMLElement>('[data-seq-item]')];
  const replay = root.querySelector<HTMLButtonElement>('[data-seq-replay]');
  let run = 0;
  const finish = () => {
    delete root.dataset.state;
    items.forEach((i) => i.classList.remove('is-on', 'is-typing'));
    if (replay) replay.disabled = false;
  };
  const play = async () => {
    if (reduced()) return finish();
    const id = ++run;
    if (replay) replay.disabled = true;
    root.dataset.state = 'ready';
    items.forEach((i) => i.classList.remove('is-on', 'is-typing'));
    await wait(300);
    for (const item of items) {
      if (id !== run) return;
      item.classList.add('is-on');
      if (item.hasAttribute('data-bot')) {
        item.classList.add('is-typing');
        await wait(1000);
        item.classList.remove('is-typing');
        await wait(900);
      } else {
        await wait(700);
      }
    }
    if (id === run) finish();
  };
  replay?.addEventListener('click', play);
  return play;
}

export function initSequences() {
  const roots = document.querySelectorAll<HTMLElement>('[data-seq]:not([data-seq-ready])');
  if (!roots.length || reduced()) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      (e.target as HTMLElement & { _play?: () => void })._play?.();
    }
  }, { threshold: 0.35 });
  roots.forEach((root) => {
    root.setAttribute('data-seq-ready', '');
    (root as HTMLElement & { _play?: () => void })._play = setup(root);
    io.observe(root);
  });
}
