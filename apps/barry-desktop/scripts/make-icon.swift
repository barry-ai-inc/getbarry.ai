// Renders the Barry app icon (1024×1024 PNG): ink tile, paper "B", coral dot.
import Cocoa
let size = 1024.0
let img = NSImage(size: NSSize(width: size, height: size))
img.lockFocus()
let tile = NSRect(x: 100, y: 100, width: 824, height: 824)
let shadow = NSShadow(); shadow.shadowBlurRadius = 28; shadow.shadowOffset = NSSize(width: 0, height: -10)
shadow.shadowColor = NSColor(white: 0, alpha: 0.28); shadow.set()
NSColor(red: 0x22/255, green: 0x1F/255, blue: 0x1D/255, alpha: 1).setFill()
NSBezierPath(roundedRect: tile, xRadius: 186, yRadius: 186).fill()
NSShadow().set()
let font = NSFont.systemFont(ofSize: 560, weight: .semibold)
let attrs: [NSAttributedString.Key: Any] = [.font: font, .foregroundColor: NSColor(red: 0xF9/255, green: 0xF8/255, blue: 0xF4/255, alpha: 1)]
let s = NSAttributedString(string: "B", attributes: attrs)
let b = s.size()
s.draw(at: NSPoint(x: (size - b.width) / 2 - 30, y: (size - b.height) / 2 - 10))
NSColor(red: 0xFB/255, green: 0x5B/255, blue: 0x4E/255, alpha: 1).setFill()
NSBezierPath(ovalIn: NSRect(x: 668, y: 300, width: 116, height: 116)).fill()
img.unlockFocus()
let rep = NSBitmapImageRep(data: img.tiffRepresentation!)!
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: CommandLine.arguments[1]))
