/**
 * Classic iPhone Camera
 * Professional-grade vintage iPhone camera simulator.
 * iPhone 2G (2007) → iPhone 11 Pro Max (2019)
 */

const modelsModule = require('./utils/iphone-models')
const getModelById = modelsModule.getModelById || (() => null)

App({
  globalData: {
    currentModel: 'iphonex',
    photoCount: 0,
    lastPhoto: '',
    systemInfo: null
  },

  onLaunch() {
    const windowInfo = wx.getWindowInfo()
    const deviceInfo = wx.getDeviceInfo()
    const appBaseInfo = wx.getAppBaseInfo()

    this.globalData.systemInfo = {
      model: deviceInfo.model,
      platform: deviceInfo.platform,
      windowWidth: windowInfo.windowWidth,
      windowHeight: windowInfo.windowHeight,
      pixelRatio: windowInfo.pixelRatio,
      statusBarHeight: windowInfo.statusBarHeight,
      screenHeight: windowInfo.screenHeight,
      safeArea: windowInfo.safeArea
    }

    console.log(
      '[ClassicCam] Ready — ' +
      deviceInfo.model + ' | ' +
      windowInfo.windowWidth + '×' + windowInfo.windowHeight + ' | ' +
      'PR:' + windowInfo.pixelRatio + ' | ' +
      deviceInfo.platform + ' ' + appBaseInfo.SDKVersion
    )
  },

  getModel() {
    return getModelById(this.globalData.currentModel)
  },

  switchModel(modelId) {
    this.globalData.currentModel = modelId
  }
})
