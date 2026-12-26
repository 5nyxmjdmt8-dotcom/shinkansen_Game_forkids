export interface TrackPoint {
  x: number;
  /** Height above the plain; up is positive. */
  y: number;
  /** Slope angle in degrees, positive when climbing. */
  angle: number;
}

const STEP = 10;

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
export const ramp = (value: number, from: number, to: number) => {
  const t = clamp((value - from) / (to - from), 0, 1);
  return t * t * (3 - 2 * t);
};

export interface Track {
  heightAt(x: number): number;
  /** The point `distance` along the rails behind x, so carriages keep their spacing on hills. */
  behind(x: number, distance: number): number;
  /** Pose of a carriage resting on the rails between its two ends. */
  carriage(front: number, length: number): TrackPoint;
}

export function createTrack(points: [number, number][]): Track {
  const heightAt = (x: number) => {
    if (x <= points[0][0]) return points[0][1];
    for (let i = 1; i < points.length; i++) {
      const [x0, y0] = points[i - 1];
      const [x1, y1] = points[i];
      if (x <= x1) return y0 + (y1 - y0) * ramp(x, x0, x1);
    }
    return points[points.length - 1][1];
  };
  const behind = (x: number, distance: number) => {
    let left = distance;
    let at = x;
    while (left > 0) {
      const segment = Math.hypot(STEP, heightAt(at) - heightAt(at - STEP));
      if (segment >= left) return at - STEP * (left / segment);
      left -= segment;
      at -= STEP;
    }
    return at;
  };
  const carriage = (front: number, length: number) => {
    const back = behind(front, length);
    const yFront = heightAt(front);
    const yBack = heightAt(back);
    return {
      x: (front + back) / 2,
      y: (yFront + yBack) / 2,
      angle: (Math.atan2(yFront - yBack, front - back) * 180) / Math.PI,
    };
  };
  return { heightAt, behind, carriage };
}
