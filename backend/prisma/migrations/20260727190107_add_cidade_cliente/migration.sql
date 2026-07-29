-- AlterTable
ALTER TABLE `cliente` ADD COLUMN `cidadeId` INTEGER NULL;

-- AlterTable
ALTER TABLE `despesaviagem` ALTER COLUMN `atualizadoEm` DROP DEFAULT;

-- AlterTable
ALTER TABLE `pagamentocliente` ALTER COLUMN `atualizadoEm` DROP DEFAULT;

-- AlterTable
ALTER TABLE `pagamentodespesaviagem` ALTER COLUMN `atualizadoEm` DROP DEFAULT;

-- AddForeignKey
ALTER TABLE `cliente` ADD CONSTRAINT `cliente_cidadeId_fkey` FOREIGN KEY (`cidadeId`) REFERENCES `cidade`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
