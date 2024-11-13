import prisma from "../../database";
import AppError from "../../errors/AppError";


const CheckSettingsService = async (key: string, value?: string): Promise<string> => {
  const setting = await prisma.setting.findFirst({
    where: { key }
  });

  if (!setting) {
    const newSetting = await prisma.setting.create({
      data: {
        key,
        value: value ?? ""
      }
    });

    return newSetting.value;
  }

  return setting.value;
};

export default CheckSettingsService;
