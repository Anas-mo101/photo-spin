import path from "path";
import multer, { FileFilterCallback } from "multer";
import fs from 'fs';

const publicFolder = path.resolve(__dirname, "..", "..", "public");

const allowedImage = ['.png', '.jpg', '.jpeg'];
const allowedVideo = ['.mp4', '.webm'];

export default {
  directory: publicFolder,
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      const { id } = req.params;
      const { type } = req.query;

      const ext = path.extname(file.originalname);

      const typeFolder = allowedVideo.includes(ext) ? "video" : type;
      const destinationPath = path.join(publicFolder, `${id}`, `${typeFolder}`);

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
  fileFilter: (req: any, file: Express.Multer.File, callback: FileFilterCallback) => {
    const { type } = req.query;
    const ext = path.extname(file.originalname);

    if ([...allowedImage, ...allowedVideo].includes(ext) === false) {
      return callback(new Error('ERR_NOT_ALLOWED_IMAGE_TYPE'))
    }

    if (allowedVideo.includes(ext)) {
      req.context = {
        isVideo: true
      };
    }

    if (req.context?.isVideo === true && type !== "exterior") {
      callback(new Error("ERROR_UPLOAD_VIDEO_TYPE"));
    }

    callback(null, true);
  },
  // limits: {
  //   fileSize: 40 * (1024 * 1024)
  // }
};
