import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

export default async function fileUpload(
  destination: string,
  name: string,
  file: File
) {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const fileName = `${Date.now()}-${name.toLowerCase().replaceAll(" ", "-")}`;

  return devUpload(destination, fileName, buffer);
}

const devUpload = async (
  uploadDIR: string,
  fileName: string,
  buffer: Buffer
) => {
  try {
    await writeFile(`${uploadDIR}/${fileName}`, buffer);
    return fileName;
  } catch (error) {
    console.error(error, "File upload Error");
    await mkdir(path.resolve(__dirname, uploadDIR));
    throw new Error("Upload dir does not exist on server");
  }
};
