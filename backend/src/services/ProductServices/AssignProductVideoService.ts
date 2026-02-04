import ffmpeg from 'fluent-ffmpeg';
import AssignProductImageService from "./AssignProductImageService";
import { promises as fsPromises } from "fs";
import path from "path";
import { Readable } from 'stream';
import { getIO } from '../../utils/socket';

interface IVideoOptions {
    order?: number;
    fps?: number;
}

const genOutPath = (id: number, p: number | string) => {
    const publicFolder = path.resolve(__dirname, "..", "..", "..", "public", `${id}`, "exterior");
    const fileName = `image-${id}-exterior-${p}.jpg`;
    const filePath = path.join(publicFolder, fileName);

    return { publicFolder, fileName, filePath };
}

const AssignProductVideoService = async (id: number, video: Express.Multer.File, options: IVideoOptions) => {
    const { order = 1, fps = 1 } = options;

    const command = ffmpeg(video.path);

    const { publicFolder, filePath } = genOutPath(id, "%d");

    try {
        await fsPromises.access(publicFolder);
    } catch (error) {
        await fsPromises.mkdir(publicFolder, { recursive: true });
    }

    let currentProgressFrame = 0;
    let prevProgressFrame = 0;
    const frames: number[] = [];

    command.output(filePath)
        .outputOptions([`-vf fps=${fps}`, '-q:v 2'])
        .on('start', (commandLine) => {
            console.log('Spawned FFmpeg with command:', commandLine);

            const io = getIO();
            io.emit("product", {
                action: "startVideoProcessing"
            });
        })
        .on('progress', (proceess) => {
            console.log('ffmpeg update:', proceess.frames);

            prevProgressFrame = currentProgressFrame;
            currentProgressFrame = proceess.frames;
            const progressMade = currentProgressFrame - prevProgressFrame;

            for (let i = 0; i < progressMade; i++) {
                const p = i + prevProgressFrame + order;
                frames.push(p);
            }

            const io = getIO();
            io.emit("product", {
                action: "isVideoProcessing",
                progress: proceess.frames
            });
        })
        .on('end', async (out, stderr) => {
            console.log('Finished processing', out, stderr);
            await endProgress(id, frames, video.path);
        })
        .on('error', async (err, stdout, stderr) => {
            console.error('Error:', err.message);
            console.error('FFmpeg stderr:', stderr);

            try {
                await fsPromises.access(video.path);
                await fsPromises.unlink(video.path);
            } catch (error) {
                // ignore
            }
        }).run();
}

async function endProgress(id: number, frames: number[], path: string) {
    const io = getIO();

    for (const frameCount of frames) {
        try {
            const { fileName, publicFolder, filePath } = genOutPath(id, frameCount);

            try {
                await fsPromises.access(filePath);
            } catch (error) {
                throw new Error(`File not found: ${filePath}`);
            }

            const stats = await fsPromises.stat(filePath);

            const frame: Express.Multer.File = {
                fieldname: "file",
                originalname: fileName,
                encoding: "utf8",
                mimetype: "image/jpeg",
                size: stats.size,
                destination: publicFolder,
                filename: fileName,
                path: filePath,
                stream: new Readable(),
                buffer: Buffer.from("")
            };

            await AssignProductImageService({
                id: +id,
                order: frameCount,
                type: `exterior`,
                image: frame
            });
        } catch (error: any) {
            console.error(`Failed to process frame ${frameCount}:`, error.message);
            io.emit("product", {
                action: "videoProcessingError",
                message: `Failed to process frame ${frameCount}`
            });
        }
    }

    try {
        await fsPromises.access(path);
        await fsPromises.unlink(path);
    } catch (error) {
        // ignore
    }

    io.emit("product", {
        action: "endVideoProcessing"
    });
}

export default AssignProductVideoService;