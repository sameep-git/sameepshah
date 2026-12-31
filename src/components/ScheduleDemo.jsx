"use client";

import { useState } from "react";
import schedules from "@/content/tes-schedules.json";
import styles from "./ScheduleDemo.module.css";

export default function ScheduleDemo({ source }) {
  const [open, setOpen] = useState(false);
  const [scenario, setScenario] = useState(0);
  const { email, classes, explanation } = schedules[scenario];
  const matched = classes.filter((course) => course.matched).length;

  return (
    <>
      <div className={styles.actions}>
        <a href={source}>Source code</a>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="tes-demo"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close example" : "See how TES works"}
        </button>
      </div>
      <section id="tes-demo" className={styles.demo} hidden={!open} aria-label="Sample professor requests">
        <div className={styles.options} role="group" aria-label="Professor Lee’s preferences">
          {schedules.map(({ label }, index) => (
            <button
              type="button"
              key={label}
              aria-pressed={scenario === index}
              onClick={() => setScenario(index)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className={styles.example} aria-live="polite">
          <div className={styles.email}>
            <h4>Prof. Lee’s email</h4>
            <blockquote>{email}</blockquote>
            <p>
              TES checks each request against room capacity and other faculty schedules.
              Across the department, it uses preferences from <strong>more than 15 professors</strong> to
              build an optimized schedule for <strong>75+ classes</strong> in minutes, saving hours of manual work.
            </p>
          </div>
          <div className={styles.board}>
            <h4>{matched} of {classes.length} preferred times matched</h4>
            <ul className={styles.schedule}>
              {classes.map(({ name, days, time, room, matched: onTime }) => (
                <li key={name} className={styles.course} data-match={onTime}>
                  <div>
                    <strong>{name}</strong>
                    <span>Room {room}</span>
                  </div>
                  <div>
                    <strong>{time}</strong>
                    <span>{days}</span>
                  </div>
                </li>
              ))}
            </ul>
            {explanation ? <p className={styles.explanation}>{explanation}</p> : null}
          </div>
        </div>
      </section>
    </>
  );
}
