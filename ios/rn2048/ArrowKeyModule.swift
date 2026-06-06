import Foundation
import React

@objc(ArrowKeyModule)
class ArrowKeyModule: RCTEventEmitter {

  override func supportedEvents() -> [String]! { ["arrowKey"] }

  override class func requiresMainQueueSetup() -> Bool { false }

  override func startObserving() {
    NotificationCenter.default.addObserver(
      self,
      selector: #selector(onArrowKey(_:)),
      name: .arrowKey,
      object: nil
    )
  }

  override func stopObserving() {
    NotificationCenter.default.removeObserver(self)
  }

  @objc private func onArrowKey(_ notification: Notification) {
    guard let direction = notification.object as? String else { return }
    sendEvent(withName: "arrowKey", body: ["direction": direction])
  }
}
