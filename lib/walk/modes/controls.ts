/** What the visitor is doing, however they do it: keys, a mouse, or a thumb dragged anywhere as a stick. */
export class Controls {
  /** Steering: right is +x, forwards is +y. Both -1 to 1. */
  x = 0;
  y = 0;
  /** The pointer, -1 to 1 across the picture (y down). */
  at = { x: 0, y: 0, inside: false };
  down = false;
  /** Px dragged since last read. */
  drag = { x: 0, y: 0 };
  touch = false;
  /** Px of wheel since last read. */
  wheel = 0;
  onTap: (x: number, y: number) => void = () => {};
  onPress: () => void = () => {};
  onUse: () => void = () => {};
  private keys = new Set<string>();
  private stick: { x: number; y: number } | null = null;
  private from: { id: number; x: number; y: number; lx: number; ly: number; at: number; far: boolean } | null = null;
  private removers: (() => void)[] = [];

  constructor(canvas: HTMLCanvasElement) {
    const on = <T extends Event>(at: EventTarget, name: string, run: (e: T) => void, options?: AddEventListenerOptions) => {
      at.addEventListener(name, run as EventListener, options);
      this.removers.push(() => at.removeEventListener(name, run as EventListener, options));
    };
    const aim = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      this.at.x = ((e.clientX - box.left) / box.width) * 2 - 1;
      this.at.y = ((e.clientY - box.top) / box.height) * 2 - 1;
    };
    on<PointerEvent>(canvas, 'pointerdown', (e) => {
      if (e.button !== 0 || this.from) return;
      aim(e);
      this.touch = e.pointerType !== 'mouse';
      this.at.inside = true;
      this.down = true;
      this.from = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, at: e.timeStamp, far: false };
      canvas.setPointerCapture(e.pointerId);
      this.onUse();
      this.onPress();
    });
    on<PointerEvent>(canvas, 'pointermove', (e) => {
      if (e.pointerType === 'mouse' || this.from?.id === e.pointerId) aim(e);
      if (e.pointerType === 'mouse') this.at.inside = true;
      const f = this.from;
      if (!f || f.id !== e.pointerId) return;
      this.drag.x += e.clientX - f.lx;
      this.drag.y += e.clientY - f.ly;
      f.lx = e.clientX;
      f.ly = e.clientY;
      const dx = e.clientX - f.x;
      const dy = e.clientY - f.y;
      if (Math.hypot(dx, dy) > 9) f.far = true;
      if (this.touch) {
        const long = Math.max(1, Math.hypot(dx, dy) / 56);
        this.stick = { x: dx / 56 / long, y: -dy / 56 / long };
      }
    });
    const up = (e: PointerEvent) => {
      const f = this.from;
      if (!f || f.id !== e.pointerId) return;
      this.from = null;
      this.stick = null;
      this.down = false;
      if (this.touch) this.at.inside = false;
      if (!f.far && e.type === 'pointerup' && e.timeStamp - f.at < 500) this.onTap(this.at.x, this.at.y);
    };
    on(canvas, 'pointerup', up);
    on(canvas, 'pointercancel', up);
    on(canvas, 'pointerleave', () => {
      this.at.inside = false;
    });
    on<WheelEvent>(
      canvas,
      'wheel',
      (e) => {
        e.preventDefault();
        this.wheel += e.deltaY * (e.deltaMode === 1 ? 32 : 1);
      },
      { passive: false }
    );
    on<KeyboardEvent>(window, 'keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector('[role=dialog]')) return;
      const target = e.target as HTMLElement;
      if (target.closest?.('input,textarea,select')) return;
      const key = e.code;
      // A focused button keeps its own Space.
      if (key === 'Space' && target.closest?.('button,a')) return;
      if (!KEYS.has(key)) return;
      e.preventDefault();
      this.onUse();
      if (!e.repeat && key === 'Space') this.onPress();
      this.keys.add(key);
    });
    on<KeyboardEvent>(window, 'keyup', (e) => this.keys.delete(e.code));
    on(window, 'blur', () => this.keys.clear());
  }

  has = (...codes: string[]) => codes.some((c) => this.keys.has(c));

  read() {
    const right = this.has('ArrowRight', 'KeyD') ? 1 : 0;
    const left = this.has('ArrowLeft', 'KeyA') ? 1 : 0;
    const up = this.has('ArrowUp', 'KeyW') ? 1 : 0;
    const back = this.has('ArrowDown', 'KeyS') ? 1 : 0;
    this.x = this.stick?.x ?? right - left;
    this.y = this.stick?.y ?? up - back;
  }
  takeDrag() {
    const { x, y } = this.drag;
    this.drag.x = this.drag.y = 0;
    return { x, y };
  }
  takeWheel() {
    const w = this.wheel;
    this.wheel = 0;
    return w;
  }
  dispose() {
    for (const remove of this.removers) remove();
  }
}

const KEYS = new Set(['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ShiftLeft', 'ShiftRight']);
