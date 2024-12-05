import { unlinkSync, statSync } from "fs";
import prisma from "../../database";
import AppError from "../../errors/AppError";
import { logger } from "../../utils/logger";
import ReorderProductImages from "./ReorderProductImagesService";

const RemoveProductImageService = async (
  imageId: number,
  productId: number
) => {
  const image = await prisma.image
    .delete({
      where: {
        id: imageId,
      },
    })
    .catch((e) => {
      throw new AppError("ERR_NO_IMAGE_DEL");
    });

  if (!image) {
    throw new AppError("ERR_NO_IMAGE_DEL_2");
  }

  try {
    const type = image.exteriorProductId
      ? "exterior"
      : (image.interiorProductId
      ? "interior"
      : "closeup");

    const imagePath = `./public/${productId}/${type}/${image.name}`;

    if (!statSync(imagePath)) {
      logger.info("IMAGE PATH DOES NOT EXIST ?!");
      return;
    }

    unlinkSync(imagePath);

    if (type === "exterior") {
      await ReorderProductImages(+productId);
    }
  } catch (e) {
    throw new AppError("ERR_FS_UNLINK");
  }
};

export default RemoveProductImageService;
