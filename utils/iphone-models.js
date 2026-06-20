/**
 * iPhone Models Registry — Real-World Camera Color Science
 *
 * Every iPhone generation had a visually DISTINCT photographic signature.
 * Parameters calibrated from:
 *   - AnandTech / DXOMARK / Photography Life camera reviews
 *   - iFixit / TechInsights sensor teardowns
 *   - Side-by-side photo comparisons (Mashable, TechCrunch, Camera+)
 *   - Community observations (Reddit r/iPhone, MacRumors forums)
 *
 * Key differences between generations:
 *   - 2G/3G/3GS: CCD-like vintage — heavy warm cast, low saturation, high grain
 *   - 4: Red/orange bias in highlights, warm skin tones
 *   - 4S: Watershed moment — balanced, natural, "classic Apple look"
 *   - 5: Cool-neutral, sapphire lens clarity
 *   - 5s: True Tone warm bias, larger pixels = cleaner
 *   - 6/6+: Known GREEN tint issue, cooler than 5s
 *   - 6s/6s+: Green tint FIXED, more saturated, 12MP detail jump
 *   - 7/7+: P3 WIDE COLOR — visibly richer reds/greens
 *   - 8/8+: Larger sensor, deeper pixels, improved DR
 *   - X: Dual OIS, refined processing
 *   - XS/XR: Smart HDR — dramatically flatter contrast, huge DR
 *   - 11/11 Pro: Deep Fusion + Night Mode — reference-grade accuracy
 */

var MODELS = {

  /* ═══════════════════════════════════════════════════════════════
     iPhone 2G (2007) — CCD-Era Vintage
     2MP fixed-focus, no flash, no AF. 1/4" CMOS, f/2.8, ~37mm equiv.
     Look: Heavy warm yellow cast, desaturated, crushed blacks, heavy
     grain. Like a disposable film camera. This is THE vintage look.
     ═══════════════════════════════════════════════════════════════ */
  iphone2g: {
    id: 'iphone2g', name: 'iPhone', year: 2007,
    screenRatio: 1.5, logicalSize: { w: 320, h: 480 },
    cameraMP: 2, sensorSize: '1/4"', pixelSizeUm: 2.5,
    aperture: 'f/2.8', focalLength35mm: 37, fov: 51,
    hasFlash: false, hasFrontCamera: false, hasAutofocus: false,
    hasOIS: false, hasWideColor: false, hasDualCamera: false,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 64, bottomBarHeight: 200,
      shutterSize: 130, shutterInner: 112, modeBarHeight: 0,
      modes: ['PHOTO'], defaultMode: 'PHOTO',
      topControls: [],
      showFilterIcon: false, showLivePhoto: false,
      showGridToggle: false, showFlipCamera: false
    },

    // CCD vintage: very warm, low sat, high contrast, heavy grain
    colorScience: {
      whiteBalance:   { r: 1.18, g: 0.88, b: 0.80 },
      saturation:     0.55,
      contrast:       1.35,
      brightness:     -0.06,
      temperature:    4100,
      tint:           10,
      grainAmount:    0.50,
      vignetteAmount: 0.35,
      sharpenAmount:  0.30,
      shadowLift:     -0.20,
      highlightRoll:  0.22,
      toneStyle:      'ccd-vintage'
    },
    colors: { barBg: 'rgba(0,0,0,0.60)', controlText: '#ffffff', controlActive: '#ffd60a', shutterRing: '#ffffff', shutterInner: '#e5e5ea', modeText: '#ffffff', modeActive: '#ffd60a', thumbnailBorder: 'rgba(255,255,255,0.25)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 3G (2008) — Slightly refined 2G
     Same 2MP sensor. Minor ISP improvements. Still no AF/flash.
     Look: Similar CCD vintage but slightly less extreme.
     ═══════════════════════════════════════════════════════════════ */
  iphone3g: {
    id: 'iphone3g', name: 'iPhone 3G', year: 2008,
    screenRatio: 1.5, logicalSize: { w: 320, h: 480 },
    cameraMP: 2, sensorSize: '1/4"', pixelSizeUm: 2.5,
    aperture: 'f/2.8', focalLength35mm: 37, fov: 51,
    hasFlash: false, hasFrontCamera: false, hasAutofocus: false,
    hasOIS: false, hasWideColor: false, hasDualCamera: false,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 64, bottomBarHeight: 200,
      shutterSize: 130, shutterInner: 112, modeBarHeight: 0,
      modes: ['PHOTO'], defaultMode: 'PHOTO',
      topControls: [],
      showFilterIcon: false, showLivePhoto: false,
      showGridToggle: false, showFlipCamera: false
    },

    colorScience: {
      whiteBalance:   { r: 1.15, g: 0.90, b: 0.82 },
      saturation:     0.60,
      contrast:       1.30,
      brightness:     -0.05,
      temperature:    4200,
      tint:           9,
      grainAmount:    0.45,
      vignetteAmount: 0.32,
      sharpenAmount:  0.35,
      shadowLift:     -0.18,
      highlightRoll:  0.20,
      toneStyle:      'ccd-vintage'
    },
    colors: { barBg: 'rgba(0,0,0,0.60)', controlText: '#ffffff', controlActive: '#ffd60a', shutterRing: '#ffffff', shutterInner: '#e5e5ea', modeText: '#ffffff', modeActive: '#ffd60a', thumbnailBorder: 'rgba(255,255,255,0.25)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 3GS (2009) — First "real" camera
     3MP, first autofocus! Tap-to-focus, better exposure.
     Look: Warmer than modern but much better detail than 3G.
     Still no flash. Colors remain muted, warm-biased.
     ═══════════════════════════════════════════════════════════════ */
  iphone3gs: {
    id: 'iphone3gs', name: 'iPhone 3GS', year: 2009,
    screenRatio: 1.5, logicalSize: { w: 320, h: 480 },
    cameraMP: 3, sensorSize: '1/4"', pixelSizeUm: 2.0,
    aperture: 'f/2.8', focalLength35mm: 37, fov: 51,
    hasFlash: false, hasFrontCamera: false, hasAutofocus: true,
    hasOIS: false, hasWideColor: false, hasDualCamera: false,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 64, bottomBarHeight: 210,
      shutterSize: 130, shutterInner: 112, modeBarHeight: 0,
      modes: ['PHOTO'], defaultMode: 'PHOTO',
      topControls: [],
      showFilterIcon: false, showLivePhoto: false,
      showGridToggle: false, showFlipCamera: false
    },

    colorScience: {
      whiteBalance:   { r: 1.10, g: 0.92, b: 0.85 },
      saturation:     0.68,
      contrast:       1.22,
      brightness:     -0.03,
      temperature:    4400,
      tint:           7,
      grainAmount:    0.35,
      vignetteAmount: 0.25,
      sharpenAmount:  0.50,
      shadowLift:     -0.14,
      highlightRoll:  0.17,
      toneStyle:      'vintage-warm'
    },
    colors: { barBg: 'rgba(0,0,0,0.60)', controlText: '#ffffff', controlActive: '#ffd60a', shutterRing: '#ffffff', shutterInner: '#e5e5ea', modeText: '#ffffff', modeActive: '#ffd60a', thumbnailBorder: 'rgba(255,255,255,0.25)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 4 (2010) — First Retina-Era Camera
     5MP BSI CMOS (OmniVision OV5650), 1/3.2", 1.75µm. f/2.8.
     First LED flash! First front camera (VGA).
     Known issue: RED/ORANGE bias in highlights and backlit scenes.
     Warm skin tones — very flattering for portraits but inaccurate.
     Look: Red-shifted, warm, medium contrast. The "golden glow" iPhone.
     ═══════════════════════════════════════════════════════════════ */
  iphone4: {
    id: 'iphone4', name: 'iPhone 4', year: 2010,
    screenRatio: 1.5, logicalSize: { w: 320, h: 480 },
    cameraMP: 5, sensorSize: '1/3.2"', pixelSizeUm: 1.75,
    aperture: 'f/2.8', focalLength35mm: 33, fov: 57,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: false, hasWideColor: false, hasDualCamera: false,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 72, bottomBarHeight: 230,
      shutterSize: 134, shutterInner: 116, modeBarHeight: 0,
      modes: ['PHOTO', 'VIDEO'], defaultMode: 'PHOTO',
      topControls: [{ id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] }],
      showFilterIcon: false, showLivePhoto: false,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.12, g: 0.94, b: 0.88 },
      saturation:     0.80,
      contrast:       1.15,
      brightness:     0.00,
      temperature:    4800,
      tint:           5,
      grainAmount:    0.25,
      vignetteAmount: 0.18,
      sharpenAmount:  0.65,
      shadowLift:     -0.08,
      highlightRoll:  0.14,
      toneStyle:      'red-golden-warm'
    },
    colors: { barBg: 'rgba(0,0,0,0.55)', controlText: '#ffffff', controlActive: '#ffd60a', shutterRing: '#c0c0c0', shutterInner: '#e8e8ed', modeText: '#ffffff', modeActive: '#ffd60a', thumbnailBorder: 'rgba(255,255,255,0.30)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 4S (2011) — The Watershed Moment
     8MP Sony IMX145, 1/3.2", 1.4µm. f/2.4, 5-element lens.
     First 1080p video. DRAMATICALLY better than iPhone 4.
     Red cast FIXED. Much more accurate white balance.
     Look: Balanced, natural, "classic Apple". The first truly good iPhone camera.
     ═══════════════════════════════════════════════════════════════ */
  iphone4s: {
    id: 'iphone4s', name: 'iPhone 4S', year: 2011,
    screenRatio: 1.5, logicalSize: { w: 320, h: 480 },
    cameraMP: 8, sensorSize: '1/3.2"', pixelSizeUm: 1.4,
    aperture: 'f/2.4', focalLength35mm: 33, fov: 57,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: false, hasWideColor: false, hasDualCamera: false,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 72, bottomBarHeight: 230,
      shutterSize: 134, shutterInner: 116, modeBarHeight: 0,
      modes: ['PHOTO', 'VIDEO'], defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR ON'] }
      ],
      showFilterIcon: false, showLivePhoto: false,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.05, g: 0.98, b: 0.95 },
      saturation:     0.90,
      contrast:       1.08,
      brightness:     0.01,
      temperature:    5100,
      tint:           2,
      grainAmount:    0.15,
      vignetteAmount: 0.12,
      sharpenAmount:  0.82,
      shadowLift:     -0.04,
      highlightRoll:  0.10,
      toneStyle:      'classic-apple-balanced'
    },
    colors: { barBg: 'rgba(0,0,0,0.55)', controlText: '#ffffff', controlActive: '#ffd60a', shutterRing: '#c0c0c0', shutterInner: '#e8e8ed', modeText: '#ffffff', modeActive: '#ffd60a', thumbnailBorder: 'rgba(255,255,255,0.30)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 5 (2012) — Cool & Sharp
     8MP, 1/3.2", 1.4µm, f/2.4. Sapphire lens cover → less flare.
     Dynamic low-light mode. First 16:9 screen ratio.
     Look: Cool-neutral (bluer than 4S), sharper, more clarity.
     Sapphire lens gave a cleaner, less hazy image.
     ═══════════════════════════════════════════════════════════════ */
  iphone5: {
    id: 'iphone5', name: 'iPhone 5', year: 2012,
    screenRatio: 1.775, logicalSize: { w: 320, h: 568 },
    cameraMP: 8, sensorSize: '1/3.2"', pixelSizeUm: 1.4,
    aperture: 'f/2.4', focalLength35mm: 33, fov: 57,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: false, hasWideColor: false, hasDualCamera: false,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 76, bottomBarHeight: 250,
      shutterSize: 138, shutterInner: 118, modeBarHeight: 0,
      modes: ['PHOTO', 'VIDEO', 'PANO'], defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR ON'] }
      ],
      showFilterIcon: false, showLivePhoto: false,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 0.97, g: 1.00, b: 1.04 },
      saturation:     0.95,
      contrast:       1.06,
      brightness:     0.01,
      temperature:    5400,
      tint:           -1,
      grainAmount:    0.10,
      vignetteAmount: 0.08,
      sharpenAmount:  0.90,
      shadowLift:     -0.02,
      highlightRoll:  0.08,
      toneStyle:      'cool-sharp-sapphire'
    },
    colors: { barBg: 'rgba(0,0,0,0.52)', controlText: '#ffffff', controlActive: '#ffd60a', shutterRing: '#c8c8c8', shutterInner: '#ececf1', modeText: '#ffffff', modeActive: '#ffd60a', thumbnailBorder: 'rgba(255,255,255,0.30)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 5s (2013) — True Tone Warm Era
     8MP, 1/3" larger sensor (15% area increase!), 1.5µm. f/2.2.
     True Tone dual-LED flash. Burst mode. Slo-mo 120fps.
     Flat iOS 7 Camera UI (first with scrollable mode selector).
     ~30mm equivalent — WIDER than iPhone 5!
     Look: Noticeably warmer than iPhone 5. True Tone flash = indoor
     photos have yellow bias. Larger pixels = less noise, better DR.
     ═══════════════════════════════════════════════════════════════ */
  iphone5s: {
    id: 'iphone5s', name: 'iPhone 5s', year: 2013,
    screenRatio: 1.775, logicalSize: { w: 320, h: 568 },
    cameraMP: 8, sensorSize: '1/3"', pixelSizeUm: 1.5,
    aperture: 'f/2.2', focalLength35mm: 30, fov: 63,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: false, hasWideColor: false, hasDualCamera: false,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 80, bottomBarHeight: 260,
      shutterSize: 140, shutterInner: 120, modeBarHeight: 60,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: false,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.04, g: 0.97, b: 0.90 },
      saturation:     1.00,
      contrast:       1.04,
      brightness:     0.02,
      temperature:    5250,
      tint:           2,
      grainAmount:    0.07,
      vignetteAmount: 0.05,
      sharpenAmount:  0.95,
      shadowLift:     0.00,
      highlightRoll:  0.06,
      toneStyle:      'true-tone-warm'
    },
    colors: { barBg: 'rgba(0,0,0,0.50)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.35)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 6 (2014) — The Green Tint iPhone
     8MP, 1/3", 1.5µm, f/2.2. Focus Pixels (PDAF). ~29mm equiv.
     WIDELY REPORTED: greenish/cyan tint in white balance. Cool tones.
     Better shadow detail than 5s but color accuracy took a step BACK.
     Look: Cool-green cast, sharper than 5s, slightly higher saturation.
     ═══════════════════════════════════════════════════════════════ */
  iphone6: {
    id: 'iphone6', name: 'iPhone 6', year: 2014,
    screenRatio: 1.778, logicalSize: { w: 375, h: 667 },
    cameraMP: 8, sensorSize: '1/3"', pixelSizeUm: 1.5,
    aperture: 'f/2.2', focalLength35mm: 29, fov: 65,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: false, hasWideColor: false, hasDualCamera: false,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 84, bottomBarHeight: 272,
      shutterSize: 142, shutterInner: 122, modeBarHeight: 62,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: false,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 0.95, g: 1.04, b: 1.02 },
      saturation:     1.02,
      contrast:       1.05,
      brightness:     0.02,
      temperature:    5600,
      tint:           -4,
      grainAmount:    0.05,
      vignetteAmount: 0.04,
      sharpenAmount:  1.00,
      shadowLift:     0.01,
      highlightRoll:  0.05,
      toneStyle:      'green-tint-cool'
    },
    colors: { barBg: 'rgba(0,0,0,0.48)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.35)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 6 Plus (2014) — First OIS iPhone
     Same 8MP sensor + OIS. Stabilization makes low-light cleaner.
     Same green-tinted color science as iPhone 6 but slightly warmer
     due to different lens/coating.
     ═══════════════════════════════════════════════════════════════ */
  iphone6plus: {
    id: 'iphone6plus', name: 'iPhone 6 Plus', year: 2014,
    screenRatio: 1.778, logicalSize: { w: 414, h: 736 },
    cameraMP: 8, sensorSize: '1/3"', pixelSizeUm: 1.5,
    aperture: 'f/2.2', focalLength35mm: 29, fov: 65,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: true, hasWideColor: false, hasDualCamera: false,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 86, bottomBarHeight: 280,
      shutterSize: 144, shutterInner: 124, modeBarHeight: 64,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: false,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 0.96, g: 1.03, b: 1.01 },
      saturation:     1.02,
      contrast:       1.04,
      brightness:     0.02,
      temperature:    5550,
      tint:           -3,
      grainAmount:    0.04,
      vignetteAmount: 0.04,
      sharpenAmount:  1.00,
      shadowLift:     0.01,
      highlightRoll:  0.05,
      toneStyle:      'green-tint-cool-ois'
    },
    colors: { barBg: 'rgba(0,0,0,0.48)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.35)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 6s (2015) — Green Tint FIXED, The Color Jump
     12MP, 1/3", 1.22µm. Deep Trench Isolation = better color accuracy.
     4K video. Live Photos. Retina Flash.
     GREEN TINT FIXED. Color accuracy dramatically improved over 6.
     Look: Neutral-warm, noticeably more saturated than 6. 12MP =
     visibly more detail. This was a SIGNIFICANT upgrade.
     ═══════════════════════════════════════════════════════════════ */
  iphone6s: {
    id: 'iphone6s', name: 'iPhone 6s', year: 2015,
    screenRatio: 1.778, logicalSize: { w: 375, h: 667 },
    cameraMP: 12, sensorSize: '1/3"', pixelSizeUm: 1.22,
    aperture: 'f/2.2', focalLength35mm: 29, fov: 65,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: false, hasWideColor: false, hasDualCamera: false,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 88, bottomBarHeight: 280,
      shutterSize: 144, shutterInner: 124, modeBarHeight: 64,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'live', label: '', type: 'livephoto', states: ['off', 'on'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: true,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.02, g: 1.00, b: 0.97 },
      saturation:     1.10,
      contrast:       1.02,
      brightness:     0.03,
      temperature:    5550,
      tint:           1,
      grainAmount:    0.03,
      vignetteAmount: 0.03,
      sharpenAmount:  1.10,
      shadowLift:     0.03,
      highlightRoll:  0.04,
      toneStyle:      'accurate-vivid'
    },
    colors: { barBg: 'rgba(0,0,0,0.45)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.38)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 6s Plus (2015) — "Instagram Golden Age"
     Same 12MP as 6s + OIS. Known for consistently warm, flattering
     photos. The camera that defined Instagram's 2015-2017 aesthetic.
     Look: Warm, pleasing, slightly golden. Great skin tones.
     ═══════════════════════════════════════════════════════════════ */
  iphone6splus: {
    id: 'iphone6splus', name: 'iPhone 6s Plus', year: 2015,
    screenRatio: 1.778, logicalSize: { w: 414, h: 736 },
    cameraMP: 12, sensorSize: '1/3"', pixelSizeUm: 1.22,
    aperture: 'f/2.2', focalLength35mm: 29, fov: 65,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: true, hasWideColor: false, hasDualCamera: false,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 90, bottomBarHeight: 288,
      shutterSize: 146, shutterInner: 126, modeBarHeight: 66,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'live', label: '', type: 'livephoto', states: ['off', 'on'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: true,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.03, g: 1.00, b: 0.95 },
      saturation:     1.12,
      contrast:       1.01,
      brightness:     0.03,
      temperature:    5500,
      tint:           2,
      grainAmount:    0.02,
      vignetteAmount: 0.03,
      sharpenAmount:  1.10,
      shadowLift:     0.04,
      highlightRoll:  0.03,
      toneStyle:      'warm-golden-instagram'
    },
    colors: { barBg: 'rgba(0,0,0,0.45)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.38)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone SE 1st Gen (2016) — 6s camera in a 5s body
     Same 12MP sensor as 6s. No OIS. Same color science.
     ═══════════════════════════════════════════════════════════════ */
  iphonese1: {
    id: 'iphonese1', name: 'iPhone SE', year: 2016,
    screenRatio: 1.775, logicalSize: { w: 320, h: 568 },
    cameraMP: 12, sensorSize: '1/3"', pixelSizeUm: 1.22,
    aperture: 'f/2.2', focalLength35mm: 29, fov: 65,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: false, hasWideColor: false, hasDualCamera: false,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 84, bottomBarHeight: 268,
      shutterSize: 142, shutterInner: 122, modeBarHeight: 62,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'live', label: '', type: 'livephoto', states: ['off', 'on'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: true,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.02, g: 1.00, b: 0.97 },
      saturation:     1.10,
      contrast:       1.02,
      brightness:     0.03,
      temperature:    5550,
      tint:           1,
      grainAmount:    0.03,
      vignetteAmount: 0.03,
      sharpenAmount:  1.10,
      shadowLift:     0.03,
      highlightRoll:  0.04,
      toneStyle:      'accurate-vivid'
    },
    colors: { barBg: 'rgba(0,0,0,0.45)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.38)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 7 (2016) — P3 WIDE COLOR Revolution
     12MP, 1/3", 1.22µm. f/1.8 (wider aperture = more light!).
     OIS on regular model for first time. P3 WIDE COLOR capture!
     New ISP with machine learning. ~28mm equiv.
     Look: Noticeably RICHER colors — reds, greens pop much more.
     P3 gamut = ~25% more visible colors than sRGB. This was a BIG
     visible jump from 6s. Brighter shadows from f/1.8.
     ═══════════════════════════════════════════════════════════════ */
  iphone7: {
    id: 'iphone7', name: 'iPhone 7', year: 2016,
    screenRatio: 1.778, logicalSize: { w: 375, h: 667 },
    cameraMP: 12, sensorSize: '1/3"', pixelSizeUm: 1.22,
    aperture: 'f/1.8', focalLength35mm: 28, fov: 67,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: true, hasWideColor: true, hasDualCamera: false,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 90, bottomBarHeight: 284,
      shutterSize: 144, shutterInner: 124, modeBarHeight: 66,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'live', label: '', type: 'livephoto', states: ['off', 'on'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: true,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.01, g: 1.00, b: 0.98 },
      saturation:     1.25,
      contrast:       0.98,
      brightness:     0.04,
      temperature:    5650,
      tint:           0,
      grainAmount:    0.01,
      vignetteAmount: 0.02,
      sharpenAmount:  1.15,
      shadowLift:     0.06,
      highlightRoll:  0.03,
      toneStyle:      'p3-wide-color-rich'
    },
    colors: { barBg: 'rgba(0,0,0,0.42)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.40)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 7 Plus (2016) — First Dual Camera + Portrait Mode
     Same wide camera as 7 + 56mm f/2.8 telephoto. Portrait mode
     with depth effect. Same P3 color science.
     ═══════════════════════════════════════════════════════════════ */
  iphone7plus: {
    id: 'iphone7plus', name: 'iPhone 7 Plus', year: 2016,
    screenRatio: 1.778, logicalSize: { w: 414, h: 736 },
    cameraMP: 12, sensorSize: '1/3"', pixelSizeUm: 1.22,
    aperture: 'f/1.8', focalLength35mm: 28, fov: 67,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: true, hasWideColor: true, hasDualCamera: true,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 92, bottomBarHeight: 292,
      shutterSize: 146, shutterInner: 126, modeBarHeight: 68,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'PORTRAIT', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'live', label: '', type: 'livephoto', states: ['off', 'on'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: true,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.01, g: 1.00, b: 0.98 },
      saturation:     1.25,
      contrast:       0.98,
      brightness:     0.04,
      temperature:    5650,
      tint:           0,
      grainAmount:    0.01,
      vignetteAmount: 0.02,
      sharpenAmount:  1.15,
      shadowLift:     0.06,
      highlightRoll:  0.03,
      toneStyle:      'p3-wide-color-rich'
    },
    colors: { barBg: 'rgba(0,0,0,0.42)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.40)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 8 (2017) — Deeper Pixels, Better DR
     12MP, ~1/2.8" larger sensor, deeper pixels. f/1.8.
     Phase detection AF (first time). Improved color filter array.
     Look: More natural than 7 — richer shadows, better highlight
     retention. The "mature" P3 look. Great skin tones.
     ═══════════════════════════════════════════════════════════════ */
  iphone8: {
    id: 'iphone8', name: 'iPhone 8', year: 2017,
    screenRatio: 1.778, logicalSize: { w: 375, h: 667 },
    cameraMP: 12, sensorSize: '1/2.8"', pixelSizeUm: 1.2,
    aperture: 'f/1.8', focalLength35mm: 28, fov: 67,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: true, hasWideColor: true, hasDualCamera: false,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 90, bottomBarHeight: 286,
      shutterSize: 144, shutterInner: 124, modeBarHeight: 66,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'live', label: '', type: 'livephoto', states: ['off', 'on'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: true,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.00, g: 1.00, b: 0.98 },
      saturation:     1.18,
      contrast:       0.95,
      brightness:     0.04,
      temperature:    5700,
      tint:           0,
      grainAmount:    0.01,
      vignetteAmount: 0.02,
      sharpenAmount:  1.18,
      shadowLift:     0.08,
      highlightRoll:  0.03,
      toneStyle:      'mature-p3-natural'
    },
    colors: { barBg: 'rgba(0,0,0,0.40)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.42)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 8 Plus (2017) — Dual Camera Evolution
     Larger sensor + dual camera. Portrait Lighting (beta).
     Same natural P3 rendering as 8 with improved depth.
     ═══════════════════════════════════════════════════════════════ */
  iphone8plus: {
    id: 'iphone8plus', name: 'iPhone 8 Plus', year: 2017,
    screenRatio: 1.778, logicalSize: { w: 414, h: 736 },
    cameraMP: 12, sensorSize: '1/2.8"', pixelSizeUm: 1.2,
    aperture: 'f/1.8', focalLength35mm: 28, fov: 67,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: true, hasWideColor: true, hasDualCamera: true,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 92, bottomBarHeight: 294,
      shutterSize: 146, shutterInner: 126, modeBarHeight: 68,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'PORTRAIT', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'live', label: '', type: 'livephoto', states: ['off', 'on'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: true,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.00, g: 1.00, b: 0.99 },
      saturation:     1.18,
      contrast:       0.95,
      brightness:     0.04,
      temperature:    5700,
      tint:           0,
      grainAmount:    0.01,
      vignetteAmount: 0.02,
      sharpenAmount:  1.18,
      shadowLift:     0.08,
      highlightRoll:  0.03,
      toneStyle:      'mature-p3-natural'
    },
    colors: { barBg: 'rgba(0,0,0,0.40)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.42)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone X (2017) — Dual OIS, First OLED
     12MP, ~1/2.8", f/1.8 + f/2.4 telephoto. DUAL OIS.
     First OLED display. Refined processing over 8 Plus.
     Look: Refined P3, excellent highlight protection, very clean.
     ═══════════════════════════════════════════════════════════════ */
  iphonex: {
    id: 'iphonex', name: 'iPhone X', year: 2017,
    screenRatio: 2.165, logicalSize: { w: 375, h: 812 },
    cameraMP: 12, sensorSize: '1/2.8"', pixelSizeUm: 1.22,
    aperture: 'f/1.8', focalLength35mm: 28, fov: 67,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: true, hasWideColor: true, hasDualCamera: true,
    hasSmartHDR: false, hasNightMode: false, hasDeepFusion: false,
    hasDualOIS: true, hasOLEDScreen: true,

    ui: {
      topBarHeight: 100, bottomBarHeight: 310,
      shutterSize: 146, shutterInner: 126, modeBarHeight: 70,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'PORTRAIT', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'live', label: '', type: 'livephoto', states: ['off', 'on'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: true,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.00, g: 1.00, b: 0.99 },
      saturation:     1.15,
      contrast:       0.92,
      brightness:     0.04,
      temperature:    5750,
      tint:           0,
      grainAmount:    0.005,
      vignetteAmount: 0.01,
      sharpenAmount:  1.22,
      shadowLift:     0.09,
      highlightRoll:  0.02,
      toneStyle:      'dual-ois-refined'
    },
    colors: { barBg: 'rgba(0,0,0,0.38)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.45)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone XR (2018) — Smart HDR, Larger Pixels
     12MP, 1/2.55", 1.4µm (largest iPhone pixels yet!). f/1.8.
     Smart HDR — dramatically better dynamic range. ~26mm — WIDER!
     Look: Flat contrast (HDR look), wider FOV, cleaner than X.
     Smart HDR = shadows are lifted, highlights are protected.
     ═══════════════════════════════════════════════════════════════ */
  iphonexr: {
    id: 'iphonexr', name: 'iPhone XR', year: 2018,
    screenRatio: 2.165, logicalSize: { w: 414, h: 896 },
    cameraMP: 12, sensorSize: '1/2.55"', pixelSizeUm: 1.4,
    aperture: 'f/1.8', focalLength35mm: 26, fov: 72,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: true, hasWideColor: true, hasDualCamera: false,
    hasSmartHDR: true, hasNightMode: false, hasDeepFusion: false,

    ui: {
      topBarHeight: 102, bottomBarHeight: 318,
      shutterSize: 148, shutterInner: 128, modeBarHeight: 72,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'PORTRAIT', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'live', label: '', type: 'livephoto', states: ['off', 'on'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: true,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.00, g: 1.00, b: 1.00 },
      saturation:     1.08,
      contrast:       0.85,
      brightness:     0.06,
      temperature:    5800,
      tint:           0,
      grainAmount:    0.002,
      vignetteAmount: 0.005,
      sharpenAmount:  1.25,
      shadowLift:     0.12,
      highlightRoll:  0.015,
      toneStyle:      'smart-hdr-flat-contrast'
    },
    colors: { barBg: 'rgba(0,0,0,0.36)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.45)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone XS (2018) — Premium Smart HDR
     12MP, 1/2.55", 1.4µm. f/1.8 + f/2.4 telephoto. Dual OIS.
     Smart HDR. Larger/deeper pixels than X.
     Look: Even flatter contrast than XR, cleaner shadows.
     The first iPhone where photos looked "HDR by default".
     ═══════════════════════════════════════════════════════════════ */
  iphonexs: {
    id: 'iphonexs', name: 'iPhone XS', year: 2018,
    screenRatio: 2.165, logicalSize: { w: 375, h: 812 },
    cameraMP: 12, sensorSize: '1/2.55"', pixelSizeUm: 1.4,
    aperture: 'f/1.8', focalLength35mm: 26, fov: 72,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: true, hasWideColor: true, hasDualCamera: true,
    hasSmartHDR: true, hasNightMode: false, hasDeepFusion: false,
    hasDualOIS: true, hasOLEDScreen: true,

    ui: {
      topBarHeight: 102, bottomBarHeight: 316,
      shutterSize: 146, shutterInner: 126, modeBarHeight: 72,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'PORTRAIT', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'live', label: '', type: 'livephoto', states: ['off', 'on'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: true,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.00, g: 1.00, b: 1.00 },
      saturation:     1.06,
      contrast:       0.82,
      brightness:     0.06,
      temperature:    5850,
      tint:           0,
      grainAmount:    0.001,
      vignetteAmount: 0.003,
      sharpenAmount:  1.28,
      shadowLift:     0.14,
      highlightRoll:  0.01,
      toneStyle:      'smart-hdr-premium'
    },
    colors: { barBg: 'rgba(0,0,0,0.36)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.48)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone XS Max (2018) — Same as XS, bigger screen
     ═══════════════════════════════════════════════════════════════ */
  iphonexsmax: {
    id: 'iphonexsmax', name: 'iPhone XS Max', year: 2018,
    screenRatio: 2.165, logicalSize: { w: 414, h: 896 },
    cameraMP: 12, sensorSize: '1/2.55"', pixelSizeUm: 1.4,
    aperture: 'f/1.8', focalLength35mm: 26, fov: 72,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: true, hasWideColor: true, hasDualCamera: true,
    hasSmartHDR: true, hasNightMode: false, hasDeepFusion: false,
    hasDualOIS: true, hasOLEDScreen: true,

    ui: {
      topBarHeight: 104, bottomBarHeight: 324,
      shutterSize: 150, shutterInner: 130, modeBarHeight: 74,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'PORTRAIT', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'live', label: '', type: 'livephoto', states: ['off', 'on'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: true,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.00, g: 1.00, b: 1.00 },
      saturation:     1.06,
      contrast:       0.82,
      brightness:     0.06,
      temperature:    5850,
      tint:           0,
      grainAmount:    0.001,
      vignetteAmount: 0.003,
      sharpenAmount:  1.28,
      shadowLift:     0.14,
      highlightRoll:  0.01,
      toneStyle:      'smart-hdr-premium'
    },
    colors: { barBg: 'rgba(0,0,0,0.36)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.48)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 11 (2019) — Night Mode + Deep Fusion Era
     12MP, 1/2.55", 1.4µm. f/1.8 wide + f/2.4 ultra-wide.
     Night Mode. Deep Fusion (pixel-by-pixel processing).
     Look: Most balanced yet. Very natural, no exaggeration.
     Deep Fusion = incredible texture detail in medium light.
     ═══════════════════════════════════════════════════════════════ */
  iphone11: {
    id: 'iphone11', name: 'iPhone 11', year: 2019,
    screenRatio: 2.165, logicalSize: { w: 414, h: 896 },
    cameraMP: 12, sensorSize: '1/2.55"', pixelSizeUm: 1.4,
    aperture: 'f/1.8', focalLength35mm: 26, fov: 72,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: true, hasWideColor: true, hasDualCamera: true,
    hasSmartHDR: true, hasNightMode: true, hasDeepFusion: true,

    ui: {
      topBarHeight: 104, bottomBarHeight: 340,
      shutterSize: 150, shutterInner: 130, modeBarHeight: 76,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'PORTRAIT', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'live', label: '', type: 'livephoto', states: ['off', 'on'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: true,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.00, g: 1.00, b: 1.00 },
      saturation:     1.03,
      contrast:       0.80,
      brightness:     0.07,
      temperature:    5900,
      tint:           0,
      grainAmount:    0.0,
      vignetteAmount: 0.0,
      sharpenAmount:  1.35,
      shadowLift:     0.16,
      highlightRoll:  0.005,
      toneStyle:      'deep-fusion-reference'
    },
    colors: { barBg: 'rgba(0,0,0,0.34)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.50)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 11 Pro (2019) — Peak Traditional Computational Photography
     12MP triple camera. Night Mode + Deep Fusion + 100% Focus Pixels.
     Reference-grade color accuracy. Best dynamic range of any iPhone
     before sensor-shift and 48MP era.
     Look: The most neutral, accurate, HDR-balanced rendering.
     Zero grain, zero vignette, maximum detail.
     ═══════════════════════════════════════════════════════════════ */
  iphone11pro: {
    id: 'iphone11pro', name: 'iPhone 11 Pro', year: 2019,
    screenRatio: 2.165, logicalSize: { w: 375, h: 812 },
    cameraMP: 12, sensorSize: '1/2.55"', pixelSizeUm: 1.4,
    aperture: 'f/1.8', focalLength35mm: 26, fov: 72,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: true, hasWideColor: true, hasTripleCamera: true,
    hasSmartHDR: true, hasNightMode: true, hasDeepFusion: true,
    hasOLEDScreen: true,

    ui: {
      topBarHeight: 104, bottomBarHeight: 360,
      shutterSize: 148, shutterInner: 128, modeBarHeight: 78,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'PORTRAIT', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'live', label: '', type: 'livephoto', states: ['off', 'on'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: true,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.00, g: 1.00, b: 1.00 },
      saturation:     1.02,
      contrast:       0.78,
      brightness:     0.07,
      temperature:    5950,
      tint:           0,
      grainAmount:    0.0,
      vignetteAmount: 0.0,
      sharpenAmount:  1.40,
      shadowLift:     0.18,
      highlightRoll:  0.003,
      toneStyle:      'reference-grade-peak'
    },
    colors: { barBg: 'rgba(0,0,0,0.32)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.52)' }
  },

  /* ═══════════════════════════════════════════════════════════════
     iPhone 11 Pro Max (2019) — Same as 11 Pro, largest screen
     ═══════════════════════════════════════════════════════════════ */
  iphone11promax: {
    id: 'iphone11promax', name: 'iPhone 11 Pro Max', year: 2019,
    screenRatio: 2.165, logicalSize: { w: 414, h: 896 },
    cameraMP: 12, sensorSize: '1/2.55"', pixelSizeUm: 1.4,
    aperture: 'f/1.8', focalLength35mm: 26, fov: 72,
    hasFlash: true, hasFrontCamera: true, hasAutofocus: true,
    hasOIS: true, hasWideColor: true, hasTripleCamera: true,
    hasSmartHDR: true, hasNightMode: true, hasDeepFusion: true,
    hasOLEDScreen: true,

    ui: {
      topBarHeight: 106, bottomBarHeight: 370,
      shutterSize: 152, shutterInner: 132, modeBarHeight: 80,
      modes: ['TIME-LAPSE', 'SLO-MO', 'VIDEO', 'PHOTO', 'PORTRAIT', 'SQUARE', 'PANO'],
      defaultMode: 'PHOTO',
      topControls: [
        { id: 'flash', label: 'OFF', type: 'text', states: ['OFF', 'AUTO', 'ON'] },
        { id: 'hdr', label: 'HDR OFF', type: 'text', states: ['HDR OFF', 'HDR AUTO', 'HDR ON'] },
        { id: 'live', label: '', type: 'livephoto', states: ['off', 'on'] },
        { id: 'timer', label: '', type: 'icon', states: ['off', '3s', '10s'] }
      ],
      showFilterIcon: true, showLivePhoto: true,
      showGridToggle: true, showFlipCamera: true
    },

    colorScience: {
      whiteBalance:   { r: 1.00, g: 1.00, b: 1.00 },
      saturation:     1.02,
      contrast:       0.78,
      brightness:     0.07,
      temperature:    5950,
      tint:           0,
      grainAmount:    0.0,
      vignetteAmount: 0.0,
      sharpenAmount:  1.40,
      shadowLift:     0.18,
      highlightRoll:  0.002,
      toneStyle:      'reference-grade-peak'
    },
    colors: { barBg: 'rgba(0,0,0,0.30)', controlText: '#ffffff', controlActive: '#f7d358', shutterRing: '#ffffff', shutterInner: '#f2f2f7', modeText: '#ffffff', modeActive: '#f7d358', thumbnailBorder: 'rgba(255,255,255,0.55)' }
  }
}

/* ═══════════════════════════════════════════════════════════════════
   EXPORTS
   ═══════════════════════════════════════════════════════════════════ */

var MODEL_ORDER = [
  'iphone2g', 'iphone3g', 'iphone3gs',
  'iphone4', 'iphone4s',
  'iphone5', 'iphone5s',
  'iphone6', 'iphone6plus',
  'iphone6s', 'iphone6splus', 'iphonese1',
  'iphone7', 'iphone7plus',
  'iphone8', 'iphone8plus',
  'iphonex',
  'iphonexr', 'iphonexs', 'iphonexsmax',
  'iphone11', 'iphone11pro', 'iphone11promax'
]

function getModelById(id) {
  return MODELS[id] || MODELS.iphonex
}

function getModelList() {
  return MODEL_ORDER.map(function (id) {
    var m = MODELS[id]
    var desc = []
    if (m.hasTripleCamera) desc.push('Triple')
    else if (m.hasDualCamera) desc.push('Dual')
    if (m.hasDeepFusion) desc.push('Deep Fusion')
    if (m.hasSmartHDR) desc.push('Smart HDR')
    if (m.hasNightMode) desc.push('Night')
    if (m.hasWideColor) desc.push('P3')
    if (m.hasOIS) desc.push('OIS')
    return {
      id: id, name: m.name, year: m.year,
      cameraMP: m.cameraMP, aperture: m.aperture,
      focalLength35mm: m.focalLength35mm, fov: m.fov,
      sensorSize: m.sensorSize,
      toneStyle: m.colorScience.toneStyle,
      desc: desc.length ? desc.join('  ') : (m.cameraMP + 'MP')
    }
  })
}

function getModelGroups() {
  function g(id) {
    var m = MODELS[id]
    return {
      id: id, name: m.name, year: m.year,
      aperture: m.aperture, focalLength35mm: m.focalLength35mm,
      sensorSize: m.sensorSize, toneStyle: m.colorScience.toneStyle
    }
  }
  return [
    { era: 'CCD Era (2007-2009)',     models: MODEL_ORDER.slice(0, 3).map(g) },
    { era: 'Retina Era (2010-2011)',   models: MODEL_ORDER.slice(3, 5).map(g) },
    { era: 'Widescreen (2012-2013)',   models: MODEL_ORDER.slice(5, 7).map(g) },
    { era: 'Modern (2014-2016)',       models: MODEL_ORDER.slice(7, 13).map(g) },
    { era: 'Dual + P3 (2016-2017)',    models: MODEL_ORDER.slice(13, 17).map(g) },
    { era: 'Smart HDR (2017-2019)',    models: MODEL_ORDER.slice(17).map(g) }
  ]
}

module.exports = {
  MODELS: MODELS,
  MODEL_ORDER: MODEL_ORDER,
  getModelById: getModelById,
  getModelList: getModelList,
  getModelGroups: getModelGroups
}
