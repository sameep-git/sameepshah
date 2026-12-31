import { Bodies, Body, Composite, Engine } from "matter-js";

// Keep the engine independent of React's render cycle while a tile is moving.
export function createTileField(field, reducedMotion) {
  const engine = Engine.create({ gravity: { x: 0, y: 0 } });
  const width = field.clientWidth;
  const height = field.clientHeight;
  const wall = { isStatic: true, restitution: 0.6 };
  const walls = [
    Bodies.rectangle(-30, height / 2, 60, height, wall),
    Bodies.rectangle(width + 30, height / 2, 60, height, wall),
    Bodies.rectangle(width / 2, -30, width, 60, wall),
    Bodies.rectangle(width / 2, height + 30, width, 60, wall),
  ];
  const tiles = Array.from(field.children, (element) => {
    const size = element.offsetWidth;
    const origin = { x: element.offsetLeft + size / 2, y: element.offsetTop + size / 2 };
    const body = Bodies.rectangle(origin.x, origin.y, size, size, {
      frictionAir: 0.075,
      restitution: 0.55,
      inertia: Infinity,
    });
    return { element, body, origin, half: size / 2 };
  });
  Composite.add(engine.world, [...walls, ...tiles.map(({ body }) => body)]);

  let frame;
  let active;
  let previousTime;
  let remaining = 0;

  function draw() {
    for (const { element, body, origin } of tiles) {
      element.style.translate = `${body.position.x - origin.x}px ${body.position.y - origin.y}px`;
    }
  }

  function tick(time) {
    const delta = Math.min(time - previousTime || 16, 16.67);
    previousTime = time;
    Engine.update(engine, delta);
    draw();
    remaining -= delta;
    frame = active || remaining > 0 ? requestAnimationFrame(tick) : undefined;
  }

  function move(element, x, y, velocity) {
    const tile = tiles.find((item) => item.element === element);
    const { body, half } = tile;
    if (!active) {
      active = tile;
      Body.setStatic(body, true);
    }
    Body.setPosition(body, {
      x: Math.max(half, Math.min(width - half, x)),
      y: Math.max(half, Math.min(height - half, y)),
    });
    tile.velocity = velocity;
    draw();
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function release(stopMomentum) {
    if (!active) return;
    Body.setStatic(active.body, false);
    if (!reducedMotion && !stopMomentum) Body.setVelocity(active.body, active.velocity);
    active = null;
    remaining = reducedMotion ? 0 : 1200;
  }

  function dispose() {
    cancelAnimationFrame(frame);
    for (const { element } of tiles) element.style.translate = "";
    Composite.clear(engine.world, false);
    Engine.clear(engine);
  }

  return { move, release, dispose };
}
