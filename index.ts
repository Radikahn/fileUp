import * as fs from 'fs';
import { exit } from 'process';
import { PORT, ROOT_IP, TARGET_DIR } from './config';
import * as http from 'node:http';


if (!fs.existsSync(TARGET_DIR)) {
  console.log("Upload file directory was not found, making one")
  fs.mkdir(TARGET_DIR, (err) => {
    if (err) throw err;
  });

  console.log("Place the file you would like to serve in the `upload/` directory\n exiting now...");
  exit(0);
}


const server = http.createServer((req, res) => {
  const url = req.url;

  const postFile = fs.readdir(TARGET_DIR, (err, dir) => {
    if (err) throw err;

    if (url === `/file/download`) {
      res.statusCode = 200;
      res.setHeader(`Content-Type`, `application/zip`)

      //uploads the top file (based on OS dir list order) for download
      for (var file of dir) {
        let currentFile = fs.readFile(TARGET_DIR + file, (err, targetFile) => {
          if (err) throw err;
          console.log(`File sent... ${file}`)
          res.write(targetFile);
          res.end();
        });
        break;
      }
    }
  });
});

//@ts-ignore
server.listen(PORT, ROOT_IP, () => {
  console.log(`Server running at http://${ROOT_IP}:${PORT}`);
});
