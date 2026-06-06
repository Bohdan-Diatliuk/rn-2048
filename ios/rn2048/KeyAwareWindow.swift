import UIKit

class KeyAwareWindow: UIWindow {
  override func pressesBegan(_ presses: Set<UIPress>, with event: UIPressesEvent?) {
    for press in presses {
      guard let key = press.key else { continue }
      let dir: String?
      switch key.keyCode {
      case .keyboardUpArrow:    dir = "up"
      case .keyboardDownArrow:  dir = "down"
      case .keyboardLeftArrow:  dir = "left"
      case .keyboardRightArrow: dir = "right"
      default: dir = nil
      }
      if let d = dir {
        NotificationCenter.default.post(name: .arrowKey, object: d)
        return
      }
    }
    super.pressesBegan(presses, with: event)
  }
}

extension Notification.Name {
  static let arrowKey = Notification.Name("ArrowKey")
}
