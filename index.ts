import * as fs from 'fs';
import { exit } from 'process';
import { ENDPOINT_SLUG, PORT, ROOT_IP, TARGET_DIR } from './config';
import * as http from 'node:http';
import { typeBuilder } from './organization';

var uploadFiles: Record<string, Record<string, string>>;

if (!fs.existsSync(TARGET_DIR)) {
  console.log("Upload file directory was not found, making one")
  fs.mkdir(TARGET_DIR, (err) => {
    if (err) throw err;
  });

  console.log("Place the file(s) you would like to serve in the `upload/` directory\nexiting now...");
  exit(0);
}

const server = http.createServer((req, res) => {
  const url = req.url;

  if (url?.includes(ENDPOINT_SLUG)) {
    var requestName: string = url.split("").reverse().join("");
    requestName = requestName.substring(0, requestName.indexOf("/")).split("").reverse().join("");

    let currentFile = fs.readFile(TARGET_DIR + requestName, (err, targetFile) => {
      if (err) throw err;

      res.statusCode = 200;
      res.setHeader("Content-Type", uploadFiles[requestName]?.contentType ?? "");

      console.log(`sending file ${requestName}...`)
      res.write(targetFile);
      res.end()
    });
  }
});

//@ts-ignore
server.listen(PORT, ROOT_IP, () => {
  uploadFiles = typeBuilder(TARGET_DIR);
  console.log(`Server running at http://${ROOT_IP}:${PORT}`);
});
