/**
 * Shared frame scheduler.
 *
 * One requestAnimationFrame loop drives every continuous animation. Tasks
 * register a callback and an optional `active()` predicate; inactive tasks cost
 * nothing, and the loop stops completely when no task is active or the tab is
 * hidden. Environment hooks are injectable so the scheduler can be unit tested.
 */
export function createScheduler(env = {}) {
  const raf = env.raf || ((cb) => requestAnimationFrame(cb));
  const caf = env.caf || ((id) => cancelAnimationFrame(id));
  const hidden = env.hidden || (() => typeof document !== 'undefined' && document.hidden);
  const tasks = new Map();
  let handle = null;
  let last = 0;
  let destroyed = false;

  function anyActive() {
    for (const t of tasks.values()) if (t.active()) return true;
    return false;
  }

  function frame(time) {
    handle = null;
    if (destroyed) return;
    const dt = last ? Math.min((time - last) / 1000, 0.05) : 0;
    last = time;
    for (const t of [...tasks.values()]) {
      if (!t.active()) continue;
      try {
        t.fn(dt, time);
      } catch (error) {
        console.error(`ORBIT scheduler task "${t.name}" failed and was removed.`, error);
        tasks.delete(t.name);
      }
    }
    schedule();
  }

  function schedule() {
    if (handle !== null || destroyed || hidden() || !anyActive()) {
      if (handle === null) last = 0;
      return;
    }
    handle = raf(frame);
  }

  return {
    /** Register or replace a task. Returns a function that removes it. */
    add(name, fn, options = {}) {
      tasks.set(name, { name, fn, active: options.active || (() => true) });
      schedule();
      return () => tasks.delete(name);
    },
    remove(name) { tasks.delete(name); },
    /** Call after external state changes (overlay opened, tab shown) to restart an idle loop. */
    wake() { schedule(); },
    has(name) { return tasks.has(name); },
    get size() { return tasks.size; },
    get running() { return handle !== null; },
    destroy() {
      destroyed = true;
      if (handle !== null) caf(handle);
      handle = null;
      tasks.clear();
    }
  };
}
