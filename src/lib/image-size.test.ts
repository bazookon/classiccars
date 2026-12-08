import { expect, test } from "bun:test";
import { readImageSize } from "./media";

test("png header gives the real pixel size", () => {
  const bytes = Buffer.alloc(24);
  bytes[0] = 0x89;
  bytes.write("PNG", 1, "ascii");
  bytes.writeUInt32BE(1600, 16);
  bytes.writeUInt32BE(800, 20);
  expect(readImageSize(bytes)).toEqual({ width: 1600, height: 800 });
});

test("webp extended header gives the real pixel size", () => {
  const bytes = Buffer.alloc(30);
  bytes.write("RIFF", 0, "ascii");
  bytes.write("WEBP", 8, "ascii");
  bytes.write("VP8X", 12, "ascii");
  bytes[24] = 1535 & 0xff;
  bytes[25] = (1535 >> 8) & 0xff;
  bytes[27] = 1023 & 0xff;
  bytes[28] = (1023 >> 8) & 0xff;
  expect(readImageSize(bytes)).toEqual({ width: 1536, height: 1024 });
});
