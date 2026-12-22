interface SpringAxis {
  position: number;
  velocity: number;
  target: number;
}

const springDamping = 5;
const springFrequency = Math.sqrt(75);

// Match a spring with stiffness 100, damping 10 and mass 1 at any refresh rate.
export function advanceSpring(axis: SpringAxis, seconds: number) {
  const offset = axis.position - axis.target;
  const amplitude = (axis.velocity + springDamping * offset) / springFrequency;
  const sine = Math.sin(springFrequency * seconds);
  const cosine = Math.cos(springFrequency * seconds);
  const decay = Math.exp(-springDamping * seconds);
  const displacement = offset * cosine + amplitude * sine;

  axis.position = axis.target + decay * displacement;
  axis.velocity = decay * (springFrequency * (amplitude * cosine - offset * sine) - springDamping * displacement);
}

export function springSettled(axis: SpringAxis) {
  return Math.abs(axis.position - axis.target) < 0.0005 && Math.abs(axis.velocity) < 0.005;
}
