import ffmpeg from 'fluent-ffmpeg';
import AssignProductImageService from "./AssignProductImageService";
import { unlinkSync, statSync, existsSync, mkdirSync } from "fs";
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

    if (!existsSync(publicFolder)) {
        mkdirSync(publicFolder, { recursive: true });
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
        .on('end', (out, stderr) => {
            console.log('Finished processing', out, stderr);
            endProgress(id, frames, video.path);
        })
        .on('error', (err, stdout, stderr) => {
            console.error('Error:', err.message);
            console.error('FFmpeg stderr:', stderr);

            if (!statSync(video.path)) {
                return;
            }

            unlinkSync(video.path);
        }).run();
}

async function endProgress(id: number, frames: number[], path: string) {
    const failed: number[] = [];

    for (let i = 0; i < frames.length; i++) {
        const frameCount = frames[i];

        try {
            const { fileName, publicFolder, filePath } = genOutPath(id, frameCount);

            const frame: Express.Multer.File = {
                fieldname: "file",
                originalname: fileName,
                encoding: "utf8",
                mimetype: "jpg",
                size: 0,
                destination: publicFolder,
                filename: fileName,
                path: filePath,
                stream: new Readable(),
                buffer: Buffer.from("")
            }

            await AssignProductImageService({
                id: +id,
                order: frameCount,
                type: `exterior`,
                image: frame
            });
        } catch (error: any) {
            const errorMessage = error?.message ?? `${error}`;
            if (errorMessage.includes("no such file or directory") && !failed.includes(frameCount)) {
                frames.push(frameCount);
                failed.push(frameCount);
            }
        }
    }

    if (!statSync(path)) {
        return;
    }

    unlinkSync(path);

    const io = getIO();
    io.emit("product", {
        action: "endVideoProcessing"
    });
}

export default AssignProductVideoService;