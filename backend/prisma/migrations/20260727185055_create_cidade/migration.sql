-- AlterTable
ALTER TABLE `despesaviagem` ALTER COLUMN `atualizadoEm` DROP DEFAULT;

-- AlterTable
ALTER TABLE `pagamentocliente` ALTER COLUMN `atualizadoEm` DROP DEFAULT;

-- AlterTable
ALTER TABLE `pagamentodespesaviagem` ALTER COLUMN `atualizadoEm` DROP DEFAULT;

-- CreateTable
CREATE TABLE `cidade` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(150) NOT NULL,
    `uf` CHAR(2) NOT NULL,

    INDEX `cidade_uf_idx`(`uf`),
    UNIQUE INDEX `cidade_nome_uf_key`(`nome`, `uf`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
