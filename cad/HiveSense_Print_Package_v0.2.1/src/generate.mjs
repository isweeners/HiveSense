#!/usr/bin/env node
'use strict'

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import ManifoldModule from 'manifold-3d'

const wasm = await ManifoldModule()
wasm.setup()
const { CrossSection, Manifold } = wasm
const SRC_DIR = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(SRC_DIR, '..')
const OUT = path.join(ROOT, 'STL')
const CFG = JSON.parse(fs.readFileSync(path.join(SRC_DIR, 'config.json'), 'utf8'))
fs.mkdirSync(OUT, { recursive: true })

const cube = (size, center) => Manifold.cube(size, true).translate(center)
const roundedBox = (size, radius, center) => {
  const r = Math.max(0.01, Math.min(radius, size[0] / 2 - 0.01, size[1] / 2 - 0.01))
  const section = CrossSection.square([size[0] - 2 * r, size[1] - 2 * r], true)
  const expanded = section.offset(r, 'Round', 2, 48)
  const solid = expanded.extrude(size[2]).translate([center[0], center[1], center[2] - size[2] / 2])
  section.delete()
  expanded.delete()
  return solid
}
const zCylinder = (diameter, height, center, segments = 48) => Manifold.cylinder(height, diameter / 2, diameter / 2, segments, true).translate(center)
const xCylinder = (diameter, height, center) => zCylinder(diameter, height, [0, 0, 0]).rotate([0, 90, 0]).translate(center)
const yCylinder = (diameter, height, center) => zCylinder(diameter, height, [0, 0, 0]).rotate([90, 0, 0]).translate(center)
const union = (...items) => Manifold.union(items)
const subtract = (base, ...cuts) => cuts.length ? base.subtract(Manifold.union(cuts)) : base

const PIXEL_FONT = {
  '0': ['111', '101', '101', '101', '111'],
  '1': ['010', '110', '010', '010', '111'],
  '2': ['111', '001', '111', '100', '111'],
  '3': ['111', '001', '111', '001', '111'],
  '4': ['101', '101', '111', '001', '001'],
  '5': ['111', '100', '111', '001', '111'],
  '6': ['111', '100', '111', '101', '111'],
  '8': ['111', '101', '111', '101', '111'],
  '.': ['000', '000', '000', '000', '010'],
  'C': ['111', '100', '100', '100', '111'],
  'D': ['110', '101', '101', '101', '110'],
  'E': ['111', '100', '110', '100', '111'],
  'G': ['111', '100', '101', '101', '111'],
  'I': ['111', '010', '010', '010', '111'],
  'J': ['001', '001', '001', '101', '111'],
  'L': ['100', '100', '100', '100', '111'],
  'M': ['101', '111', '111', '101', '101'],
  'N': ['101', '111', '111', '111', '101'],
  'O': ['111', '101', '101', '101', '111'],
  'R': ['110', '101', '110', '101', '101'],
  'S': ['111', '100', '111', '001', '111'],
  'T': ['111', '010', '010', '010', '010'],
  'U': ['101', '101', '101', '101', '111']
}

function pixelText (label, center, pixel = 0.8, height = 0.7) {
  const overlap = 0.06
  const spacing = pixel * 0.45
  const charWidth = 3 * pixel
  const advance = charWidth + spacing
  const totalWidth = label.length * charWidth + (label.length - 1) * spacing
  const blocks = []
  const startX = center[0] - totalWidth / 2
  for (let index = 0; index < label.length; index++) {
    const glyph = PIXEL_FONT[label[index]]
    if (!glyph) throw new Error(`Unsupported coupon-label character: ${label[index]}`)
    for (let row = 0; row < 5; row++) for (let col = 0; col < 3; col++) {
      if (glyph[row][col] === '1') blocks.push(cube(
        [pixel + overlap, pixel + overlap, height],
        [startX + index * advance + col * pixel + pixel / 2, center[1] + (2 - row) * pixel, center[2]]
      ))
    }
  }
  return union(...blocks)
}

function enclosureBase () {
  const c = CFG.enclosure
  const [x, y, h] = [c.outer_x_mm, c.outer_y_mm, c.height_mm]
  const outer = roundedBox([x, y, h], c.corner_radius_mm, [0, 0, h / 2])
  const innerH = h - c.bottom_mm + 2
  const inner = roundedBox(
    [x - 2 * c.wall_mm, y - 2 * c.wall_mm, innerH],
    Math.max(1, c.corner_radius_mm - c.wall_mm),
    [0, 0, c.bottom_mm + innerH / 2]
  )
  let shell = subtract(outer, inner)
  const [bx, by] = [x / 2 - 9, y / 2 - 9]
  const bosses = []
  const holes = []
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    bosses.push(zCylinder(10, h - 4, [sx * bx, sy * by, (h - 4) / 2 + 2]))
    holes.push(zCylinder(c.lid_screw_pilot_mm, h + 2, [sx * bx, sy * by, h / 2 + 1]))
  }
  shell = subtract(union(shell, ...bosses), ...holes)

  const utilityGlands = [-34, 34].map(gx => yCylinder(c.gland_hole_mm, c.wall_mm + 4, [gx, -y / 2, 20]))
  const bayY = c.connector_bay_center_y_mm
  const bay = roundedBox([c.connector_bay_x_mm, c.connector_bay_y_mm, c.bottom_mm + 4], 2, [0, bayY, c.bottom_mm / 2])
  shell = subtract(shell, ...utilityGlands, bay)

  const plateBosses = []
  const plateHoles = []
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const px = sx * c.connector_plate_hole_x_mm
    const py = bayY + sy * c.connector_plate_hole_y_mm
    plateBosses.push(zCylinder(11, 7, [px, py, c.bottom_mm + 3.5]))
    plateHoles.push(zCylinder(c.lid_screw_pilot_mm, 12, [px, py, 4]))
  }
  shell = subtract(union(shell, ...plateBosses), ...plateHoles)

  const ears = []
  const earHoles = []
  for (const sx of [-1, 1]) {
    ears.push(roundedBox([26, 8, 7], 2, [sx * 48, y / 2 + 3, 6]))
    earHoles.push(zCylinder(5.2, 10, [sx * 48, y / 2 + 3, 6]))
  }
  return subtract(union(shell, ...ears), ...earHoles)
}

function enclosureLid () {
  const c = CFG.enclosure
  const oled = CFG.oled
  const [x, y] = [c.outer_x_mm + 4, c.outer_y_mm + 4]
  const plate = roundedBox([x, y, 5], c.corner_radius_mm + 1, [0, 0, 2.5])
  const lipOuter = roundedBox([c.outer_x_mm - 1, c.outer_y_mm - 1, 3], 1.4, [0, 0, 6.5])
  const lipInner = roundedBox([c.outer_x_mm - 2 * c.wall_mm - 1, c.outer_y_mm - 2 * c.wall_mm - 1, 4], 1.4, [0, 0, 6.5])
  let lid = union(plate, subtract(lipOuter, lipInner))
  const [bx, by] = [c.outer_x_mm / 2 - 9, c.outer_y_mm / 2 - 9]
  const cuts = []
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    cuts.push(zCylinder(c.m3_clearance_mm, 12, [sx * bx, sy * by, 4]))
    cuts.push(zCylinder(6.4, 2.2, [sx * bx, sy * by, 1.1]))
  }
  cuts.push(cube([oled.visible_x_mm, oled.visible_y_mm, 12], [0, 0, 4]))
  return subtract(lid, ...cuts)
}

function electronicsTray () {
  let tray = roundedBox([132, 82, 2.8], 1.3, [0, 0, 1.4])
  const slots = []
  for (let x = -54; x <= 54; x += 18) for (const y of [-29, -14, 0, 14, 29]) slots.push(cube([12, 3.2, 6], [x, y, 2]))
  for (const x of [-61, 61]) for (const y of [-34, 34]) slots.push(zCylinder(3.4, 6, [x, y, 2]))
  tray = subtract(tray, ...slots)
  return union(tray, ...[-42, -14, 14, 42].map(x => cube([3, 72, 3], [x, 0, 4.3])))
}

function oledBezel () {
  const o = CFG.oled
  const outer = roundedBox([o.pcb_x_mm + 8, o.pcb_y_mm + 8, 2.4], 1.1, [0, 0, 1.2])
  const cuts = [cube([o.visible_x_mm, o.visible_y_mm, 5], [0, 0, 1.5])]
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) cuts.push(zCylinder(2.2, 5, [sx * (o.pcb_x_mm / 2 - 1.8), sy * (o.pcb_y_mm / 2 - 1.8), 1.5]))
  return subtract(outer, ...cuts)
}

function fitCheckCoupon () {
  const c = CFG.enclosure
  const r = CFG.rj45
  const thickness = c.connector_plate_thickness_mm
  const coupon = roundedBox([190, 100, thickness], 2, [0, 0, thickness / 2])
  const insertBossHeight = 6.5
  const insertBosses = [40, 58, 76].map(x => zCylinder(10, insertBossHeight, [x, 26, thickness + insertBossHeight / 2 - 0.05]))
  const couponWithBosses = union(coupon, ...insertBosses)
  const cuts = [
    zCylinder(2.8, 7, [-80, 26, 2]), zCylinder(3.0, 7, [-62, 26, 2]), zCylinder(3.2, 7, [-44, 26, 2]),
    cube([22.5, 12.5, 7], [-12, 26, 2]), cube([2.8, 13, 7], [-80, -23, 2]), cube([3.2, 13, 7], [-62, -23, 2]),
    zCylinder(c.gland_hole_mm, 7, [-42, -23, 2]),
    roundedBox([r.rectangular_cutout_x_mm, r.rectangular_cutout_y_mm, 7], r.rectangular_corner_radius_mm, [8, -23, 2]),
    zCylinder(r.round_cutout_diameter_mm, 7, [63, -23, 2]),
    zCylinder(3.6, 5.4, [40, 26, thickness + insertBossHeight - 2.7]),
    zCylinder(3.8, 5.4, [58, 26, thickness + insertBossHeight - 2.7]),
    zCylinder(4.0, 5.4, [76, 26, thickness + insertBossHeight - 2.7])
  ]
  const labelZ = thickness + 0.3
  const labels = [
    pixelText('M2.8', [-80, 40, labelZ]), pixelText('M3.0', [-62, 40, labelZ]), pixelText('M3.2', [-44, 40, labelZ]),
    pixelText('OLED', [-12, 40, labelZ]), pixelText('I3.6', [40, 40, labelZ]), pixelText('I3.8', [58, 40, labelZ]), pixelText('I4.0', [76, 40, labelZ]),
    pixelText('S2.8', [-80, -41, labelZ]), pixelText('S3.2', [-62, -41, labelZ]),
    pixelText('G12.5', [-42, -41, labelZ]), pixelText('RECT', [8, -43, labelZ]), pixelText('ROUND', [63, -43, labelZ])
  ]
  return union(subtract(couponWithBosses, ...cuts), ...labels)
}

function rj45ConnectorPlate (roundCutouts) {
  const c = CFG.enclosure
  const r = CFG.rj45
  const [x, y, t] = [c.connector_plate_x_mm, c.connector_plate_y_mm, c.connector_plate_thickness_mm]
  const plate = roundedBox([x, y, t], 1.5, [0, 0, t / 2])
  const cuts = []
  const first = -(r.count - 1) * r.center_spacing_mm / 2
  for (let index = 0; index < r.count; index++) {
    const px = first + index * r.center_spacing_mm
    cuts.push(roundCutouts
      ? zCylinder(r.round_cutout_diameter_mm, t + 4, [px, 0, t / 2])
      : roundedBox([r.rectangular_cutout_x_mm, r.rectangular_cutout_y_mm, t + 4], r.rectangular_corner_radius_mm, [px, 0, t / 2]))
  }
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) cuts.push(zCylinder(c.m3_clearance_mm, t + 4, [sx * c.connector_plate_hole_x_mm, sy * c.connector_plate_hole_y_mm, t / 2]))
  return subtract(plate, ...cuts)
}

function bmePodBody () {
  const [x, y, h, wall] = [52, 44, 34, 2.4]
  let body = subtract(roundedBox([x, y, h], 2.4, [0, 0, h / 2]), roundedBox([x - 2 * wall, y - 2 * wall, h - 3], 1.2, [0, 0, 3 + (h - 3) / 2]))
  const vents = []
  for (const z of [9, 15, 21, 27]) vents.push(cube([x + 4, 4, 2.6], [0, -y / 2, z]), cube([x + 4, 4, 2.6], [0, y / 2, z]), cube([4, y + 4, 2.6], [-x / 2, 0, z]), cube([4, y + 4, 2.6], [x / 2, 0, z]))
  body = subtract(body, zCylinder(5, 6, [0, 0, 2]), xCylinder(6, 8, [-x / 2, 0, 8]), ...vents)
  return body
}

function bmePodCap () {
  const top = roundedBox([60, 52, 3], 1.4, [0, 0, 1.5])
  const skirt = subtract(roundedBox([55, 47, 7], 2.4, [0, 0, 6.5]), roundedBox([52.6, 44.6, 8], 2.0, [0, 0, 6.5]))
  return union(top, skirt)
}

function probeClip () {
  const base = roundedBox([34, 18, 3], 1.4, [0, 0, 1.5])
  const cradle = subtract(zCylinder(10, 18, [0, 0, 8]), zCylinder(6.6, 20, [0, 0, 8]), cube([7, 14, 22], [0, -5, 8]))
  return subtract(union(base, cradle), zCylinder(3.4, 8, [-12, 0, 2]), zCylinder(3.4, 8, [12, 0, 2]))
}

function cableComb () {
  const comb = roundedBox([92, 18, 5], 1.9, [0, 0, 2.5])
  const cuts = []
  for (let x = -35; x <= 35; x += 14) cuts.push(zCylinder(5.5, 9, [x, 8, 4]))
  cuts.push(zCylinder(3.4, 9, [-43, 0, 4]), zCylinder(3.4, 9, [43, 0, 4]))
  return subtract(comb, ...cuts)
}

function overloadStop () {
  const base = roundedBox([32, 24, 5], 1.9, [0, 0, 2.5])
  const tower = zCylinder(14, 11, [0, 0, 7.5])
  return subtract(union(base, tower), zCylinder(5.2, 20, [0, 0, 8]), cube([10, 4.5, 9], [-10, 0, 3]), cube([10, 4.5, 9], [10, 0, 3]))
}

function loadCellGuard () {
  const outer = roundedBox([86, 26, 12], 2.9, [0, 0, 6])
  return subtract(outer, roundedBox([80, 20, 11], 1.9, [0, 0, 8]), cube([90, 16, 8], [0, 0, 1]), xCylinder(7, 10, [43, 0, 6]), zCylinder(3.4, 16, [-37, 0, 6]), zCylinder(3.4, 16, [37, 0, 6]))
}

function plateTemplate () {
  const [px, py] = [CFG.platform.aluminum_plate_x_mm, CFG.platform.aluminum_plate_y_mm]
  const frame = subtract(roundedBox([px, py, 2], 1.9, [0, 0, 1]), roundedBox([px - 8, py - 8, 4], 1.0, [0, 0, 1.5]))
  return subtract(union(frame, cube([px - 6, 1.2, 2], [0, 0, 1]), cube([1.2, py - 6, 2], [0, 0, 1])), zCylinder(3, 4, [0, 0, 1]))
}

function sideMountSpacer () {
  let plate = roundedBox([118, 42, 8], 2.9, [0, 0, 4])
  plate = subtract(plate, zCylinder(5.2, 12, [-48, 0, 4]), zCylinder(5.2, 12, [48, 0, 4]))
  return union(plate, ...[-36, 0, 36].map(x => cube([8, 42, 4], [x, 0, 10])))
}

const PARTS = {
  '00_fit_check_coupon': fitCheckCoupon,
  '01_enclosure_base': enclosureBase,
  '02_enclosure_lid': enclosureLid,
  '03_universal_electronics_tray': electronicsTray,
  '04_oled_bezel': oledBezel,
  '05_side_mount_spacer': sideMountSpacer,
  '06_bme280_pod_body': bmePodBody,
  '07_bme280_pod_cap': bmePodCap,
  '08_ds18b20_probe_clip': probeClip,
  '09_cable_comb': cableComb,
  '10_overload_stop': overloadStop,
  '11_load_cell_cable_guard': loadCellGuard,
  '12_aluminum_plate_alignment_template': plateTemplate,
  '13_rj45_connector_plate_rectangular': () => rj45ConnectorPlate(false),
  '14_rj45_connector_plate_round': () => rj45ConnectorPlate(true)
}

const multiple = new Set(['08_ds18b20_probe_clip', '10_overload_stop', '11_load_cell_cable_guard'])
const manifest = { revision: CFG.revision, generated_at: new Date().toISOString(), parts: [] }

function writeBinaryStl (solid, target) {
  const mesh = solid.getMesh()
  const triangles = mesh.triVerts
  const vertices = mesh.vertProperties
  const numProp = mesh.numProp
  const facets = triangles.length / 3
  const data = Buffer.alloc(84 + facets * 50)
  Buffer.from('HiveSense manifold-3d').copy(data, 0)
  data.writeUInt32LE(facets, 80)
  for (let i = 0; i < facets; i++) {
    const points = []
    for (let v = 0; v < 3; v++) {
      const index = triangles[i * 3 + v] * numProp
      points.push([vertices[index], vertices[index + 1], vertices[index + 2]])
    }
    const ab = points[1].map((n, j) => n - points[0][j])
    const ac = points[2].map((n, j) => n - points[0][j])
    const cross = [ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]]
    const length = Math.hypot(...cross)
    const normal = length ? cross.map(n => n / length) : [0, 0, 0]
    let offset = 84 + i * 50
    for (const n of normal) { data.writeFloatLE(n, offset); offset += 4 }
    for (const point of points) for (const n of point) { data.writeFloatLE(n, offset); offset += 4 }
  }
  fs.writeFileSync(target, data)
  return facets
}

for (const [name, factory] of Object.entries(PARTS)) {
  const solid = factory()
  if (solid.status() !== 'NoError') throw new Error(`${name}: ${solid.status()}`)
  const facets = writeBinaryStl(solid, path.join(OUT, `${name}.stl`))
  const bounds = solid.boundingBox()
  const size = bounds.max.map((value, index) => Number((value - bounds.min[index]).toFixed(2)))
  const volume = Number((solid.volume() / 1000).toFixed(2))
  manifest.parts.push({ name, file: `STL/${name}.stl`, size_mm: size, volume_cm3: volume, facets, manifold_source: true, copies_per_node: multiple.has(name) ? 4 : 1 })
  console.log(`${name}: ${size.join(' x ')} mm; ${facets} facets`)
  solid.delete()
}
fs.writeFileSync(path.join(ROOT, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
