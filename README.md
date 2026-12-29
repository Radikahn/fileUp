# fileup
A stupid simple web server for serving files via node.

### Optional Configuration
The default content type header for this application is: `application/zip`, however if you wish to serve any other file types and want more specific headers you are free to change them; a reference for all header types can be found here: [Stack Overflow Answer](https://stackoverflow.com/a/48704300)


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

