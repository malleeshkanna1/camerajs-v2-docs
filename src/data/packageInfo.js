import cameraPackage from '../../camera/package.json';

export const CAMERA_PACKAGE_VERSION = cameraPackage.version;
export const CAMERA_CDN_BASE = `https://cdn.jsdelivr.net/npm/${cameraPackage.name}@${CAMERA_PACKAGE_VERSION}`;
