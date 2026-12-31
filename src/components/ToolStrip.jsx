"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import SiGo from "@icons-pack/react-simple-icons/icons/SiGo";
import SiPython from "@icons-pack/react-simple-icons/icons/SiPython";
import SiTypescript from "@icons-pack/react-simple-icons/icons/SiTypescript";
import SiDocker from "@icons-pack/react-simple-icons/icons/SiDocker";
import SiKubernetes from "@icons-pack/react-simple-icons/icons/SiKubernetes";
import SiReact from "@icons-pack/react-simple-icons/icons/SiReact";
import SiPostgresql from "@icons-pack/react-simple-icons/icons/SiPostgresql";
import SiJenkins from "@icons-pack/react-simple-icons/icons/SiJenkins";
import SiLangchain from "@icons-pack/react-simple-icons/icons/SiLangchain";
import SiModelcontextprotocol from "@icons-pack/react-simple-icons/icons/SiModelcontextprotocol";
import SiFastapi from "@icons-pack/react-simple-icons/icons/SiFastapi";
import SiNextdotjs from "@icons-pack/react-simple-icons/icons/SiNextdotjs";
import SiDotnet from "@icons-pack/react-simple-icons/icons/SiDotnet";
import SiAngular from "@icons-pack/react-simple-icons/icons/SiAngular";
import SiQdrant from "@icons-pack/react-simple-icons/icons/SiQdrant";
import { createTileField } from "./skillPhysics";
import styles from "./ToolStrip.module.css";

const tools = [
  { name: "Go", Icon: SiGo, roleId: "cbre-engineer" },
  { name: "Python", Icon: SiPython, roleId: "cbre-engineer" },
  { name: "TypeScript", Icon: SiTypescript, roleId: "cbre-engineer" },
  { name: "Docker", Icon: SiDocker, roleId: "cbre-engineer" },
  { name: "Kubernetes", Icon: SiKubernetes, roleId: "cbre-engineer" },
  { name: "MCP", Icon: SiModelcontextprotocol, roleId: "cbre-engineer" },
  { name: "FastAPI", Icon: SiFastapi, roleId: "cbre-engineer" },
  { name: "React", Icon: SiReact, roleId: "clinical-qa" },
  { name: "Next.js", Icon: SiNextdotjs, roleId: "clinical-qa" },
  { name: "PostgreSQL", Icon: SiPostgresql, roleId: "clinical-qa" },
  { name: ".NET", Icon: SiDotnet, roleId: "clinical-qa" },
  { name: "Angular", Icon: SiAngular, roleId: "cbre-internship" },
  { name: "Jenkins", Icon: SiJenkins, roleId: "cbre-internship" },
  { name: "LangChain", Icon: SiLangchain, roleId: "healthlit-research" },
  { name: "Qdrant", Icon: SiQdrant, roleId: "healthlit-research" },
];

function openRole(id) {
  const entry = document.getElementById(id);
  if (!entry) return;
  entry.open = true;
  entry.querySelector("summary").focus({ preventScroll: true });
  entry.scrollIntoView({ block: "start" });
}

export default function ToolStrip({ roles }) {
  const field = useRef(null);
  const physics = useRef(null);
  const pointer = useRef(null);
  const dragged = useRef(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      physics.current?.dispose();
      physics.current = null;
      pointer.current = null;
    });
    observer.observe(field.current);
    return () => {
      observer.disconnect();
      physics.current?.dispose();
    };
  }, []);

  function start(event) {
    if (event.button !== 0 || pointer.current) return;
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    element.setPointerCapture(event.pointerId);
    dragged.current = false;
    pointer.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: event.timeStamp,
      offsetX: event.clientX - rect.left - rect.width / 2,
      offsetY: event.clientY - rect.top - rect.height / 2,
    };
  }

  function drag(event) {
    const last = pointer.current;
    if (last?.id !== event.pointerId) return;
    const dx = event.clientX - last.x;
    const dy = event.clientY - last.y;
    if (!dragged.current && Math.hypot(dx, dy) < 5) return;

    if (!dragged.current) {
      physics.current ??= createTileField(field.current, reducedMotion);
      dragged.current = true;
    }
    const bounds = field.current.getBoundingClientRect();
    const speed = Math.min(1, 16 / Math.max(1, event.timeStamp - last.time));
    const velocity = { x: Math.max(-14, Math.min(14, dx * speed)), y: Math.max(-14, Math.min(14, dy * speed)) };
    physics.current.move(
      event.currentTarget,
      event.clientX - bounds.left - last.offsetX,
      event.clientY - bounds.top - last.offsetY,
      velocity,
    );
    Object.assign(last, { x: event.clientX, y: event.clientY, time: event.timeStamp });
  }

  function finish(event) {
    if (pointer.current?.id !== event.pointerId) return;
    const stopped = event.timeStamp - pointer.current.time > 80;
    physics.current?.release(event.type !== "pointerup" || stopped);
    pointer.current = null;
  }

  return (
    <div className={styles.field} ref={field} role="group" aria-label="Technologies by experience">
      {tools.map(({ name, Icon, roleId }) => {
        const role = roles.find(({ id }) => id === roleId);
        if (!role) return null;
        return (
          <button
            key={name}
            type="button"
            className={styles.tool}
            aria-label={`${name} · ${role.role} at ${role.company}`}
            aria-controls={roleId}
            title={name}
            onPointerDown={start}
            onPointerMove={drag}
            onPointerUp={finish}
            onPointerCancel={finish}
            onLostPointerCapture={finish}
            onClick={(event) => {
              if (event.detail === 0 || !dragged.current) openRole(roleId);
            }}
          >
            <Icon aria-hidden="true" title="" />
          </button>
        );
      })}
    </div>
  );
}
