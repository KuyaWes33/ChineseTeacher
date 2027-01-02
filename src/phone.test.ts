import { beforeAll, expect, it, vi } from "vitest";

let phone: typeof import("./phone");
beforeAll(async () => {
  vi.stubGlobal("addEventListener", () => {});
  phone = await import("./phone");
});

it("tells phones, tablets and computers apart, and spots browsers inside other apps", () => {
  const safari = "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1";
  const chrome = "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36";
  const read = (agent: string, touch = 5) => phone.readDevice(agent, touch);
  expect(read(`Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) ${safari}`)).toEqual({ kind: "iphone", inApp: false });
  expect(read(`Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) ${safari}`)).toEqual({ kind: "ipad", inApp: false });
  expect(read(`Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) ${safari}`, 0)).toEqual({ kind: "computer", inApp: false });
  expect(read(`Mozilla/5.0 (Linux; Android 10; K) ${chrome}`)).toEqual({ kind: "android", inApp: false });
  expect(read(`Mozilla/5.0 (Linux; Android 14; SM-S911B; wv) ${chrome} [FB_IAB/Orca-Android;FBAV/480.0]`)).toEqual({ kind: "android", inApp: true });
  expect(read("Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 [FBAN/MessengerForiOS]")).toEqual({ kind: "iphone", inApp: true });
});

it("shows only the news they haven't seen", () => {
  const news = [3, 2, 1].map((id) => ({ id, title: "", items: [] }));
  expect(phone.unseen(news, 1).map((n) => n.id)).toEqual([3, 2]);
  expect(phone.unseen(news, 3)).toEqual([]);
});
