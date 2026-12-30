import envProps from '../../env-props.json';

export const SITE_CONFIG = envProps;
export const CAMERA_PACKAGE_NAME = envProps.packageName;
export const CAMERA_PACKAGE_VERSION = envProps.packageVersion;
export const CAMERA_CDN_BASE = envProps.cdnBaseUrlTemplate
  .replace('{packageName}', envProps.packageName)
  .replace('{version}', CAMERA_PACKAGE_VERSION);
export const CAMERA_DOWNLOAD_URL = envProps.downloadUrlTemplate
  .replace('{version}', CAMERA_PACKAGE_VERSION);
