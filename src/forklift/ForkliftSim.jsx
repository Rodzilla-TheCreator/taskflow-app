import React, { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AISLES,
  AISLE_WIDTH,
  DROP_X,
  PICK_X,
  RACK_SLOTS,
  ROT_LEFT_X,
  ROT_RIGHT_X,
  SCENE_HEIGHT,
  SCENE_WIDTH,
} from "./layout";
import { PHASES, createWorld, isWorldDone, stepWorld } from "./engine";

const PX = 46; // pixels per meter
const m = (v) => v * PX;
const MAX_DT = 0.05; // clamp so a backgrounded tab cannot teleport a forklift

function Forklift({ f }) {
  const bodyLength = 2.4;
  const bodyWidth = 1.3;
  return (
    <g transform={`translate(${m(f.x)} ${m(f.centerY)}) rotate(${f.heading})`}>
      {/* chassis */}
      <rect
        x={m(-bodyLength / 2)}
        y={m(-bodyWidth / 2)}
        width={m(bodyLength)}
        height={m(bodyWidth)}
        rx={m(0.15)}
        className="fill-amber-400 stroke-amber-700"
        strokeWidth={2}
      />
      {/* mast + forks at the front */}
      <rect
        x={m(bodyLength / 2)}
        y={m(-bodyWidth / 2)}
        width={m(0.18)}
        height={m(bodyWidth)}
        className="fill-zinc-700"
      />
      <rect x={m(bodyLength / 2 + 0.18)} y={m(-0.42)} width={m(0.7)} height={m(0.12)} className="fill-zinc-600" />
      <rect x={m(bodyLength / 2 + 0.18)} y={m(0.3)} width={m(0.7)} height={m(0.12)} className="fill-zinc-600" />
      {/* the two racks */}
      {f.racks.map((cube, i) => {
        const slotX = -bodyLength / 2 + 0.25 + i * 0.95;
        return (
          <rect
            key={i}
            x={m(slotX)}
            y={m(-0.35)}
            width={m(0.7)}
            height={m(0.7)}
            rx={m(0.08)}
            className={cube ? "fill-sky-500 stroke-sky-800" : "fill-amber-200 stroke-amber-700"}
            strokeWidth={1.5}
            strokeDasharray={cube ? undefined : "4 3"}
          />
        );
      })}
    </g>
  );
}

function CubeStack({ x, centerY, count, tone }) {
  const perRow = 4;
  return (
    <g>
      {Array.from({ length: Math.min(count, 12) }).map((_, i) => {
        const col = i % perRow;
        const row = Math.floor(i / perRow);
        return (
          <rect
            key={i}
            x={m(x - 0.9 + col * 0.45)}
            y={m(centerY - 0.9 + row * 0.45)}
            width={m(0.38)}
            height={m(0.38)}
            rx={m(0.05)}
            className={tone}
          />
        );
      })}
    </g>
  );
}

function Aisle({ aisle }) {
  const top = aisle.centerY - AISLE_WIDTH / 2;
  return (
    <g>
      <rect
        x={0}
        y={m(top)}
        width={m(SCENE_WIDTH)}
        height={m(AISLE_WIDTH)}
        className="fill-zinc-100 stroke-zinc-300"
        strokeWidth={2}
      />
      {/* centerline: the only path the forklift travels */}
      <line
        x1={m(PICK_X)}
        y1={m(aisle.centerY)}
        x2={m(DROP_X)}
        y2={m(aisle.centerY)}
        className="stroke-zinc-400"
        strokeWidth={2}
        strokeDasharray="10 8"
      />
      {/* rotation lines: the only places a 180 is allowed */}
      {[ROT_LEFT_X, ROT_RIGHT_X].map((x) => (
        <g key={x}>
          <line
            x1={m(x)}
            y1={m(top + 0.15)}
            x2={m(x)}
            y2={m(top + AISLE_WIDTH - 0.15)}
            className="stroke-rose-500"
            strokeWidth={3}
          />
          <circle cx={m(x)} cy={m(aisle.centerY)} r={m(AISLE_WIDTH / 2 - 0.2)} className="fill-none stroke-rose-300" strokeWidth={1.5} strokeDasharray="5 5" />
        </g>
      ))}
      <text x={m(0.3)} y={m(top + 0.55)} className="fill-zinc-500" fontSize={13}>
        {aisle.label} · {AISLE_WIDTH} m
      </text>
    </g>
  );
}

export default function ForkliftSim() {
  const [world, setWorld] = useState(() => createWorld(AISLES));
  const [running, setRunning] = useState(true);
  const [rate, setRate] = useState(1);
  const frame = useRef(0);
  const last = useRef(0);

  const reset = useCallback(() => {
    setWorld(createWorld(AISLES));
    setRunning(true);
  }, []);

  useEffect(() => {
    if (!running) return undefined;
    last.current = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - last.current) / 1000, MAX_DT) * rate;
      last.current = now;
      setWorld((w) => (isWorldDone(w) ? w : stepWorld(w, dt)));
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [running, rate]);

  const done = isWorldDone(world);

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold">Secuencia de montacargas</h1>
        <p className="text-sm text-zinc-500">
          Dos montacargas identicos, uno por pasillo de {AISLE_WIDTH} m. Recorrido lineal:
          toman cubo al fondo izquierdo, lo guardan en uno de sus {RACK_SLOTS} racks y lo
          descargan al inicio derecho del pasillo. El giro de 180 solo ocurre sobre las
          lineas rojas.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => setRunning((r) => !r)} disabled={done}>
          {running ? <Pause className="size-4" /> : <Play className="size-4" />}
          {running ? "Pausar" : "Reanudar"}
        </Button>
        <Button variant="outline" onClick={reset}>
          <RotateCcw className="size-4" /> Reiniciar
        </Button>
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          Velocidad
          {[0.5, 1, 2, 4].map((r) => (
            <Button key={r} size="sm" variant={rate === r ? "default" : "outline"} onClick={() => setRate(r)}>
              {r}x
            </Button>
          ))}
        </div>
        <Badge variant="secondary">t = {world.t.toFixed(1)} s</Badge>
        {done && <Badge>Secuencia completa</Badge>}
      </div>

      <div className="overflow-x-auto rounded-xl border bg-white p-4">
        <svg width={m(SCENE_WIDTH)} height={m(SCENE_HEIGHT)} role="img" aria-label="Simulacion de montacargas">
          {AISLES.map((aisle) => (
            <g key={aisle.id}>
              <Aisle aisle={aisle} />
              <CubeStack
                x={PICK_X}
                centerY={aisle.centerY}
                count={world.forklifts.find((f) => f.aisleId === aisle.id).supply}
                tone="fill-sky-400"
              />
              <CubeStack
                x={DROP_X}
                centerY={aisle.centerY}
                count={world.forklifts.find((f) => f.aisleId === aisle.id).delivered}
                tone="fill-emerald-500"
              />
            </g>
          ))}
          {world.forklifts.map((f) => (
            <Forklift key={f.aisleId} f={f} />
          ))}
        </svg>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {world.forklifts.map((f) => (
          <Card key={f.aisleId}>
            <CardHeader>
              <CardTitle className="text-base">{f.label}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Fase</span>
                <span className="font-medium">{PHASES[f.phase].label}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Racks</span>
                <span className="font-medium">
                  {f.racks.map((c) => (c ? `#${c}` : "libre")).join(" · ")}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Cubos en origen</span>
                <span className="font-medium">{f.supply}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Cubos entregados</span>
                <span className="font-medium">{f.delivered}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Viajes completos</span>
                <span className="font-medium">{f.trips}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
