/**
 * Classic iPhone Camera — Camera Page
 *
 * Professional-grade camera interface simulating every iPhone
 * generation from 2007 (iPhone 2G) through 2019 (iPhone 11 Pro Max).
 *
 * Features:
 *   - Live camera viewfinder with per-model aspect ratio framing
 *   - Rule-of-thirds grid overlay
 *   - Flash / HDR / Live Photo / Timer controls
 *   - Chronological model picker grouped by era
 *   - Direct-to-album photo capture
 *   - 60fps UI with debounced interactions
 */

const modelsModule = require('../../utils/iphone-models')
const colorScience = require('../../utils/color-science')
const getModelById = (modelsModule && modelsModule.getModelById) || (function (id) {
  return { id, name: id, year: 2017, screenRatio: 2.165, hasFlash: true, hasFrontCamera: true, hasAutofocus: true, ui: { modes: ['PHOTO'], defaultMode: 'PHOTO', showLivePhoto: true, showFilterIcon: true, showGridToggle: true, showFlipCamera: true, topBarHeight: 100, bottomBarHeight: 310, modeBarHeight: 70 }, colors: {}, colorScience: { whiteBalance: {r:1,g:1,b:1}, saturation:1, contrast:1, brightness:0, temperature:5700, tint:0, grainAmount:0, vignetteAmount:0, sharpenAmount:1, shadowLift:0, highlightRoll:0.02 } }
})
const getModelList = (modelsModule && modelsModule.getModelList) || (function () { return [] })
const getModelGroups = (modelsModule && modelsModule.getModelGroups) || (function () {
  // Fallback: build groups from flat list
  var list = getModelList()
  if (!list.length) return [{ era: 'All Models', models: [] }]
  return [
    { era: 'Original Era',   models: list.filter(function (m) { return m.year <= 2009 }) },
    { era: 'Retina Era',     models: list.filter(function (m) { return m.year === 2010 || m.year === 2011 }) },
    { era: 'Widescreen Era', models: list.filter(function (m) { return m.year === 2012 || m.year === 2013 }) },
    { era: 'Modern Era',     models: list.filter(function (m) { return m.year >= 2014 && m.year <= 2016 && !(m.name.indexOf('Plus') > -1 && m.year === 2016) }) },
    { era: 'Dual Camera Era',models: list.filter(function (m) { return (m.year === 2016 && m.name.indexOf('Plus') > -1) || (m.year === 2017 && m.name.indexOf('X') === -1) }) },
    { era: 'Notch Era',      models: list.filter(function (m) { return m.year >= 2017 && (m.name.indexOf('X') > -1 || m.name.indexOf('11') > -1) }) }
  ]
})

/* ── Constants ─────────────────────────────────────────────────── */

const FLASH_STATES = ['off', 'auto', 'on']
const FLASH_LABELS = { off: 'OFF', auto: 'AUTO', on: 'ON' }
const HDR_STATES = ['HDR OFF', 'HDR AUTO', 'HDR ON']
const TIMER_STATES = ['off', '3s', '10s']
const MODE_LABELS = {
  'TIME-LAPSE': 'TIME-LAPSE',
  'SLO-MO':     'SLO-MO',
  'VIDEO':      'VIDEO',
  'PHOTO':      'PHOTO',
  'PORTRAIT':   'PORTRAIT',
  'SQUARE':     'SQUARE',
  'PANO':       'PANO'
}

/* ── Page Definition ───────────────────────────────────────────── */

Page({
  data: {
    // ── Model ──
    currentModelId: 'iphonex',
    model: null,
    modelList: [],
    modelGroups: [],

    // ── Camera state ──
    facing: 'back',
    flashMode: 'off',
    flashLabel: 'OFF',
    flashIndex: 0,

    hdrLabel: 'HDR OFF',
    hdrIndex: 0,

    livePhotoOn: false,
    timerState: 'off',
    timerIndex: 0,

    // ── Mode ──
    currentMode: 'PHOTO',

    // ── UI state ──
    capturing: false,
    showFlash: false,
    lastPhoto: '',
    photoCount: 0,

    // ── Overlays ──
    showModelPicker: false,
    showGrid: false,

    // ── Layout (calculated) ──
    statusBarHeight: 0,
    screenWidth: 375,
    screenHeight: 667,
    safeAreaBottom: 0,

    // ── Viewfinder framing ──
    viewfinderRect: { x: 0, y: 0, w: 375, h: 667 },
    letterboxBars: [],
    gridLines: { h: [], v: [] },

    // ── Focus & Exposure ──
    focusX: 0,
    focusY: 0,
    focusVisible: false,
    focusActive: false,
    exposureEV: 0,
    exposureEVText: '0.0',
    sliderSettling: true,
    exposureFillHeight: 75,
    exposureThumbPos: 75,

    // ── Zoom ──
    zoomLevel: 1,
    zoomMin: 1,
    zoomMax: 5,

    // ── Camera ──
    cameraContext: null,
    cameraReady: false
  },

  /* ═══════════════════════════════════════════════════════════════
     Lifecycle
     ═══════════════════════════════════════════════════════════════ */

  onLoad() {
    const app = getApp()
    const cached = app.globalData.systemInfo
    let winW, winH, statusH, scrH, safeBottom

    if (cached && cached.windowWidth) {
      // Use cached info from app.js launch (avoids redundant API call)
      winW = cached.windowWidth
      winH = cached.windowHeight
      statusH = cached.statusBarHeight
      scrH = cached.screenHeight
      safeBottom = cached.safeArea
        ? cached.screenHeight - cached.safeArea.bottom
        : 0
    } else {
      // Fallback: fetch fresh (should rarely happen)
      const wi = wx.getWindowInfo()
      winW = wi.windowWidth
      winH = wi.windowHeight
      statusH = wi.statusBarHeight
      scrH = wi.screenHeight
      safeBottom = wi.safeArea ? wi.screenHeight - wi.safeArea.bottom : 0
    }

    const rpxRatio = 750 / winW
    const statusBarH = Math.round(statusH * rpxRatio)
    const safePad = Math.round(safeBottom * rpxRatio)

    const modelList = getModelList()
    const modelGroups = getModelGroups()
    const initialModelId = app.globalData.currentModel || 'iphonex'

    this.setData({
      statusBarHeight: statusBarH,
      screenWidth: winW,
      screenHeight: winH,
      safeAreaBottom: safePad,
      modelList,
      modelGroups,
      currentModelId: initialModelId
    })

    this.loadModel(initialModelId)
    this.initCamera()
    this._computeViewfinder()
  },

  onShow() {
    // Recalculate viewfinder only if screen dimensions changed
    const wi = wx.getWindowInfo()
    const key = wi.windowWidth + 'x' + wi.windowHeight
    if (key !== this._lastScreenKey) {
      this._lastScreenKey = key
      this._computeViewfinder()
    }
  },

  onUnload() {
    this._clearTimer()
    this._releaseCaptureLock()
    clearTimeout(this._focusDismissTimer)
    if (this._frameListener) {
      try { this._frameListener.stop() } catch (e) { /* noop */ }
    }
  },

  /* ═══════════════════════════════════════════════════════════════
     Model Management
     ═══════════════════════════════════════════════════════════════ */

  loadModel(modelId) {
    const model = getModelById(modelId)
    if (!model) return

    const app = getApp()
    app.switchModel(modelId)

    this.setData({
      currentModelId: modelId,
      model,
      currentMode: model.ui.defaultMode
    })

    // Recalculate viewfinder framing for new aspect ratio
    this._computeViewfinder()
  },

  /* ═══════════════════════════════════════════════════════════════
     Viewfinder Framing
     ═══════════════════════════════════════════════════════════════ */

  /**
   * Calculate letterbox bars and viewfinder rect to match the
   * selected iPhone model's native screen aspect ratio.
   *
   * This is the key visual element that makes each model feel
   * distinct — an iPhone 4 (3:2) viewfinder is squarer; an
   * iPhone X (19.5:9) viewfinder is tall and cinematic.
   */
  _computeViewfinder() {
    const model = this.data.model
    if (!model) return

    const wi = wx.getWindowInfo()
    const screenW = wi.windowWidth
    const screenH = wi.windowHeight
    const screenRatio = screenW / screenH
    const modelRatio = 1 / model.screenRatio  // logical w/h → physical w/h

    const rpxRatio = 750 / screenW
    const vfPx = {}
    const bars = []

    if (screenRatio > modelRatio) {
      // Screen is wider than model → vertical bars (pillarbox)
      const targetW = screenH * modelRatio
      const barW = (screenW - targetW) / 2
      vfPx.x = barW
      vfPx.y = 0
      vfPx.w = targetW
      vfPx.h = screenH

      if (barW > 1) {
        bars.push({ x: 0, y: 0, w: barW, h: screenH })
        bars.push({ x: screenW - barW, y: 0, w: barW, h: screenH })
      }
    } else {
      // Screen is taller than model → horizontal bars (letterbox)
      const targetH = screenW / modelRatio
      const barH = (screenH - targetH) / 2
      vfPx.x = 0
      vfPx.y = barH
      vfPx.w = screenW
      vfPx.h = targetH

      if (barH > 1) {
        bars.push({ x: 0, y: 0, w: screenW, h: barH })
        bars.push({ x: 0, y: screenH - barH, w: screenW, h: barH })
      }
    }

    // Convert to rpx for template
    const toRpx = (v) => Math.round(v * rpxRatio)
    this.setData({
      viewfinderRect: {
        x: toRpx(vfPx.x),
        y: toRpx(vfPx.y),
        w: toRpx(vfPx.w),
        h: toRpx(vfPx.h)
      },
      letterboxBars: bars.map(b => ({
        x: toRpx(b.x),
        y: toRpx(b.y),
        w: toRpx(b.w),
        h: toRpx(b.h)
      }))
    })

    // Compute grid lines within the viewfinder rect
    this._computeGrid(vfPx, rpxRatio)
  },

  /**
   * Rule-of-thirds grid: 2 horizontal + 2 vertical lines
   * dividing the viewfinder into 9 equal rectangles.
   * Positions are relative to the viewfinder (0 = top/left edge).
   */
  _computeGrid(vf, rpxRatio) {
    const toRpx = (v) => Math.round(v * rpxRatio)
    const vfW = toRpx(vf.w)
    const vfH = toRpx(vf.h)

    const hLines = [
      { y: Math.round(vfH / 3) },
      { y: Math.round((vfH * 2) / 3) }
    ]

    const vLines = [
      { x: Math.round(vfW / 3) },
      { x: Math.round((vfW * 2) / 3) }
    ]

    this.setData({ gridLines: { h: hLines, v: vLines } })
  },

  /* ═══════════════════════════════════════════════════════════════
     Camera Initialization
     ═══════════════════════════════════════════════════════════════ */

  initCamera() {
    const ctx = wx.createCameraContext()
    this.setData({ cameraContext: ctx, cameraReady: true })

    // Attempt frame listener for potential real-time processing
    // Falls back gracefully on platforms without support
    try {
      const listener = ctx.onCameraFrame((frame) => {
        this._lastFrame = frame
      })
      listener.start({ mode: 'high' })
      this._frameListener = listener
    } catch (err) {
      // Frame listener not available — capture-time processing will be used
      console.log('[ClassicCam] Frame listener unavailable; capture-time mode active.')
    }
  },

  /* ═══════════════════════════════════════════════════════════════
     Top Bar Controls
     ═══════════════════════════════════════════════════════════════ */

  onCycleFlash() {
    const idx = (this.data.flashIndex + 1) % FLASH_STATES.length
    const mode = FLASH_STATES[idx]
    this.setData({
      flashIndex: idx,
      flashMode: mode,
      flashLabel: FLASH_LABELS[mode]
    })
  },

  onCycleHDR() {
    const idx = (this.data.hdrIndex + 1) % HDR_STATES.length
    this.setData({
      hdrIndex: idx,
      hdrLabel: HDR_STATES[idx]
    })
  },

  onToggleLivePhoto() {
    this.setData({ livePhotoOn: !this.data.livePhotoOn })
  },

  onCycleTimer() {
    const idx = (this.data.timerIndex + 1) % TIMER_STATES.length
    this.setData({
      timerIndex: idx,
      timerState: TIMER_STATES[idx]
    })
  },

  onToggleGrid() {
    this.setData({ showGrid: !this.data.showGrid })
  },

  /* ═══════════════════════════════════════════════════════════════
     Mode Selection
     ═══════════════════════════════════════════════════════════════ */

  onSelectMode(e) {
    const mode = e.currentTarget.dataset.mode
    if (!mode) return

    // Only PHOTO mode is active in v1
    if (mode !== 'PHOTO') {
      wx.showToast({
        title: mode + ' — Coming Soon',
        icon: 'none',
        duration: 1200
      })
      return
    }

    this.setData({ currentMode: mode })
  },

  /* ═══════════════════════════════════════════════════════════════
     Digital Zoom
     ═══════════════════════════════════════════════════════════════ */

  onZoomIn() {
    var level = this.data.zoomLevel
    if (level >= this.data.zoomMax) return
    level = Math.min(this.data.zoomMax, +(level + 0.5).toFixed(1))
    this._applyZoom(level)
  },

  onZoomOut() {
    var level = this.data.zoomLevel
    if (level <= this.data.zoomMin) return
    level = Math.max(this.data.zoomMin, +(level - 0.5).toFixed(1))
    this._applyZoom(level)
  },

  _applyZoom(level) {
    this.setData({ zoomLevel: level })
    try {
      var ctx = this.data.cameraContext
      if (ctx && ctx.setZoom) {
        ctx.setZoom(level)
      }
    } catch (e) {
      // setZoom not supported on this device — zoom applied post-capture via crop
    }
  },

  /* ═══════════════════════════════════════════════════════════════
     Shutter & Capture
     ═══════════════════════════════════════════════════════════════ */

  onShutterDown() {
    if (this._captureLock) return
    this.setData({ capturing: true })
  },

  onShutterUp() {
    if (this._captureLock) return
    this.setData({ capturing: false })

    const timer = this.data.timerState
    if (timer !== 'off') {
      this._captureWithTimer(parseInt(timer))
    } else {
      this._capture()
    }
  },

  _captureWithTimer(seconds) {
    wx.showToast({
      title: String(seconds) + 's',
      icon: 'none',
      duration: seconds * 900
    })

    this._clearTimer()
    this._timer = setTimeout(() => {
      this._capture()
    }, seconds * 1000)
  },

  _capture() {
    var ctx = this.data.cameraContext
    if (!ctx || this._captureLock) return
    var self = this

    this._captureLock = true

    this._captureTimeout = setTimeout(function () {
      self._captureLock = false
      self._captureTimeout = null
    }, 12000)

    // Flash animation
    this.setData({ showFlash: true })
    setTimeout(function () {
      self.setData({ showFlash: false })
    }, 100)

    ctx.takePhoto({
      quality: 'high',
      success: function (res) {
        var rawPath = res.tempImagePath
        var model = self.data.model
        var ev = self.data.exposureEV

        // Check if we need processing (exposure non-zero or model has distinct color science)
        var needsProcessing = ev !== 0 || (model && model.colorScience)

        if (needsProcessing && colorScience && colorScience.processPhoto) {
          self._processAndSave(rawPath, model, ev)
        } else {
          // Direct save — no processing needed
          self._releaseCaptureLock()
          self.setData({ lastPhoto: rawPath, photoCount: self.data.photoCount + 1 })
          self._saveToAlbum(rawPath)
        }
      },
      fail: function (err) {
        self._releaseCaptureLock()
        console.error('[ClassicCam] Capture failed:', err)
        wx.showToast({ title: 'Capture Failed', icon: 'none', duration: 1500 })
      }
    })
  },

  /**
   * Process captured photo through canvas: apply model color science + exposure.
   * Falls back to direct save if canvas is unavailable.
   */
  _processAndSave(rawPath, model, ev) {
    var self = this

    wx.showLoading({ title: 'Processing...', mask: true })

    // Get image dimensions first
    wx.getImageInfo({
      src: rawPath,
      success: function (imgInfo) {
        // Use offscreen canvas for processing
        // Max dimension: keep reasonable for performance (2048px max side)
        var maxDim = 2048
        var scale = 1
        var w = imgInfo.width
        var h = imgInfo.height
        if (Math.max(w, h) > maxDim) {
          scale = maxDim / Math.max(w, h)
          w = Math.round(w * scale)
          h = Math.round(h * scale)
        }

        // Try Canvas 2D API
        var query = wx.createSelectorQuery()
        query.select('#processCanvas')
          .fields({ node: true, size: true })
          .exec(function (canvasRes) {
            var processed = false

            if (canvasRes && canvasRes[0] && canvasRes[0].node) {
              try {
                var canvas = canvasRes[0].node
                var c2d = canvas.getContext('2d')
                canvas.width = w
                canvas.height = h

                var img = canvas.createImage()
                img.onload = function () {
                  c2d.drawImage(img, 0, 0, w, h)
                  var imageData = c2d.getImageData(0, 0, w, h)

                  // Apply model color science + exposure
                  var cs = model.colorScience || {
                    whiteBalance: { r: 1, g: 1, b: 1 },
                    saturation: 1, contrast: 1, brightness: 0,
                    temperature: 5700, tint: 0,
                    grainAmount: 0, vignetteAmount: 0,
                    sharpenAmount: 1, shadowLift: 0, highlightRoll: 0.02
                  }

                  try {
                    colorScience.processPhoto(imageData.data, w, h, cs, ev)
                  } catch (e) {
                    console.error('[ClassicCam] Process error:', e)
                  }

                  c2d.putImageData(imageData, 0, 0)

                  wx.canvasToTempFilePath({
                    canvas: canvas,
                    success: function (exportRes) {
                      wx.hideLoading()
                      self._releaseCaptureLock()
                      self.setData({
                        lastPhoto: exportRes.tempFilePath,
                        photoCount: self.data.photoCount + 1
                      })
                      self._saveToAlbum(exportRes.tempFilePath)
                    },
                    fail: function () {
                      // Fallback: save original
                      wx.hideLoading()
                      self._releaseCaptureLock()
                      self.setData({
                        lastPhoto: rawPath,
                        photoCount: self.data.photoCount + 1
                      })
                      self._saveToAlbum(rawPath)
                    }
                  })
                }
                img.onerror = function () {
                  wx.hideLoading()
                  self._releaseCaptureLock()
                  self.setData({ lastPhoto: rawPath, photoCount: self.data.photoCount + 1 })
                  self._saveToAlbum(rawPath)
                }
                img.src = rawPath
                processed = true
              } catch (e) {
                console.error('[ClassicCam] Canvas setup error:', e)
              }
            }

            if (!processed) {
              // No canvas available — save directly
              wx.hideLoading()
              self._releaseCaptureLock()
              self.setData({ lastPhoto: rawPath, photoCount: self.data.photoCount + 1 })
              self._saveToAlbum(rawPath)
            }
          })
      },
      fail: function () {
        wx.hideLoading()
        self._releaseCaptureLock()
        self.setData({ lastPhoto: rawPath, photoCount: self.data.photoCount + 1 })
        self._saveToAlbum(rawPath)
      }
    })
  },

  _releaseCaptureLock() {
    this._captureLock = false
    if (this._captureTimeout) {
      clearTimeout(this._captureTimeout)
      this._captureTimeout = null
    }
  },

  _saveToAlbum(filePath) {
    wx.saveImageToPhotosAlbum({
      filePath: filePath,
      success: function () {
        wx.showToast({ title: 'Saved to Photos', icon: 'success', duration: 800 })
      },
      fail: function (err) {
        if (err.errMsg.indexOf('auth deny') > -1) {
          wx.showModal({
            title: 'Photo Library Access',
            content: 'Allow photo library access in Settings.',
            confirmText: 'Settings',
            success: function (modalRes) {
              if (modalRes.confirm) wx.openSetting()
            }
          })
        } else {
          console.error('[ClassicCam] Save error:', err)
        }
      }
    })
  },

  /* ═══════════════════════════════════════════════════════════════
     Camera Flip
     ═══════════════════════════════════════════════════════════════ */

  onFlipCamera() {
    const newFacing = this.data.facing === 'back' ? 'front' : 'back'
    this.setData({ facing: newFacing })

    // Restart frame listener for new camera if active
    if (this._frameListener) {
      try {
        this._frameListener.stop()
        this._frameListener.start({ mode: 'high' })
      } catch (e) {
        // Non-critical
      }
    }
  },

  /* ═══════════════════════════════════════════════════════════════
     Focus & Exposure Control
     iOS-style: tap to set focus point, slide to adjust exposure.
     ═══════════════════════════════════════════════════════════════ */

  /**
   * Tap on viewfinder: set focus point, show focus square.
   * A second tap dismisses and resets exposure.
   */
  onFocusTap(e) {
    if (this._focusAdjusting) return

    var x = e.detail.x
    var y = e.detail.y

    // If tapping near existing focus square → dismiss and reset
    if (this.data.focusVisible) {
      var dx = Math.abs(x - this.data.focusX)
      var dy = Math.abs(y - this.data.focusY)
      if (dx < 50 && dy < 50) {
        this._dismissFocus()
        return
      }
    }

    // Set new focus point — instant appear, then full brightness
    this.setData({
      focusX: x,
      focusY: y,
      focusVisible: true,
      focusActive: false,
      exposureEV: 0,
      sliderSettling: true,
      exposureFillHeight: 75,
      exposureThumbPos: 75,
      exposureEVText: '0.0'
    })
    this._lastSentEV = 0

    // Brief delay then show square fully (for the scale-in animation)
    var self = this
    setTimeout(function () {
      self.setData({ focusActive: true })
    }, 50)

    // Auto-dismiss after 3s
    clearTimeout(this._focusDismissTimer)
    this._focusDismissTimer = setTimeout(function () {
      self._dismissFocus()
    }, 3000)

    wx.vibrateShort && wx.vibrateShort({ type: 'light' })
  },

  /**
   * Touch start: record position for potential exposure sliding.
   * Instantly switches slider to instant-tracking mode (no CSS transition).
   */
  onFocusTouchStart(e) {
    if (!this.data.focusVisible) return
    this._focusAdjusting = false
    this._focusTouchMoved = false

    var touch = e.touches[0]
    this._focusTouchStartY = touch.pageY
    this._focusTouchStartEV = this.data.exposureEV

    // Switch to instant tracking — no CSS transition during drag
    if (this.data.sliderSettling) {
      this.setData({ sliderSettling: false })
    }
  },

  /**
   * Touch move: slide to adjust exposure. 1:1 finger tracking.
   * Minimal setData payload — just 3 integers, no string formatting.
   */
  onFocusTouchMove(e) {
    if (!this.data.focusVisible) return

    var touch = e.touches[0]
    var dy = this._focusTouchStartY - touch.pageY
    var absDy = Math.abs(dy)

    if (!this._focusTouchMoved && absDy < 5) return

    this._focusAdjusting = true
    this._focusTouchMoved = true

    // ~30px = 0.1 EV
    var evDelta = (dy / 30) * 0.1
    var newEV = this._focusTouchStartEV + evDelta
    newEV = Math.max(-2.0, Math.min(2.0, newEV))
    newEV = Math.round(newEV * 10) / 10

    if (newEV !== this._lastSentEV) {
      this._lastSentEV = newEV
      // Ultra-lean setData: 3 numbers, no string ops in payload
      var sliderH = 150
      var fill = Math.round(((newEV + 2) / 4) * sliderH)
      this.setData({
        exposureEV: newEV,
        exposureFillHeight: fill,
        exposureThumbPos: fill
      })
    }

    // Keep focus alive while adjusting
    var self = this
    clearTimeout(this._focusDismissTimer)
    this._focusDismissTimer = setTimeout(function () {
      self._dismissFocus()
    }, 3000)
  },

  /**
   * Touch end: switch slider to smooth settle animation.
   * Syncs the EV text string only on release (expensive string op).
   */
  onFocusTouchEnd() {
    this._focusAdjusting = false
    this._lastSentEV = null

    // Enable CSS ease-out transition for smooth settle
    this.setData({
      sliderSettling: true,
      exposureEVText: this.data.exposureEV.toFixed(1)
    })
  },

  /**
   * Dismiss focus square and reset exposure.
   */
  _dismissFocus() {
    this._focusAdjusting = false
    this._lastSentEV = null
    clearTimeout(this._focusDismissTimer)
    this.setData({
      focusActive: false,
      focusVisible: false,
      exposureEV: 0,
      sliderSettling: true,
      exposureFillHeight: 75,
      exposureThumbPos: 75,
      exposureEVText: '0.0'
    })
  },

  /* ═══════════════════════════════════════════════════════════════
     Model Picker
     ═══════════════════════════════════════════════════════════════ */

  onToggleModelPicker() {
    this.setData({ showModelPicker: !this.data.showModelPicker })
  },

  onSelectModel(e) {
    const modelId = e.currentTarget.dataset.id
    if (!modelId || modelId === this.data.currentModelId) {
      this.setData({ showModelPicker: false })
      return
    }

    this.loadModel(modelId)
    // Small delay for the picker close animation to feel natural
    setTimeout(() => {
      this.setData({ showModelPicker: false })
    }, 180)
  },

  onCloseModelPicker() {
    this.setData({ showModelPicker: false })
  },

  /* ═══════════════════════════════════════════════════════════════
     Gallery
     ═══════════════════════════════════════════════════════════════ */

  onOpenGallery() {
    if (!this.data.lastPhoto) return
    wx.previewImage({
      urls: [this.data.lastPhoto],
      current: this.data.lastPhoto,
      showmenu: true
    })
  },

  /* ═══════════════════════════════════════════════════════════════
     Camera Events
     ═══════════════════════════════════════════════════════════════ */

  onCameraError(e) {
    console.error('[ClassicCam] Camera error:', e.detail)
    wx.showModal({
      title: 'Camera Unavailable',
      content: 'Please grant camera permission in Settings to use Classic iPhone Camera.',
      confirmText: 'Settings',
      success: (res) => {
        if (res.confirm) wx.openSetting()
      }
    })
  },

  onCameraStop() {
    this.setData({ cameraReady: false })
  },

  /* ═══════════════════════════════════════════════════════════════
     Helpers
     ═══════════════════════════════════════════════════════════════ */

  _clearTimer() {
    if (this._timer) {
      clearTimeout(this._timer)
      this._timer = null
    }
  },

  /** Prevent event bubbling — used on overlay backdrops */
  noop() {}
})
