import { access, lstat, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { resolvePostPath } from './posts.mjs';

export const UPLOAD_LIMIT = 25 * 1024 * 1024;

/** Twice the 640px content column, so images stay sharp on high-density screens. */
const MAX_WIDTH = 1280;

const IMAGE_NAME_RE = /^[A-Za-z0-9_][A-Za-z0-9._-]*\.(?:png|jpe?g|webp|gif)$/i;

function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}

/** Identifies the format from the file's leading bytes; null if unsupported. */
function sniffType(data) {
  const ascii = (start, end) => data.toString('latin1', start, end);
  if (ascii(0, 8) === '\x89PNG\r\n\x1a\n') {
    return 'png';
  }
  if (ascii(0, 3) === '\xff\xd8\xff') {
    return 'jpg';
  }
  if (ascii(0, 6) === 'GIF87a' || ascii(0, 6) === 'GIF89a') {
    return 'gif';
  }
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') {
    return 'webp';
  }
  return null;
}

function isAnimatedPng(data) {
  for (let at = 8; at + 8 <= data.length; at += 12 + data.readUInt32BE(at)) {
    const chunk = data.toString('latin1', at + 4, at + 8);
    if (chunk === 'acTL') {
      return true;
    }
    if (chunk === 'IDAT') {
      return false;
    }
  }
  return false;
}

function encode(image, type, data) {
  if (type === 'jpg') {
    return image.jpeg({ quality: 90 });
  }
  if (type === 'webp') {
    return image.webp({ quality: 90, lossless: data.includes('VP8L') });
  }
  if (type === 'gif') {
    return image.gif();
  }
  return image.png();
}

/**
 * Re-encodes an image upright, at most MAX_WIDTH wide, and without any
 * metadata other than the color profile.
 */
async function sanitize(data, type) {
  // Loaded on demand so that builds, which import this module, do not need it.
  const { default: sharp } = await import('sharp');
  const image = sharp(data, { animated: true });
  const { orientation, space } = await image.metadata();
  if (orientation > 1) {
    image.autoOrient();
  }
  image.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  // A CMYK profile cannot describe the RGB pixels the encoders write.
  if (space !== 'cmyk') {
    image.keepIccProfile();
  }
  return encode(image, type, data).toBuffer();
}

async function nextNumber(imagesDir, slug) {
  const numbered = new RegExp(`^${slug}-(\\d+)\\.`);
  const taken = (await readdir(imagesDir)).map((name) => Number(numbered.exec(name)?.[1] ?? 0));
  return Math.max(0, ...taken) + 1;
}

/** Writes to the next free `<slug>-<N>.<ext>`, never replacing a file. */
async function createNumbered(imagesDir, slug, ext, data) {
  await mkdir(imagesDir, { recursive: true });
  for (let n = await nextNumber(imagesDir, slug); ; n += 1) {
    const file = `${slug}-${n}.${ext}`;
    try {
      await writeFile(path.join(imagesDir, file), data, { flag: 'wx' });
      return file;
    } catch (cause) {
      if (cause.code !== 'EEXIST') {
        throw cause;
      }
    }
  }
}

let lastWrite = Promise.resolve();

/** Serializes writes so that two uploads never share a number across extensions. */
function inTurn(task) {
  const result = lastWrite.then(task);
  lastWrite = result.catch(() => {});
  return result;
}

export async function saveImage({ blogDir, imagesDir }, slug, data) {
  await access(resolvePostPath(blogDir, slug)).catch(() => {
    throw httpError(404, `post not found: ${slug}`);
  });
  const type = sniffType(data);
  if (type === null) {
    throw httpError(415, 'only PNG, JPEG, WebP and GIF images are accepted');
  }
  if (type === 'png' && isAnimatedPng(data)) {
    throw httpError(415, 'animated PNG is not supported; use GIF or WebP');
  }
  const clean = await sanitize(data, type).catch((cause) => {
    throw httpError(422, `cannot process image: ${cause.message}`);
  });
  return { file: await inTurn(() => createNumbered(imagesDir, slug, type, clean)) };
}

async function isRegularFile(filePath) {
  try {
    return (await lstat(filePath)).isFile();
  } catch {
    return false;
  }
}

/**
 * Paths of the files directly inside `imagesDir` that the post links to as
 * `<urlPrefix><name>`. Names cannot contain a slash or start with a dot, so
 * a post cannot name a file elsewhere.
 */
export async function referencedImages(postPath, imagesDir, urlPrefix) {
  const [, ...links] = (await readFile(postPath, 'utf8')).split(urlPrefix);
  const names = new Set(links.map((rest) => /^[^\s"'()<>?#\\]*/.exec(rest)[0]));
  const found = [];
  for (const name of names) {
    const filePath = path.join(imagesDir, name);
    if (IMAGE_NAME_RE.test(name) && (await isRegularFile(filePath))) {
      found.push(filePath);
    }
  }
  return found.sort();
}
