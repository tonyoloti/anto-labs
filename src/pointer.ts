import type { MouseEvent } from 'react';

/** Donne au CSS la position de la souris dans l'élément (.spot et .tilt). */
export function trackPointer(event: MouseEvent<HTMLElement>) {
  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  element.style.setProperty('--mx', `${x * 100}%`);
  element.style.setProperty('--my', `${y * 100}%`);
  element.style.setProperty('--ry', `${(x - 0.5) * 5}deg`);
  element.style.setProperty('--rx', `${(0.5 - y) * 5}deg`);
}

export function resetPointer(event: MouseEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--rx');
  event.currentTarget.style.removeProperty('--ry');
}
