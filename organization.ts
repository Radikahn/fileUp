//Loop through all files in the upload folder, detect their types
// create an endpoint that is repreesenting that file and the correct
// content type associated.
import * as fs from 'fs';
import * as ct from './content-types';
import { ENDPOINT_SLUG, TARGET_DIR } from './config';

export function typeBuilder(uploadPath: fs.PathLike): Record<string, Record<string, string>> {
  var uploadFiles: Record<string, Record<string, string>> = {};

  const openDirectory = fs.readdir(uploadPath, (err, contents) => {
    if (err) throw err;
    if (contents.length == 0) throw Error("No files in `upload` directory");

    var uploadFiles: Record<string, Record<string, string>> = {};

    for (var file of contents) {
      var contentType: string = ct.getContentType(file.substring(file.indexOf(".") + 1));

      uploadFiles[file] = {
        "contentType": contentType,
        "endpoint": ENDPOINT_SLUG + file
      }

      console.log(`created download endpoint for ${file} at ${ENDPOINT_SLUG + file}`);
    }
  })

  return uploadFiles;
}
