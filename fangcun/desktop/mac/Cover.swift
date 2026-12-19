import AppKit

// 原创岛形图标，重绘为各个 Mac 图标尺寸。
func swatch(_ rgb: Int) -> NSColor {
    NSColor(
        srgbRed: CGFloat(rgb >> 16) / 255, green: CGFloat((rgb >> 8) & 255) / 255, blue: CGFloat(rgb & 255) / 255, alpha: 1)
}
func shape(_ rgb: Int, _ coords: [(Double, Double)]) {
    let p = NSBezierPath()
    for (i, q) in coords.enumerated() {
        let point = NSPoint(x: q.0, y: q.1)
        if i == 0 { p.move(to: point) } else { p.line(to: point) }
    }
    p.close()
    swatch(rgb).setFill()
    p.fill()
}
func circle(_ rgb: Int, _ x: Double, _ y: Double, _ r: Double) {
    swatch(rgb).setFill()
    NSBezierPath(ovalIn: NSRect(x: x - r, y: y - r, width: 2 * r, height: 2 * r)).fill()
}
func volume(_ rgb: Int, _ x: Double, _ y: Double, _ w: Double, _ h: Double, _ r: Double) {
    swatch(rgb).setFill()
    NSBezierPath(roundedRect: NSRect(x: x, y: y, width: w, height: h), xRadius: r, yRadius: r).fill()
}
for (sz, retina) in [16, 32, 128, 256, 512].flatMap({ [($0, false), ($0, true)] }) {
    let s = sz * (retina ? 2 : 1)
    let img = NSBitmapImageRep(
        bitmapDataPlanes: nil, pixelsWide: s, pixelsHigh: s, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true,
        isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
    NSGraphicsContext.saveGraphicsState()
    let ctx = NSGraphicsContext(bitmapImageRep: img)!
    NSGraphicsContext.current = ctx
    ctx.cgContext.scaleBy(x: Double(s) / 128, y: Double(s) / 128)
    volume(0x184339, 6, 6, 116, 116, 28)
    circle(0xFFCF76, 86, 90, 10)
    shape(0x9B593E, [(17, 54), (63, 34), (111, 54), (111, 42), (64, 21), (17, 42)])
    shape(0xCA7850, [(64, 34), (111, 55), (111, 42), (64, 21)])
    shape(0x369998, [(17, 64), (63, 44), (111, 64), (111, 53), (64, 33), (17, 53)])
    shape(0x68C2BA, [(17, 64), (64, 85), (111, 64), (64, 43)])
    shape(0xF2C880, [(27, 65), (62, 81), (98, 66), (62, 51)])
    shape(0x8DAB59, [(27, 66), (63, 84), (90, 70), (62, 57)])
    circle(0x739B58, 37, 77, 9)
    circle(0xB5C96D, 42, 83, 8)
    shape(0xFFECCD, [(48, 65), (68, 65), (64, 90), (52, 90)])
    shape(0xEF6841, [(50, 74), (66, 74), (65, 81), (51, 81)])
    volume(0x834C37, 55, 64, 5, 9, 2)
    volume(0xFFDA74, 50, 90, 16, 9, 1)
    volume(0xB84630, 46, 87, 24, 4, 1)
    shape(0xF26B44, [(45, 98), (58, 109), (71, 98)])
    volume(0xFFEECB, 75, 48, 12, 3, 1.5)
    volume(0xDBF0CB, 87, 57, 9, 2.5, 1.25)
    ctx.flushGraphics()
    NSGraphicsContext.restoreGraphicsState()
    let name = "icon_\(sz)x\(sz)" + (retina ? "@2x" : "") + ".png"
    try img.representation(using: .png, properties: [:])!.write(
        to: URL(fileURLWithPath: CommandLine.arguments[1], isDirectory: true).appendingPathComponent(name))
}
