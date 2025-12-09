import React, { useEffect, useRef, useState } from "react";
import "./StatsSection.css";

const StatsSection = () => {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);
  const stats = [
    { target: 657, label: "Happy Couples", text: "We've captured countless beautiful moments and created lasting memories for couples." },
    { target: 8, label: "Years Experience", text: "Over a decade of professional photography experience and artistic development." },
    { target: 100, label: "Satisfaction Rate", text: "Every client leaves happy with their photography experience and final results." }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
  }, [started]);

  return (
    <section className="stats-section" ref={sectionRef}>
      <h2 className="stats-title">Our experience, your moments</h2>

      <div className="stats-container">
        {stats.map((item, i) => (
          <CounterBox key={i} target={item.target} label={item.label} text={item.text} started={started} />
        ))}
      </div>
    </section>
  );
};

const CounterBox = ({ target, label, text, started }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;

    let current = 0;
    const speed = target / 60; // FAST COUNTING

    const updateCounter = () => {
      if (current < target) {
        current += speed;
        setCount(Math.floor(current));
        requestAnimationFrame(updateCounter);
      } else {
        setCount(target);
      }
    };

    updateCounter();
  }, [started, target]);

  return (
    <div className="stat-box">
      <span className="stat-number">{count}</span>
      <span className="plus">+</span>
      <h3>{label}</h3>
      <p>{text}</p>
    </div>
  );
};

export default StatsSection;