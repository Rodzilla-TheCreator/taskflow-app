import {
  DROP_X,
  HANDLE_TIME,
  HEADING_LEFT,
  HEADING_RIGHT,
  PICK_X,
  RACK_SLOTS,
  REVERSE_SPEED,
  ROT_LEFT_X,
  ROT_RIGHT_X,
  SUPPLY_PER_AISLE,
  TRAVEL_SPEED,
  TURN_RATE,
} from "./layout";

// The full cycle, in order. Each phase ends where the next one begins, so the
// sequence is a closed loop: fetch -> load racks -> haul -> unload -> return.
export const PHASES = {
  toPick: { label: "Avanza al fondo (izquierda)", kind: "travel" },
  picking: { label: "Toma cubo y lo guarda en rack", kind: "handle" },
  backToRotLeft: { label: "Retrocede a la linea de giro izquierda", kind: "travel" },
  turnToRight: { label: "Giro 180 sobre linea izquierda", kind: "turn" },
  toDrop: { label: "Traslado cargado hacia la derecha", kind: "travel" },
  dropping: { label: "Saca cubo del rack y lo deja", kind: "handle" },
  backToRotRight: { label: "Retrocede a la linea de giro derecha", kind: "travel" },
  turnToLeft: { label: "Giro 180 sobre linea derecha", kind: "turn" },
  idle: { label: "Sin cubos disponibles", kind: "idle" },
};

export function createForklift(aisle) {
  return {
    aisleId: aisle.id,
    label: aisle.label,
    centerY: aisle.centerY,
    x: DROP_X,
    heading: HEADING_RIGHT,
    phase: "backToRotRight",
    timer: 0,
    racks: Array(RACK_SLOTS).fill(null), // null = slot libre, cube id = ocupado
    supply: SUPPLY_PER_AISLE,
    delivered: 0,
    trips: 0,
    nextCubeId: 1,
  };
}

export function createWorld(aisles) {
  return { t: 0, forklifts: aisles.map(createForklift) };
}

const freeSlot = (f) => f.racks.indexOf(null);
const loadedSlot = (f) => f.racks.findIndex((slot) => slot !== null);
const isFull = (f) => freeSlot(f) === -1;

// Moves x toward target at `speed`; returns true once the target is reached.
function driveTo(f, target, speed, dt) {
  const delta = target - f.x;
  const step = speed * dt;
  if (Math.abs(delta) <= step) {
    f.x = target;
    return true;
  }
  f.x += Math.sign(delta) * step;
  return false;
}

function rotateTo(f, target, dt) {
  const delta = target - f.heading;
  const step = TURN_RATE * dt;
  if (Math.abs(delta) <= step) {
    f.heading = target;
    return true;
  }
  f.heading += Math.sign(delta) * step;
  return false;
}

function stepForklift(f, dt) {
  switch (f.phase) {
    case "toPick":
      if (driveTo(f, PICK_X, TRAVEL_SPEED, dt)) {
        f.phase = f.supply > 0 ? "picking" : "backToRotLeft";
        f.timer = 0;
      }
      break;

    case "picking":
      f.timer += dt;
      if (f.timer >= HANDLE_TIME) {
        f.timer = 0;
        const slot = freeSlot(f);
        if (slot !== -1 && f.supply > 0) {
          f.racks[slot] = f.nextCubeId++;
          f.supply -= 1;
        }
        // Keep loading in place until both racks are full or the source is dry.
        if (isFull(f) || f.supply === 0) f.phase = "backToRotLeft";
      }
      break;

    case "backToRotLeft":
      if (driveTo(f, ROT_LEFT_X, REVERSE_SPEED, dt)) f.phase = "turnToRight";
      break;

    case "turnToRight":
      if (rotateTo(f, HEADING_RIGHT, dt)) {
        // Nothing on board and nothing left to fetch: park at the turn line.
        f.phase = loadedSlot(f) === -1 && f.supply === 0 ? "idle" : "toDrop";
      }
      break;

    case "toDrop":
      if (driveTo(f, DROP_X, TRAVEL_SPEED, dt)) {
        f.phase = "dropping";
        f.timer = 0;
      }
      break;

    case "dropping":
      f.timer += dt;
      if (f.timer >= HANDLE_TIME) {
        f.timer = 0;
        const slot = loadedSlot(f);
        if (slot !== -1) {
          f.racks[slot] = null;
          f.delivered += 1;
        }
        if (loadedSlot(f) === -1) {
          f.trips += 1;
          f.phase = "backToRotRight";
        }
      }
      break;

    case "backToRotRight":
      if (driveTo(f, ROT_RIGHT_X, REVERSE_SPEED, dt)) f.phase = "turnToLeft";
      break;

    case "turnToLeft":
      if (rotateTo(f, HEADING_LEFT, dt)) f.phase = f.supply > 0 ? "toPick" : "idle";
      break;

    case "idle":
    default:
      break;
  }
}

export function stepWorld(world, dt) {
  const next = {
    t: world.t + dt,
    forklifts: world.forklifts.map((f) => ({ ...f, racks: [...f.racks] })),
  };
  next.forklifts.forEach((f) => stepForklift(f, dt));
  return next;
}

export const isWorldDone = (world) =>
  world.forklifts.every((f) => f.phase === "idle");
