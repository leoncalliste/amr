import { describe, expect, it } from "vitest";
import { containsLand, routeId, usMap } from "@/components/marketing/us-map-geometry";

describe("contiguous United States map", () => {
  it("keeps the lower 48 and the District of Columbia", () => {
    expect(usMap.states).toHaveLength(49);
    expect(usMap.states.some((state) => state.id === "02")).toBe(false);
    expect(usMap.states.some((state) => state.id === "12")).toBe(true);
  });

  it("places the west coast left of the east coast and the north above the south", () => {
    const seattle = usMap.cities.find((city) => city.id === "seattle");
    const miami = usMap.cities.find((city) => city.id === "miami");
    const boston = usMap.cities.find((city) => city.id === "boston");
    expect(seattle && miami && boston).toBeTruthy();
    expect(seattle!.x).toBeLessThan(miami!.x);
    expect(seattle!.y).toBeLessThan(miami!.y);
    expect(boston!.x).toBeGreaterThan(miami!.x);
  });

  it("recognizes land and water from the census boundary", () => {
    expect(containsLand(-98.5, 38.4)).toBe(true);
    expect(containsLand(-90.2, 27.2)).toBe(false);
    expect(containsLand(-79.4, 43.7)).toBe(false);
  });

  it("draws a field of dots and a bounded set of city routes", () => {
    expect(usMap.dots.length).toBeGreaterThan(350);
    expect(usMap.dots.length).toBeLessThan(800);
    expect(usMap.cities).toHaveLength(22);
    expect(usMap.routes.length).toBeGreaterThanOrEqual(16);
    expect(usMap.routes.length).toBeLessThanOrEqual(20);
    expect(routeId("miami", "atlanta")).toBe(routeId("atlanta", "miami"));
  });
});
