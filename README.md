# fileup
A stupid simple web server for serving files via node.

### Support
Almost all major content types are covered and automatically detected based on file type extension. You are able to place as many files as you would like of various types.

The default endpoint for each file download is the following format `/files/downloald/$FILE_NAME`. You are able to change the endpoint slug in `config.ts`. 

The console log displays the endpoint for each file if it is detected in `upload/`

### How to use:
**Docker**:
Create a folder called `upload` in the root of the project and place the zip file you would like to upload inside the directory.

Then to start the server:
``` bash
docker compose up -d
```

**Bun**:
To install dependencies:
```bash
bun install
```

To run:

```bash
bun run index.ts
```

