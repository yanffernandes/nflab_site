import Foundation
import FoundationModels

@Generable
struct Trip {
  @Guide(description: "The three days exactly as they appear in the text, in order.", .count(3))
  var days: [Route]
}

@Generable
struct Route {
  @Guide(description: "The exact district name at the start of the row, without the day label.")
  var district: String
  @Guide(
    description:
      "The name of the first landmark as it appears before the arrow, in the original language.")
  var before: String
  @Guide(
    description:
      "The second landmark after the arrow. Use the exact text from the page, without translating.")
  var after: String
}

struct CurrentTab: Decodable {
  let title: String
  let text: String
  let url: URL
}

@main
struct KyotoGuide {
  static func stop(_ message: String) -> Never {
    FileHandle.standardError.write(Data((message + "\n").utf8))
    exit(1)
  }

  static func main() async {
    guard isatty(STDIN_FILENO) == 0 else {
      stop("Use nf-browser text | ./kyoto-guide in the NF Browser terminal.")
    }
    let data = FileHandle.standardInput.readDataToEndOfFile()
    guard let tab = try? JSONDecoder().decode(CurrentTab.self, from: data),
      tab.url.scheme == "https",
      let host = tab.url.host, ["browser.nflab.org", "nflab.org"].contains(host),
      tab.url.path == "/kyoto" || tab.url.path == "/kyoto/",
      tab.title == "Kyoto · Field Notes",
      tab.text.count < 2000
    else {
      stop("Open https://browser.nflab.org/kyoto/ in the active tab first.")
    }
    guard case .available = SystemLanguageModel.default.availability else {
      stop(
        "The on-device language model is unavailable. Check Apple Intelligence in System Settings.")
    }
    do {
      try await organize(tab)
    } catch {
      stop("The on-device model could not organize the itinerary. Try again.")
    }
  }

  static func organize(_ tab: CurrentTab) async throws {
    let pt = tab.text.contains("Três dias")
    let prompt =
      pt
      ? ["Organize as seis paradas do", "roteiro desta aba por dia."]
      : ["Group the six stops on this", "page by day."]
    let question = prompt.joined(separator: " ")
    let highlight = "\u{1B}[38;2;255;141;114m"
    let blue = "\u{1B}[38;2;127;202;255m"
    let muted = "\u{1B}[38;2;169;175;190m"
    let green = "\u{1B}[38;2;112;213;171m"
    let bold = "\u{1B}[1m"
    let normal = "\u{1B}[0m"
    print("")
    print("  \(highlight)✦  \(bold)\(pt ? "Guia local" : "Local guide")\(normal)")
    print("  \(muted)Foundation Models\(normal)\n")
    for (n, line) in prompt.enumerated() {
      print("  \(blue)\(n == 0 ? "❯" : " ")\(normal) \(line)")
    }
    print("\n  \(green)✓\(normal) nf-browser text")
    print("    \(muted)\(tab.title)\(normal)\n")
    fflush(stdout)
    let session = LanguageModelSession(
      instructions: """
        Extract the three routes from the page text. The page lists each day, then the district, then two landmarks separated by an arrow. Use exactly the following pattern.
        DAY 01
        Shibuya
        Yoyogi Park → Meiji Shrine
        In this example, district = Shibuya, before = Yoyogi Park, after = Meiji Shrine. Do not use the city as district. Copy the names exactly, including Portuguese when present.
        """)
    let reply = try await session.respond(
      to: question + "\n\n" + tab.text, generating: Trip.self,
      options: GenerationOptions(samplingMode: .greedy))
    // Only print names that occur together, in order, on this page.
    var remaining = tab.text.split(whereSeparator: \.isWhitespace).joined(separator: " ")[...]
    for day in reply.content.days {
      let row = "\(day.district) \(day.before) → \(day.after)"
      guard let range = remaining.range(of: row) else {
        stop("The answer did not match the page. Check the itinerary before using it.")
      }
      remaining = remaining[range.upperBound...]
    }
    for (i, day) in reply.content.days.enumerated() {
      let label = pt ? "DIA" : "DAY"
      print("  \(highlight)\(label) 0\(i+1)\(normal)   \(bold)\(day.district)\(normal)")
      print("  \(muted) ├─\(normal) \(day.before)")
      print("  \(muted) ╰─\(normal) \(day.after)\n")
    }
    print("  \(green)✓\(normal) \(pt ? "Roteiro organizado" : "Itinerary ready")")
  }
}
