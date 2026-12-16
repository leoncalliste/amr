import raw from "@/data/us-states-10m.json";

/**
 * Contiguous United States drawn from the US Census cartographic boundary
 * published as us-atlas states-10m. Alaska, Hawaii, and territories are omitted
 * so the hero matches a single contiguous frame. City coordinates are geographic
 * anchors for the graphic. They are not offices.
 */

type Delta = [number, number];
type Ring = Delta[];

type Geometry = {
  id: string;
  type: "Polygon" | "MultiPolygon";
  arcs: number[][] | number[][][];
};

type Topology = {
  transform: { scale: [number, number]; translate: [number, number] };
  arcs: Delta[][];
  objects: { states: { geometries: Geometry[] } };
};

const topology = raw as unknown as Topology;

const OMITTED = new Set(["02", "15", "60", "66", "69", "72", "78"]);

const PHI1 = (29.5 * Math.PI) / 180;
const PHI2 = (45.5 * Math.PI) / 180;
const PHI0 = (37.5 * Math.PI) / 180;
const LAMBDA0 = (-96 * Math.PI) / 180;
const CONIC_N = (Math.sin(PHI1) + Math.sin(PHI2)) / 2;
const CONIC_C = Math.cos(PHI1) ** 2 + 2 * CONIC_N * Math.sin(PHI1);
const RHO0 = Math.sqrt(CONIC_C - 2 * CONIC_N * Math.sin(PHI0)) / CONIC_N;

export type CityId =
  | "seattle"
  | "portland"
  | "san-francisco"
  | "los-angeles"
  | "phoenix"
  | "denver"
  | "salt-lake-city"
  | "minneapolis"
  | "chicago"
  | "kansas-city"
  | "dallas"
  | "houston"
  | "st-louis"
  | "detroit"
  | "atlanta"
  | "miami"
  | "washington"
  | "new-york"
  | "boston"
  | "charlotte"
  | "new-orleans"
  | "san-diego";

export type MapPoint = { x: number; y: number };

export type MapCity = MapPoint & { id: CityId; tone: "cyan" | "amber" };

export type MapRoute = {
  id: string;
  from: CityId;
  to: CityId;
  d: string;
  duration: number;
};

export type UsMapGeometry = {
  width: number;
  height: number;
  states: { id: string; d: string }[];
  borders: string;
  outline: string;
  dots: MapPoint[];
  cities: MapCity[];
  routes: MapRoute[];
};

const CITIES: readonly { id: CityId; lon: number; lat: number; tone: "cyan" | "amber" }[] = [
  { id: "seattle", lon: -122.33, lat: 47.61, tone: "cyan" },
  { id: "portland", lon: -122.68, lat: 45.52, tone: "cyan" },
  { id: "san-francisco", lon: -122.42, lat: 37.77, tone: "cyan" },
  { id: "los-angeles", lon: -118.24, lat: 34.05, tone: "amber" },
  { id: "san-diego", lon: -117.16, lat: 32.72, tone: "cyan" },
  { id: "phoenix", lon: -112.07, lat: 33.45, tone: "cyan" },
  { id: "denver", lon: -104.99, lat: 39.74, tone: "cyan" },
  { id: "salt-lake-city", lon: -111.89, lat: 40.76, tone: "cyan" },
  { id: "minneapolis", lon: -93.27, lat: 44.98, tone: "cyan" },
  { id: "chicago", lon: -87.63, lat: 41.88, tone: "amber" },
  { id: "kansas-city", lon: -94.58, lat: 39.1, tone: "cyan" },
  { id: "dallas", lon: -96.8, lat: 32.78, tone: "amber" },
  { id: "houston", lon: -95.37, lat: 29.76, tone: "cyan" },
  { id: "st-louis", lon: -90.2, lat: 38.63, tone: "cyan" },
  { id: "detroit", lon: -83.05, lat: 42.33, tone: "cyan" },
  { id: "atlanta", lon: -84.39, lat: 33.75, tone: "cyan" },
  { id: "miami", lon: -80.19, lat: 25.76, tone: "cyan" },
  { id: "washington", lon: -77.04, lat: 38.91, tone: "cyan" },
  { id: "new-york", lon: -74.01, lat: 40.71, tone: "amber" },
  { id: "boston", lon: -71.06, lat: 42.36, tone: "cyan" },
  { id: "charlotte", lon: -80.84, lat: 35.23, tone: "cyan" },
  { id: "new-orleans", lon: -90.07, lat: 29.95, tone: "cyan" },
];

const LINKS: readonly [CityId, CityId][] = [
  ["seattle", "denver"],
  ["seattle", "chicago"],
  ["san-francisco", "denver"],
  ["los-angeles", "phoenix"],
  ["los-angeles", "dallas"],
  ["phoenix", "denver"],
  ["denver", "chicago"],
  ["denver", "dallas"],
  ["dallas", "chicago"],
  ["dallas", "atlanta"],
  ["houston", "atlanta"],
  ["minneapolis", "chicago"],
  ["chicago", "new-york"],
  ["chicago", "atlanta"],
  ["atlanta", "miami"],
  ["atlanta", "washington"],
  ["new-york", "boston"],
  ["detroit", "new-york"],
];

export function routeId(from: string, to: string): string {
  return from < to ? `${from}|${to}` : `${to}|${from}`;
}

function projectLonLat(lon: number, lat: number): MapPoint {
  const phi = (lat * Math.PI) / 180;
  const lambda = (lon * Math.PI) / 180;
  const rho = Math.sqrt(CONIC_C - 2 * CONIC_N * Math.sin(phi)) / CONIC_N;
  const theta = CONIC_N * (lambda - LAMBDA0);
  return { x: rho * Math.sin(theta), y: -(RHO0 - rho * Math.cos(theta)) };
}

function decodeArcs(): Ring[] {
  const { scale, translate } = topology.transform;
  return topology.arcs.map((arc) => {
    let x = 0;
    let y = 0;
    return arc.map(([dx, dy]) => {
      x += dx;
      y += dy;
      return [x * scale[0] + translate[0], y * scale[1] + translate[1]] as [number, number];
    });
  });
}

function absoluteIndex(index: number): number {
  return index < 0 ? ~index : index;
}

function polygonsOf(geometry: Geometry): number[][][] {
  if (geometry.type === "Polygon") return [geometry.arcs as number[][]];
  return geometry.arcs as number[][][];
}

function stitch(indexes: number[], arcs: Ring[]): Ring {
  const points: Ring = [];
  for (const index of indexes) {
    const source = arcs[absoluteIndex(index)];
    const sequence = index < 0 ? [...source].reverse() : source;
    const start = points.length > 0 ? 1 : 0;
    for (let cursor = start; cursor < sequence.length; cursor++) points.push(sequence[cursor]);
  }
  return points;
}

function pointInRing(lon: number, lat: number, ring: Ring): boolean {
  let inside = false;
  for (let index = 0, previous = ring.length - 1; index < ring.length; previous = index++) {
    const [xi, yi] = ring[index];
    const [xj, yj] = ring[previous];
    const crosses = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (crosses) inside = !inside;
  }
  return inside;
}

function pointInState(lon: number, lat: number, polygons: Ring[][]): boolean {
  return polygons.some((polygon) => {
    if (!pointInRing(lon, lat, polygon[0])) return false;
    for (let hole = 1; hole < polygon.length; hole++) {
      if (pointInRing(lon, lat, polygon[hole])) return false;
    }
    return true;
  });
}

function format(point: MapPoint, command: "M" | "L"): string {
  return `${command}${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
}

function ringPath(ring: MapPoint[]): string {
  return `${ring.map((point, index) => format(point, index === 0 ? "M" : "L")).join("")}Z`;
}

function curve(start: MapPoint, end: MapPoint): { d: string; length: number } {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = Math.hypot(dx, dy) || 1;
  const bow = Math.min(length * 0.2, 78);
  let nx = -dy / length;
  let ny = dx / length;
  if (ny > 0) {
    nx = -nx;
    ny = -ny;
  }
  const cx = (start.x + end.x) / 2 + nx * bow;
  const cy = (start.y + end.y) / 2 + ny * bow;
  return {
    d: `${format(start, "M")} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`,
    length,
  };
}

function build(): UsMapGeometry {
  const arcs = decodeArcs();
  const included = topology.objects.states.geometries.filter((geometry) => !OMITTED.has(geometry.id));
  const usage = new Map<number, number>();
  const states = included.map((geometry) => {
    const polygons = polygonsOf(geometry).map((polygon) =>
      polygon.map((ring) => {
        for (const index of ring) usage.set(absoluteIndex(index), (usage.get(absoluteIndex(index)) ?? 0) + 1);
        return stitch(ring, arcs);
      }),
    );
    return { id: geometry.id, polygons };
  });

  const land = states.flatMap((state) => state.polygons.flatMap((polygon) => polygon[0]));
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const [lon, lat] of land) {
    const point = projectLonLat(lon, lat);
    minX = Math.min(minX, point.x);
    minY = Math.min(minY, point.y);
    maxX = Math.max(maxX, point.x);
    maxY = Math.max(maxY, point.y);
  }
  const pad = 28;
  const width = 1000;
  const spanX = maxX - minX;
  const spanY = maxY - minY;
  const scale = (width - pad * 2) / spanX;
  const height = spanY * scale + pad * 2;
  const place = (lon: number, lat: number): MapPoint => {
    const point = projectLonLat(lon, lat);
    return {
      x: pad + (point.x - minX) * scale,
      y: pad + (point.y - minY) * scale,
    };
  };
  const placeRing = (ring: Ring): MapPoint[] => ring.map(([lon, lat]) => place(lon, lat));

  const outline: string[] = [];
  const borders: string[] = [];
  for (const [index, count] of usage) {
    const line = placeRing(arcs[index]).map((point, cursor) => format(point, cursor === 0 ? "M" : "L")).join("");
    if (count === 1) outline.push(line);
    else borders.push(line);
  }

  const dots: MapPoint[] = [];
  const seen = new Set<string>();
  for (let lon = -124.8; lon <= -66.8; lon += 1.18) {
    for (let lat = 25.1; lat <= 49.2; lat += 0.92) {
      const inside = states.some((state) => pointInState(lon, lat, state.polygons));
      if (!inside) continue;
      const point = place(lon, lat);
      const key = `${Math.round(point.x / 9)}_${Math.round(point.y / 9)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      dots.push({ x: Math.round(point.x * 10) / 10, y: Math.round(point.y * 10) / 10 });
    }
  }

  const cityPoints = new Map<CityId, MapCity>();
  for (const city of CITIES) {
    const point = place(city.lon, city.lat);
    cityPoints.set(city.id, { id: city.id, tone: city.tone, x: Math.round(point.x * 10) / 10, y: Math.round(point.y * 10) / 10 });
  }

  const routes = LINKS.map(([from, to]) => {
    const start = cityPoints.get(from);
    const end = cityPoints.get(to);
    if (!start || !end) throw new Error(`Missing city for ${from}-${to}`);
    const bent = curve(start, end);
    return { id: routeId(from, to), from, to, d: bent.d, duration: Math.min(14, Math.max(6.5, bent.length / 70)) };
  });

  return {
    width,
    height,
    states: states.map((state) => ({
      id: state.id,
      d: state.polygons.map((polygon) => polygon.map(placeRing).map(ringPath).join("")).join(""),
    })),
    borders: borders.join(""),
    outline: outline.join(""),
    dots,
    cities: CITIES.map((city) => cityPoints.get(city.id)!),
    routes,
  };
}

export const usMap = build();

export function containsLand(lon: number, lat: number): boolean {
  const arcs = decodeArcs();
  return topology.objects.states.geometries.some((geometry) => {
    if (OMITTED.has(geometry.id)) return false;
    const polygons = polygonsOf(geometry).map((polygon) => polygon.map((ring) => stitch(ring, arcs)));
    return pointInState(lon, lat, polygons);
  });
}
