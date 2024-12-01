import path from "path";
import multer, { FileFilterCallback } from "multer";
import fs from 'fs';

const publicFolder = path.resolve(__dirname, "..", "..", "public");

export default {
  directory: publicFolder,
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      const { id } = req.params;
      const { type } = req.query;

      const destinationPath = path.join(publicFolder, `${id}`, `${type}`);

      fs.mkdir(destinationPath, { recursive: true }, (err) => {
        if (err) {
          return cb(err, "");
        }

        cb(null, destinationPath);
      });
    },
    filename(req, file, cb) {
      const { id } = req.params;
      const { type } = req.query;
      const ext = path.extname(file.originalname);

      const fileName = `image-${id}-${type}-${Date.now()}${ext}`;

      return cb(null, fileName);
    },
  }),
  fileFilter:  (req: Express.Request, file: Express.Multer.File, callback: FileFilterCallback) => {
    const ext = path.extname(file.originalname);
    if (ext !== '.png' && ext !== '.jpg' && ext !== '.jpeg') {
      return callback(new Error('ERR_NOT_ALLOWED_IMAGE_TYPE'))
    }

    callback(null, true)
  },
  limits: {
    fileSize: 10 * (1024 * 1024)
  }
};
