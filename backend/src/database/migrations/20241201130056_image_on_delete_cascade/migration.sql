-- DropForeignKey
ALTER TABLE `image` DROP FOREIGN KEY `Image_exteriorProductId_fkey`;

-- DropForeignKey
ALTER TABLE `image` DROP FOREIGN KEY `Image_interiorProductId_fkey`;

-- AddForeignKey
ALTER TABLE `Image` ADD CONSTRAINT `Image_exteriorProductId_fkey` FOREIGN KEY (`exteriorProductId`) REFERENCES `Product`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Image` ADD CONSTRAINT `Image_interiorProductId_fkey` FOREIGN KEY (`interiorProductId`) REFERENCES `Product`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
