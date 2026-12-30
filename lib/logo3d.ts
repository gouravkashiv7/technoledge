/**
 * Draws the logo as solid letters on a canvas. The outlines come from the same
 * paths as the flat logo, so a letter at rest covers its flat copy exactly.
 */
type Point = [number, number];

interface Contour {
  points: Point[];
  box: [number, number, number, number];
}

interface Solid {
  contours: Point[][];
  /** The vertical axis the letter turns on. */
  axis: number;
  arm: boolean;
}

/** How a solid is turned (radians) and moved (logo units). */
export interface Pose {
  turn: number;
  nod?: number;
  lift?: number;
  /** 0 when the arm is locked into the T, 1 when it is fully apart. */
  apart?: number;
}

export interface Palette {
  front: string;
  side: [string, string];
  armFront: string;
  armSide: [string, string];
}

/** Capitals are 100 units high. */
const DEPTH = 20;
const MIDDLE = 50;
const DISTANCE = 520;
const CURVE_STEPS = 6;

function readPath(path: string): Contour[] {
  const contours: Contour[] = [];
  let points: Point[] = [];
  const close = () => {
    if (points.length > 2) {
      const xs = points.map(([x]) => x);
      const ys = points.map(([, y]) => y);
      contours.push({
        points,
        box: [
          Math.min(...xs),
          Math.min(...ys),
          Math.max(...xs),
          Math.max(...ys),
        ],
      });
    }
    points = [];
  };
  const add = (point: Point) => {
    const last = points.at(-1);
    if (!last || Math.hypot(point[0] - last[0], point[1] - last[1]) > 0.05)
      points.push(point);
  };
  for (const [, command, values] of path.matchAll(/([MLQZ])([^MLQZ]*)/g)) {
    const n = (values.match(/-?[\d.]+/g) ?? []).map(Number);
    if (command === "M") close();
    if (command === "M" || command === "L") add([n[0], n[1]]);
    else if (command === "Q") {
      const [x0, y0] = points[points.length - 1];
      for (let i = 1; i <= CURVE_STEPS; i++) {
        const t = i / CURVE_STEPS;
        const u = 1 - t;
        add([
          u * u * x0 + 2 * u * t * n[0] + t * t * n[2],
          u * u * y0 + 2 * u * t * n[1] + t * t * n[3],
        ]);
      }
    }
  }
  close();
  return contours;
}

function area(points: Point[]) {
  return points.reduce((sum, [x, y], i) => {
    const [nextX, nextY] = points[(i + 1) % points.length];
    return sum + x * nextY - nextX * y;
  }, 0);
}

/** Splits the paths into letters. A contour inside another one is a hole. */
export function readLogo(arm: string, name: string): Solid[] {
  const letters: { outer: Contour; contours: Point[][] }[] = [];
  const all = readPath(name).sort(
    (a, b) => Math.abs(area(b.points)) - Math.abs(area(a.points)),
  );
  for (const contour of all) {
    const parent = letters.find(
      ({ outer: { box } }) =>
        contour.box[0] >= box[0] &&
        contour.box[2] <= box[2] &&
        contour.box[1] >= box[1] &&
        contour.box[3] <= box[3],
    );
    // Outer edges run one way and holes the other, so walls face outwards.
    const outwards = area(contour.points) > 0;
    const points =
      outwards === !parent ? contour.points : contour.points.toReversed();
    if (parent) parent.contours.push(points);
    else letters.push({ outer: contour, contours: [points] });
  }
  letters.sort((a, b) => a.outer.box[0] - b.outer.box[0]);
  const armContour = readPath(arm)[0];
  // The T is as wide as its arm and stem together.
  const axis = (armContour.box[0] + letters[0].outer.box[2]) / 2;
  const armPoints = armContour.points;
  return [
    ...letters.map(({ outer: { box }, contours }, i) => ({
      contours,
      axis: i === 0 ? axis : (box[0] + box[2]) / 2,
      arm: false,
    })),
    {
      contours: [area(armPoints) > 0 ? armPoints : armPoints.toReversed()],
      axis,
      arm: true,
    },
  ];
}

function mix(from: string, to: string, amount: number) {
  const channel = (hex: string, i: number) =>
    Number.parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
  const t = Math.min(1, Math.max(0, amount));
  return `rgb(${[0, 1, 2]
    .map((i) => Math.round(channel(from, i) * (1 - t) + channel(to, i) * t))
    .join(" ")})`;
}

export function drawSolid(
  context: CanvasRenderingContext2D,
  solid: Solid,
  pose: Pose,
  palette: Palette,
) {
  const { turn, nod = 0, lift = 0, apart = 0 } = pose;
  const [sinT, cosT] = [Math.sin(turn), Math.cos(turn)];
  const [sinN, cosN] = [Math.sin(nod), Math.cos(nod)];
  const roll = -0.5 * apart;
  const [sinR, cosR] = [Math.sin(roll), Math.cos(roll)];

  const place = (x: number, y: number, z: number): [number, number, number] => {
    if (apart) {
      // The arm turns about its own middle as it leaves the T.
      const [dx, dy] = [x - 20, y - 9];
      x = 20 + dx * cosR - dy * sinR - 16 * apart;
      y = 9 + dx * sinR + dy * cosR - 12 * apart;
      z += 46 * apart;
    }
    const dx = x - solid.axis;
    const dy = y - MIDDLE;
    const dz = z + DEPTH / 2;
    const x1 = dx * cosT + dz * sinT;
    const z1 = -dx * sinT + dz * cosT;
    const y1 = dy * cosN - z1 * sinN;
    const z2 = dy * sinN + z1 * cosN - DEPTH / 2 + lift;
    const scale = DISTANCE / (DISTANCE - z2);
    return [solid.axis + x1 * scale, MIDDLE + y1 * scale, z2];
  };

  const [dark, light] = solid.arm ? palette.armSide : palette.side;
  const walls: { quad: Point[]; depth: number; colour: string }[] = [];
  const faces: [Point[], Point[]][] = [];
  for (const contour of solid.contours) {
    const front = contour.map(([x, y]) => place(x, y, 0));
    const back = contour.map(([x, y]) => place(x, y, -DEPTH));
    faces.push([
      front.map(([x, y]) => [x, y] as Point),
      back.map(([x, y]) => [x, y] as Point),
    ]);
    for (let i = 0; i < contour.length; i++) {
      const j = (i + 1) % contour.length;
      const quad = [front[i], front[j], back[j], back[i]];
      const facing = area(quad.map(([x, y]) => [x, y] as Point));
      if (facing >= 0) continue;
      const [ex, ey] = [
        contour[j][0] - contour[i][0],
        contour[j][1] - contour[i][1],
      ];
      const length = Math.hypot(ex, ey) || 1;
      // Light comes from the upper left, in front of the logo.
      const normalX = (ey / length) * cosT;
      const normalY = -ex / length;
      const brightness = 0.45 - 0.35 * normalX - 0.45 * normalY;
      walls.push({
        quad: quad.map(([x, y]) => [x, y] as Point),
        depth: (front[i][2] + front[j][2] + back[i][2] + back[j][2]) / 4,
        colour: mix(dark, light, brightness),
      });
    }
  }

  walls.sort((a, b) => a.depth - b.depth);
  context.lineWidth = 0.6;
  context.lineJoin = "round";
  for (const { quad, colour } of walls) {
    context.beginPath();
    trace(context, quad);
    context.fillStyle = colour;
    context.strokeStyle = colour; // Hides hairlines between walls.
    context.fill();
    context.stroke();
  }

  const frontVisible = cosT * cosN > 0;
  context.beginPath();
  for (const [front, back] of faces)
    trace(context, frontVisible ? front : back);
  const colour = solid.arm ? palette.armFront : palette.front;
  // A face catches the light as it turns.
  context.fillStyle = mix(colour, "#9db4d0", Math.abs(sinT) * 0.45);
  context.fill("evenodd");
}

function trace(context: CanvasRenderingContext2D, points: Point[]) {
  context.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++)
    context.lineTo(points[i][0], points[i][1]);
  context.closePath();
}
