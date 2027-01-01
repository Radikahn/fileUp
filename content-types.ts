// All Content Types were referenced from this [source](https://stackoverflow.com/questions/23714383/what-are-all-the-possible-values-for-http-content-type-header/48704300#48704300)

// Default / wildcard type, used when an extension is not recognized
export const OCTET_TYPE: string = "application/octet-stream";

// All extensions combined (excluding OCTET_TYPE wildcard)
export const CONTENT_TYPES: Record<string, string> = {
  // application types
  jar: "application/java-archive",
  edi: "application/EDI-X12",
  edifact: "application/EDIFACT",
  ogx: "application/ogg",
  pdf: "application/pdf",
  xhtml: "application/xhtml+xml",
  swf: "application/x-shockwave-flash",
  json: "application/json",
  jsonld: "application/ld+json",
  xml: "application/xml",
  zip: "application/zip",
  // "application/x-www-form-urlencoded" has no file extension (form body encoding)

  // audio types
  mp3: "audio/mpeg",
  wma: "audio/x-ms-wma",
  ra: "audio/vnd.rn-realaudio",
  wav: "audio/x-wav",
  ogg: "audio/ogg",

  // image types
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  tiff: "image/tiff",
  tif: "image/tiff",
  ico: "image/x-icon",
  svg: "image/svg+xml",

  // text types
  css: "text/css",
  csv: "text/csv",
  html: "text/html",
  htm: "text/html",
  js: "text/javascript",
  mjs: "text/javascript",
  txt: "text/plain",
  // "text/event-stream" has no file extension (server-sent events)

  // video types
  mpeg: "video/mpeg",
  mpg: "video/mpeg",
  mp4: "video/mp4",
  mov: "video/quicktime",
  wmv: "video/x-ms-wmv",
  avi: "video/x-msvideo",
  flv: "video/x-flv",
  webm: "video/webm",
};

// Look up a content type by extension (with or without leading dot), falling back to OCTET_TYPE
export function getContentType(extension: string): string {
  return CONTENT_TYPES[extension.replace(/^\./, "").toLowerCase()] ?? OCTET_TYPE;
}
