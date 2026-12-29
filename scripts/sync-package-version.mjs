import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const libraryPackagePath = path.join(projectDirectory, 'camera', 'package.json');
const libraryPackage = JSON.parse(await readFile(libraryPackagePath, 'utf8'));
const { name: packageName, version } = libraryPackage;
const versionedPackagePattern = new RegExp(`(${packageName}@)\\d+\\.\\d+\\.\\d+(?:-[\\w.-]+)?`, 'g');
const proseVersionReplacements = [
  [new RegExp(`(${packageName} version )\\d+\\.\\d+\\.\\d+(?:\\$2)?(?= package)`, 'g'), `$1${version}`],
  [new RegExp(`(${packageName} package's version )\\d+\\.\\d+\\.\\d+(?:\\$2)?(?= URL)`, 'g'), `$1${version}`],
  [/(currently published \*\*)\d+\.\d+\.\d+(\*\* release)/g, `$1${version}$2`]
];

for (const relativePath of ['camera/README.md', 'public/llms.txt']) {
  const filePath = path.join(projectDirectory, relativePath);
  let contents = await readFile(filePath, 'utf8');
  contents = contents.replace(versionedPackagePattern, `$1${version}`);
  for (const [pattern, replacement] of proseVersionReplacements) {
    contents = contents.replace(pattern, replacement);
  }
  await writeFile(filePath, contents);
}

const appPackagePath = path.join(projectDirectory, 'package.json');
const appPackage = JSON.parse(await readFile(appPackagePath, 'utf8'));
if (appPackage.version !== version) {
  appPackage.version = version;
  await writeFile(appPackagePath, `${JSON.stringify(appPackage, null, 2)}\n`);
}

const lockFilePath = path.join(projectDirectory, 'package-lock.json');
const lockFile = JSON.parse(await readFile(lockFilePath, 'utf8'));
lockFile.version = version;
if (lockFile.packages?.['']) lockFile.packages[''].version = version;
if (lockFile.packages?.camera) {
  lockFile.packages.camera.version = version;
  if (libraryPackage.license) lockFile.packages.camera.license = libraryPackage.license;
  await writeFile(lockFilePath, `${JSON.stringify(lockFile, null, 2)}\n`);
}

console.info(`Synced published CameraJS version references to ${version}.`);
