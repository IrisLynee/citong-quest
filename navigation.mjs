export const degToRad = Math.PI / 180;

export function mapPosition([x, y, z]) {
  return [x, z, -y];
}

export function footprint(placement, dimensions) {
  const [x, , z] = mapPosition(placement.position);
  const yaw = placement.rotation[2] * degToRad;
  return {
    x, z, yaw, halfX: dimensions[0] / 2, halfZ: dimensions[1] / 2,
    cos: Math.cos(yaw), sin: Math.sin(yaw), assetId: placement.assetId,
  };
}

export function walkingObstacles(placement, dimensions) {
  if (placement.position[2] >= 1 || placement.assetId.startsWith('D')) return [];
  const box = footprint(placement, dimensions);
  if (placement.assetId === 'A10') {
    const opening = box.halfX * .54;
    const pillarOffset = (box.halfX + opening) / 2;
    return [-1, 1].map(side => ({
      ...box, x: box.x + side * box.cos * pillarOffset,
      z: box.z - side * box.sin * pillarOffset, halfX: (box.halfX - opening) / 2,
    }));
  }
  if (placement.assetId.startsWith('B')) {
    return [{ ...box, halfX: Math.min(1.2, box.halfX * .24), halfZ: Math.min(1.2, box.halfZ * .24) }];
  }
  return [box];
}

export function intersects(x, z, radius, obstacles) {
  return obstacles.some(box => {
    const dx = x - box.x;
    const dz = z - box.z;
    const outsideX = Math.max(0, Math.abs(box.cos * dx - box.sin * dz) - box.halfX);
    const outsideZ = Math.max(0, Math.abs(box.sin * dx + box.cos * dz) - box.halfZ);
    return outsideX * outsideX + outsideZ * outsideZ < radius * radius;
  });
}

export function moveCircle(position, dx, dz, radius, limits, obstacles) {
  const steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / (radius * .55)));
  for (let i = 0; i < steps; i++) {
    const x = position.x + dx / steps;
    const z = position.z + dz / steps;
    if (x - radius >= limits.minX && x + radius <= limits.maxX
        && !intersects(x, position.z, radius, obstacles)) position.x = x;
    if (z - radius >= limits.minZ && z + radius <= limits.maxZ
        && !intersects(position.x, z, radius, obstacles)) position.z = z;
  }
}

export function districtAt(x, z) {
  if (Math.abs(x) < 23 && z < 7.3 && z > -20) return '寺院前庭';
  if (x < -25) return '西街';
  if (x > 25) return '东街';
  if (z < -20) return '北街';
  if (z < 21.5 && Math.abs(x) < 4) return '南街 · 寺院巷口';
  if (x > 17 && z < 24) return '南街 · 钟楼旁';
  return '南街 · 街口';
}
