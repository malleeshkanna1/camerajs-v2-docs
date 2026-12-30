import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const envProps = JSON.parse(await readFile(path.join(projectDirectory, 'env-props.json'), 'utf8'));
const { packageName, packageVersion: version } = envProps;
const libraryPackagePath = path.join(projectDirectory, 'camera', 'package.json');
const libraryPackage = JSON.parse(await readFile(libraryPackagePath, 'utf8'));
libraryPackage.name = packageName;
libraryPackage.version = version;
await writeFile(libraryPackagePath, `${JSON.stringify(libraryPackage, null, 2)}\n`);

const versionedPackagePattern = new RegExp(`(${packageName}@)\\d+\\.\\d+\\.\\d+(?:-[\\w.-]+)?`, 'g');
const proseVersionReplacements = [
  [new RegExp(`(${packageName} version )\\d+\\.\\d+\\.\\d+(?:\\$2)?(?= package)`, 'g'), `$1${version}`],
  [new RegExp(`(${packageName} package's version )\\d+\\.\\d+\\.\\d+(?:\\$2)?(?= URL)`, 'g'), `$1${version}`],
  [/(currently published \*\*)\d+\.\d+\.\d+(\*\* release)/g, `$1${version}$2`]
];
const globalUrlReplacements = [
  [/https:\/\/camerajs\.malleeshkanna\.in/g, envProps.siteUrl],
  [/https:\/\/github\.com\/malleeshkanna1\/camerajs-v2-docs/g, envProps.repositoryUrl],
  [/https:\/\/www\.pixedelic\.com\/plugins\/camera\//g, envProps.originalCameraUrl],
  [/https:\/\/github\.com\/pixedelic\/Camera/g, envProps.originalCameraRepositoryUrl],
  [/https:\/\/www\.linkedin\.com\/in\/malleeshkanna\//g, envProps.maintainerLinkedInUrl],
  [/https:\/\/unsplash\.com\//g, envProps.unsplashUrl],
  [/https:\/\/www\.npmjs\.com\/package\/@malleeshkanna1\/camera-js/g, envProps.npmPackageUrl]
];

for (const relativePath of ['README.md', 'camera/README.md', 'public/llms.txt']) {
  const filePath = path.join(projectDirectory, relativePath);
  let contents = await readFile(filePath, 'utf8');
  contents = contents.replace(versionedPackagePattern, `$1${version}`);
  for (const [pattern, replacement] of proseVersionReplacements) {
    contents = contents.replace(pattern, replacement);
  }
  for (const [pattern, replacement] of globalUrlReplacements) {
    contents = contents.replace(pattern, replacement);
  }
  contents = contents.replace(
    /^(!\[CameraJS V2 JavaScript image slider banner\]\()([^)]+)(\))$/m,
    `$1${envProps.readmeBannerUrl}$3`
  );
  await writeFile(filePath, contents);
}

for (const relativePath of ['index.html', 'public/robots.txt', 'public/sitemap.xml']) {
  const filePath = path.join(projectDirectory, relativePath);
  let contents = await readFile(filePath, 'utf8');
  for (const [pattern, replacement] of globalUrlReplacements) {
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
  lockFile.packages.camera.name = packageName;
  lockFile.packages.camera.version = version;
  if (libraryPackage.license) lockFile.packages.camera.license = libraryPackage.license;
  await writeFile(lockFilePath, `${JSON.stringify(lockFile, null, 2)}\n`);
}

console.info(`Synced CameraJS global configuration from env-props.json (version ${version}).`);
