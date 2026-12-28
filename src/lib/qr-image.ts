import qr from 'qr.js'

const MODULE_PX = 8
const HEADER_BYTES = 62

/**
 * Encodes a value as a QR code and returns it as a 1-bit black/white BMP data
 * URI. A bitmap is used instead of SVG because mobile browsers in dark mode
 * recolour SVG fills, which turns a printed QR code grey.
 */
export function buildQrImage(value: string): string {
  const { modules } = qr(value, { errorCorrectLevel: qr.ErrorCorrectLevel.L })
  const count = modules.length
  const px = count * MODULE_PX
  // BMP rows are padded to 4 bytes.
  const stride = Math.ceil(px / 32) * 4
  const bytes = new Uint8Array(HEADER_BYTES + stride * px)
  const view = new DataView(bytes.buffer)

  bytes[0] = 0x42 // "B"
  bytes[1] = 0x4d // "M"
  view.setUint32(2, bytes.length, true)
  view.setUint32(10, HEADER_BYTES, true)
  view.setUint32(14, 40, true) // info header size
  view.setInt32(18, px, true)
  view.setInt32(22, -px, true) // negative height: rows run top to bottom
  view.setUint16(26, 1, true) // colour planes
  view.setUint16(28, 1, true) // bits per pixel
  view.setUint32(34, stride * px, true)
  view.setUint32(46, 2, true) // palette size
  view.setUint32(54, 0x00ffffff, true) // 0 = white
  view.setUint32(58, 0x00000000, true) // 1 = black

  for (let y = 0; y < px; y++) {
    const row = modules[Math.floor(y / MODULE_PX)]
    // One module is 8px wide, which is exactly one byte at 1 bit per pixel.
    for (let col = 0; col < count; col++) {
      if (row[col]) bytes[HEADER_BYTES + y * stride + col] = 0xff
    }
  }

  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return `data:image/bmp;base64,${btoa(binary)}`
}
