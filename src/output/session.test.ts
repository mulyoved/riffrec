// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import type { CaptureOutputs } from "../types";
import { createSessionDirName, SessionWriter } from "./session";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("createSessionDirName", () => {
  it("uses the documented riffrec date-time prefix", () => {
    const name = createSessionDirName(new Date("2026-04-22T08:45:00"));

    expect(name).toMatch(/^riffrec-2026-04-22-0845-[a-zA-Z0-9-]{6}$/);
  });

  it("downloads a zip without prompting for a folder", async () => {
    const showDirectoryPicker = vi.fn();
    Object.defineProperty(window, "showDirectoryPicker", {
      configurable: true,
      value: showDirectoryPicker
    });
    vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:riffrec");
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});

    const outputs: CaptureOutputs = {
      sessionId: "session-1",
      startedAt: new Date("2026-04-22T08:45:00"),
      durationSeconds: 4,
      events: [],
      screenBlob: new Blob(["screen"], { type: "video/webm" }),
      voiceBlob: null
    };

    const result = await new SessionWriter({ reactVersion: "19.0.0" }).stop(outputs);

    expect(showDirectoryPicker).not.toHaveBeenCalled();
    expect(result.method).toBe("zip");
    expect(result.sessionPath).toMatch(/^riffrec-\d{4}-\d{2}-\d{2}-\d{4}-.+\.zip$/);
    expect(result.filesPresent).toEqual(["session.json", "events.json", "recording.webm"]);
  });
});

function blob(text: string, type = "text/plain"): Blob {
  return new Blob([text], { type });
}

describe("SessionWriter archive callback", () => {
  it("passes the generated zip archive to onArchiveReady", async () => {
    const onArchiveReady = vi.fn();
    const writer = new SessionWriter({
      reactVersion: "19.2.0",
      download: false,
      onArchiveReady
    });

    const result = await writer.stop({
      sessionId: "session-123",
      startedAt: new Date("2026-05-06T00:00:00.000Z"),
      durationSeconds: 3,
      events: [],
      screenBlob: blob("screen", "video/webm"),
      voiceBlob: blob("voice", "video/webm")
    });

    expect(result?.method).toBe("zip");
    expect(result?.sessionPath).toMatch(/^riffrec-2026-05-06-/);
    expect(result?.filesPresent).toEqual([
      "session.json",
      "events.json",
      "recording.webm",
      "voice.webm"
    ]);
    expect(onArchiveReady).toHaveBeenCalledTimes(1);
    const [archive, metadata] = onArchiveReady.mock.calls[0];
    expect(archive).toBeInstanceOf(Blob);
    expect(archive.type).toBe("application/zip");
    expect(metadata.filename).toBe(result?.sessionPath);
    expect(metadata.sessionId).toBe("session-123");
    expect(metadata.filesPresent).toEqual(result?.filesPresent);
  });

  it("does not trigger browser download when download is false", async () => {
    const click = vi.fn();
    const anchor = {
      click,
      remove: vi.fn(),
      set href(_value: string) {},
      set download(_value: string) {}
    };
    vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:riffrec");
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    const appendChild = vi
      .spyOn(document.body, "appendChild")
      .mockImplementation(() => anchor as unknown as Node);
    vi.spyOn(document, "createRange").mockReturnValue({
      createContextualFragment: () => ({
        firstElementChild: anchor
      })
    } as unknown as Range);

    const writer = new SessionWriter({ download: false });

    await writer.stop({
      sessionId: "session-456",
      startedAt: new Date("2026-05-06T00:00:00.000Z"),
      durationSeconds: 1,
      events: [],
      screenBlob: null,
      voiceBlob: null
    });

    expect(click).not.toHaveBeenCalled();
    expect(appendChild).not.toHaveBeenCalled();
  });

  it("preserves the session result when onArchiveReady rejects", async () => {
    const writer = new SessionWriter({
      download: false,
      onArchiveReady: vi.fn(async () => {
        throw new Error("upload failed");
      })
    });

    const result = await writer.stop({
      sessionId: "session-789",
      startedAt: new Date("2026-05-06T00:00:00.000Z"),
      durationSeconds: 2,
      events: [],
      screenBlob: null,
      voiceBlob: null
    });

    expect(result.method).toBe("zip");
    expect(result.sessionPath).toMatch(/^riffrec-2026-05-06-/);
    expect(result.filesPresent).toEqual(["session.json", "events.json"]);
  });
});
