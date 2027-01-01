import *  as fs from 'fs';

// HTTP web configurations
export const ROOT_IP: string = "0.0.0.0";
export const PORT: string = "1337"
export const ROOT_ADDR: string = ROOT_IP + PORT;


// System directory configurations
export const ROOT_DIR: fs.PathLike = "./";
export const TARGET_DIR: fs.PathLike = ROOT_DIR + "upload/";
export const ENDPOINT_SLUG: string = "/files/download/";
