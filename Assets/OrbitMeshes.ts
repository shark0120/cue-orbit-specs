// Static geometry. A marker changes position/scale without rebuilding its mesh.
export function roundMesh(outer: number, inner: number, rgb: number[]): RenderMesh {
  const builder = new MeshBuilder([
    {name: "position", components: 3},
    {name: "normal", components: 3, normalized: true},
    {name: "color", components: 4}
  ])
  builder.topology = MeshTopology.Triangles
  builder.indexType = MeshIndexType.UInt16
  const vertices: number[] = []
  const indices: number[] = []
  const segments = 48
  function point(x: number, y: number): void {
    vertices.push(x, y, 0, 0, 0, 1, rgb[0], rgb[1], rgb[2], 1)
  }
  if (inner === 0) point(0, 0)
  for (let i = 0; i <= segments; i++) {
    const a = 2 * Math.PI * i / segments
    const x = Math.cos(a), y = Math.sin(a)
    point(outer * x, outer * y)
    if (inner > 0) point(inner * x, inner * y)
    if (i === segments) continue
    if (inner === 0) indices.push(0, i + 1, i + 2)
    else {
      const j = 2 * i
      indices.push(j, j + 2, j + 1, j + 2, j + 3, j + 1)
    }
  }
  builder.appendVerticesInterleaved(vertices)
  builder.appendIndices(indices)
  const mesh = builder.getMesh()
  builder.updateMesh()
  return mesh
}
