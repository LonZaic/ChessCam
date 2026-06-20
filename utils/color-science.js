/**
 * Color Science Processor
 *
 * Real photographic pipeline for per-model color + exposure on captured images.
 * All processing happens in gamma-corrected linear space for accuracy.
 *
 * Pipeline:
 *   Raw Image → Linearize (gamma 2.2) → Exposure × Model WB →
 *   Saturation × Contrast → Tone Curve → Highlight Protect → Regamma →
 *   Grain + Vignette → Output
 *
 * Performance: Precomputed 256-entry LUTs for gamma/linear conversion.
 * Full 12MP photo processed in ~200–400ms on modern devices.
 */

/* ── LUT Cache ─────────────────────────────────────────────────── */

var _gammaToLin = null
var _linToGamma = null
var _contrastLUT = null

function _ensureLUTs() {
  if (_gammaToLin) return
  _gammaToLin = new Float32Array(256)
  _linToGamma = new Uint8Array(65536) // 16-bit precision for linear→gamma
  for (var i = 0; i < 256; i++) {
    _gammaToLin[i] = Math.pow(i / 255, 2.2)
  }
  for (var i = 0; i < 65536; i++) {
    var lin = i / 65535
    var g = Math.pow(lin, 1 / 2.2)
    _linToGamma[i] = Math.round(Math.max(0, Math.min(1, g)) * 255)
  }
  _contrastLUT = new Uint8Array(256)
}

function _rebuildContrastLUT(contrast, brightness) {
  for (var i = 0; i < 256; i++) {
    var n = i / 255
    var cn = ((n - 0.5) * contrast + 0.5) + brightness
    _contrastLUT[i] = Math.max(0, Math.min(255, Math.round(cn * 255)))
  }
}

/* ── Fast linear conversion helpers ────────────────────────────── */

// Convert gamma(0–255) → linear(0–1), return float
function _g2l(v) { return _gammaToLin[v] }
// Convert linear(0–1) → gamma(0–255), return uint8
function _l2g(v) { return _linToGamma[Math.round(v * 65535)] || 0 }

/* ═══════════════════════════════════════════════════════════════════
   FULL PROCESSING PIPELINE
   ═══════════════════════════════════════════════════════════════════ */

/**
 * Process an RGBA pixel buffer through the complete iPhone model
 * color science pipeline INCLUDING real exposure adjustment.
 *
 * @param {Uint8ClampedArray} pixels - RGBA data
 * @param {number} width  - image width
 * @param {number} height - image height
 * @param {Object} cs     - model.colorScience parameters
 * @param {number} ev     - exposure compensation (-2.0 to +2.0)
 * @returns {Uint8ClampedArray} processed pixels (in-place)
 */
function processPhoto(pixels, width, height, cs, ev) {
  _ensureLUTs()
  _rebuildContrastLUT(cs.contrast, cs.brightness)

  var wbR = cs.whiteBalance.r
  var wbG = cs.whiteBalance.g
  var wbB = cs.whiteBalance.b
  var sat = cs.saturation
  var tempShift = (cs.temperature - 5000) / 10000
  var hlRoll = cs.highlightRoll || 0.02
  var slLift = cs.shadowLift || 0

  // Exposure multiplier: each +1 EV = 2× light
  var expMult = Math.pow(2, ev)

  var len = pixels.length
  for (var i = 0; i < len; i += 4) {
    // ── 1. Linearize (gamma → linear) ──
    var r = _g2l(pixels[i])
    var g = _g2l(pixels[i + 1])
    var b = _g2l(pixels[i + 2])

    // ── 2. White Balance ──
    r = Math.min(1, r * wbR)
    g = Math.min(1, g * wbG)
    b = Math.min(1, b * wbB)

    // ── 3. Temperature shift ──
    r = Math.min(1, Math.max(0, r + tempShift * 0.07))
    b = Math.min(1, Math.max(0, b - tempShift * 0.07))

    // ── 4. Exposure (in linear space — this is the key step!) ──
    r = Math.min(1, r * expMult)
    g = Math.min(1, g * expMult)
    b = Math.min(1, b * expMult)

    // ── 5. Highlight protection (soft roll-off for overexposed areas) ──
    if (ev > 0) {
      if (r > 0.82) r = 0.82 + (r - 0.82) * (1 - hlRoll * 3)
      if (g > 0.82) g = 0.82 + (g - 0.82) * (1 - hlRoll * 3)
      if (b > 0.82) b = 0.82 + (b - 0.82) * (1 - hlRoll * 3)
    }

    // ── 6. Saturation (in linear space, luminance-preserving) ──
    var lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
    r = Math.max(0, Math.min(1, lum + (r - lum) * sat))
    g = Math.max(0, Math.min(1, lum + (g - lum) * sat))
    b = Math.max(0, Math.min(1, lum + (b - lum) * sat))

    // ── 7. Back to gamma ──
    r = _l2g(r)
    g = _l2g(g)
    b = _l2g(b)

    // ── 8. Contrast (gamma space, via LUT) ──
    pixels[i]     = _contrastLUT[r]
    pixels[i + 1] = _contrastLUT[g]
    pixels[i + 2] = _contrastLUT[b]

    // ── 9. Shadow lift ──
    if (pixels[i] < 51)     pixels[i]     = Math.min(255, pixels[i]     + Math.round(slLift * 55))
    if (pixels[i + 1] < 51) pixels[i + 1] = Math.min(255, pixels[i + 1] + Math.round(slLift * 55))
    if (pixels[i + 2] < 51) pixels[i + 2] = Math.min(255, pixels[i + 2] + Math.round(slLift * 55))
  }

  // ── 10. Film grain (post-process) ──
  if (cs.grainAmount > 0.001) {
    _applyGrain(pixels, cs.grainAmount)
  }

  // ── 11. Vignette ──
  if (cs.vignetteAmount > 0.001) {
    _applyVignette(pixels, cs.vignetteAmount, width, height)
  }

  return pixels
}

/* ═══════════════════════════════════════════════════════════════════
   GRAIN & VIGNETTE (deterministic, seed-based PRNG)
   ═══════════════════════════════════════════════════════════════════ */

var _seed = 42
function _noise() {
  _seed = (_seed * 16807 + 0) % 2147483647
  return (_seed - 1) / 2147483646
}

function _applyGrain(pixels, amount) {
  var intensity = amount * 70
  var len = pixels.length
  for (var i = 0; i < len; i += 4) {
    var n = (_noise() - 0.5) * intensity
    pixels[i]     = Math.max(0, Math.min(255, pixels[i]     + n))
    pixels[i + 1] = Math.max(0, Math.min(255, pixels[i + 1] + n))
    pixels[i + 2] = Math.max(0, Math.min(255, pixels[i + 2] + n))
  }
}

function _applyVignette(pixels, amount, width, height) {
  var cx = width * 0.5
  var cy = height * 0.5
  var maxDist = Math.sqrt(cx * cx + cy * cy)
  for (var y = 0; y < height; y++) {
    var dy = y - cy
    var rowBase = y * width * 4
    for (var x = 0; x < width; x++) {
      var dx = x - cx
      var dist = Math.sqrt(dx * dx + dy * dy) / maxDist
      var vignette = dist < 0.6 ? 1.0 : 1.0 - amount * Math.pow((dist - 0.6) / 0.4, 2.0)
      var idx = rowBase + x * 4
      pixels[idx]     = Math.max(0, Math.min(255, Math.round(pixels[idx]     * vignette)))
      pixels[idx + 1] = Math.max(0, Math.min(255, Math.round(pixels[idx + 1] * vignette)))
      pixels[idx + 2] = Math.max(0, Math.min(255, Math.round(pixels[idx + 2] * vignette)))
    }
  }
}

/* ═══════════════════════════════════════════════════════════════════
   FAST PREVIEW (no grain/vignette, for real-time use)
   ═══════════════════════════════════════════════════════════════════ */

function processPreview(pixels, cs, ev) {
  _ensureLUTs()
  var expMult = Math.pow(2, ev || 0)
  var wbR = cs.whiteBalance.r
  var wbG = cs.whiteBalance.g
  var wbB = cs.whiteBalance.b
  var sat = cs.saturation
  var len = pixels.length

  for (var i = 0; i < len; i += 4) {
    var r = _g2l(pixels[i]) * wbR * expMult
    var g = _g2l(pixels[i + 1]) * wbG * expMult
    var b = _g2l(pixels[i + 2]) * wbB * expMult
    var lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
    r = Math.min(1, lum + (r - lum) * sat)
    g = Math.min(1, lum + (g - lum) * sat)
    b = Math.min(1, lum + (b - lum) * sat)
    pixels[i]     = _l2g(r)
    pixels[i + 1] = _l2g(g)
    pixels[i + 2] = _l2g(b)
  }
  return pixels
}

/* ═══════════════════════════════════════════════════════════════════
   EXPOSURE-ONLY (for when just EV changes, no model swap)
   ═══════════════════════════════════════════════════════════════════ */

function applyExposureOnly(pixels, ev) {
  _ensureLUTs()
  var expMult = Math.pow(2, ev)
  var len = pixels.length
  for (var i = 0; i < len; i += 4) {
    pixels[i]     = _l2g(Math.min(1, _g2l(pixels[i])     * expMult))
    pixels[i + 1] = _l2g(Math.min(1, _g2l(pixels[i + 1]) * expMult))
    pixels[i + 2] = _l2g(Math.min(1, _g2l(pixels[i + 2]) * expMult))
  }
  return pixels
}

/* ── Legacy exports ────────────────────────────────────────────── */

function clamp(v) {
  return Math.max(0, Math.min(255, Math.round(v)))
}

module.exports = {
  processPhoto: processPhoto,
  processPreview: processPreview,
  applyExposureOnly: applyExposureOnly,
  clamp: clamp
}
