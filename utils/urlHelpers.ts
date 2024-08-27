// utils/urlHelpers.ts

const ASSET_BASE_URL = "https://cdn.jsdelivr.net/gh/melcph/web-assets@main";

export function getBaseUrl(imagePath: string): string {
    return `${ASSET_BASE_URL}/${imagePath}`;
  }

export function getImageUrl(imagePath: string): string {
  return `${ASSET_BASE_URL}/images/${imagePath}`;
}

export function getProjectImageUrl(imagePath: string): string {
  return `${ASSET_BASE_URL}/images/projects/${imagePath}`;
}

export function getVideoUrl(videoPath: string): string {
  return `${ASSET_BASE_URL}/videos/${videoPath}`;
}