import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync } from 'node:zlib';

const projectDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const libraryDirectory = path.join(projectDirectory, 'camera');
const packageJson = JSON.parse(await readFile(path.join(libraryDirectory, 'package.json'), 'utf8'));
const downloadsDirectory = path.join(projectDirectory, 'downloads');
const archivePath = path.join(downloadsDirectory, `camerajs-${packageJson.version}-dist.zip`);
await mkdir(downloadsDirectory, { recursive: true });

const crcTable = Uint32Array.from({ length: 256 }, (_, value) => {
  let crc = value;
  for (let bit = 0; bit < 8; bit += 1) crc = (crc & 1) ? (0xedb88320 ^ (crc >>> 1)) : (crc >>> 1);
  return crc >>> 0;
});

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function dosTimestamp(date) {
  const time = ((date.getHours() & 0x1f) << 11) | ((date.getMinutes() & 0x3f) << 5) | ((date.getSeconds() >> 1) & 0x1f);
  const year = Math.max(1980, date.getFullYear());
  const day = ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  return { time, date: day };
}

const localRecords = [];
const centralRecords = [];
let localOffset = 0;

const archiveFileNames = ['camera.js', 'camera.css', 'camera.min.js', 'camera.min.css', 'LICENSE'];

for (const fileName of archiveFileNames) {
  const filePath = path.join(libraryDirectory, fileName);
  const name = Buffer.from(fileName, 'utf8');
  const contents = await readFile(filePath);
  const compressed = deflateRawSync(contents, { level: 9 });
  const checksum = crc32(contents);
  const { time, date } = dosTimestamp(new Date());

  const localHeader = Buffer.alloc(30);
  localHeader.writeUInt32LE(0x04034b50, 0);
  localHeader.writeUInt16LE(20, 4);
  localHeader.writeUInt16LE(0x0800, 6);
  localHeader.writeUInt16LE(8, 8);
  localHeader.writeUInt16LE(time, 10);
  localHeader.writeUInt16LE(date, 12);
  localHeader.writeUInt32LE(checksum, 14);
  localHeader.writeUInt32LE(compressed.length, 18);
  localHeader.writeUInt32LE(contents.length, 22);
  localHeader.writeUInt16LE(name.length, 26);
  localHeader.writeUInt16LE(0, 28);
  localRecords.push(localHeader, name, compressed);

  const centralHeader = Buffer.alloc(46);
  centralHeader.writeUInt32LE(0x02014b50, 0);
  centralHeader.writeUInt16LE(20, 4);
  centralHeader.writeUInt16LE(20, 6);
  centralHeader.writeUInt16LE(0x0800, 8);
  centralHeader.writeUInt16LE(8, 10);
  centralHeader.writeUInt16LE(time, 12);
  centralHeader.writeUInt16LE(date, 14);
  centralHeader.writeUInt32LE(checksum, 16);
  centralHeader.writeUInt32LE(compressed.length, 20);
  centralHeader.writeUInt32LE(contents.length, 24);
  centralHeader.writeUInt16LE(name.length, 28);
  centralHeader.writeUInt16LE(0, 30);
  centralHeader.writeUInt16LE(0, 32);
  centralHeader.writeUInt16LE(0, 34);
  centralHeader.writeUInt16LE(0, 36);
  centralHeader.writeUInt32LE(0, 38);
  centralHeader.writeUInt32LE(localOffset, 42);
  centralRecords.push(centralHeader, name);

  localOffset += localHeader.length + name.length + compressed.length;
}

const centralDirectory = Buffer.concat(centralRecords);
const endRecord = Buffer.alloc(22);
endRecord.writeUInt32LE(0x06054b50, 0);
endRecord.writeUInt16LE(0, 4);
endRecord.writeUInt16LE(0, 6);
endRecord.writeUInt16LE(centralRecords.length / 2, 8);
endRecord.writeUInt16LE(centralRecords.length / 2, 10);
endRecord.writeUInt32LE(centralDirectory.length, 12);
endRecord.writeUInt32LE(localOffset, 16);
endRecord.writeUInt16LE(0, 20);

await writeFile(archivePath, Buffer.concat([...localRecords, centralDirectory, endRecord]));
console.info(`Created ${path.relative(projectDirectory, archivePath)}.`);
