/*
  Warnings:

  - You are about to alter the column `categoria` on the `despesaviagem` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(0))` to `VarChar(50)`.
  - You are about to alter the column `status` on the `despesaviagem` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(7))` to `VarChar(50)`.
  - You are about to alter the column `tipo` on the `pagamentocliente` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(3))` to `VarChar(50)`.
  - You are about to alter the column `status` on the `pagamentocliente` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(5))` to `VarChar(50)`.
  - You are about to alter the column `forma` on the `pagamentocliente` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(6))` to `VarChar(50)`.
  - You are about to alter the column `status` on the `pagamentodespesaviagem` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(2))` to `VarChar(50)`.
  - You are about to alter the column `forma` on the `pagamentodespesaviagem` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(4))` to `VarChar(50)`.
  - You are about to drop the column `valorTotal` on the `passageiroviagem` table. All the data in the column will be lost.
  - Added the required column `valor` to the `DespesaViagem` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `despesaviagem` DROP FOREIGN KEY `DespesaViagem_hotelId_fkey`;

-- DropForeignKey
ALTER TABLE `despesaviagem` DROP FOREIGN KEY `DespesaViagem_onibusId_fkey`;

-- DropForeignKey
ALTER TABLE `despesaviagem` DROP FOREIGN KEY `DespesaViagem_viagemId_fkey`;

-- DropIndex
DROP INDEX `DespesaViagem_hotelId_idx` ON `despesaviagem`;

-- DropIndex
DROP INDEX `DespesaViagem_onibusId_idx` ON `despesaviagem`;

-- DropIndex
DROP INDEX `DespesaViagem_status_dataVencimento_idx` ON `despesaviagem`;

-- DropIndex
DROP INDEX `DespesaViagem_viagemId_categoria_idx` ON `despesaviagem`;

-- DropIndex
DROP INDEX `PagamentoCliente_dataPagamento_idx` ON `pagamentocliente`;

-- DropIndex
DROP INDEX `PagamentoCliente_status_dataVencimento_idx` ON `pagamentocliente`;

-- DropIndex
DROP INDEX `PagamentoDespesaViagem_dataPagamento_idx` ON `pagamentodespesaviagem`;

-- DropIndex
DROP INDEX `PagamentoDespesaViagem_status_dataVencimento_idx` ON `pagamentodespesaviagem`;

-- AlterTable
ALTER TABLE `despesaviagem` ADD COLUMN `dataCriacao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `dataPagamento` DATETIME(3) NULL,
    ADD COLUMN `dataRealizacao` DATETIME(3) NULL,
    ADD COLUMN `valor` DECIMAL(10, 2) NOT NULL,
    MODIFY `categoria` VARCHAR(50) NOT NULL,
    MODIFY `descricao` VARCHAR(255) NOT NULL,
    MODIFY `status` VARCHAR(50) NOT NULL DEFAULT 'ABERTA',
    ALTER COLUMN `atualizadoEm` DROP DEFAULT;

-- AlterTable
ALTER TABLE `hotel` ADD COLUMN `imagem` VARCHAR(300) NULL;

-- AlterTable
ALTER TABLE `onibus` ADD COLUMN `imagem` VARCHAR(300) NULL;

-- AlterTable
ALTER TABLE `pagamentocliente` ADD COLUMN `descricao` VARCHAR(255) NULL,
    MODIFY `tipo` VARCHAR(50) NOT NULL,
    MODIFY `status` VARCHAR(50) NOT NULL DEFAULT 'PAGO',
    MODIFY `forma` VARCHAR(50) NULL,
    ALTER COLUMN `atualizadoEm` DROP DEFAULT;

-- AlterTable
ALTER TABLE `pagamentodespesaviagem` MODIFY `status` VARCHAR(50) NOT NULL DEFAULT 'PAGO',
    MODIFY `forma` VARCHAR(50) NULL,
    ALTER COLUMN `atualizadoEm` DROP DEFAULT;

-- AlterTable
ALTER TABLE `passageiroviagem` DROP COLUMN `valorTotal`;

-- CreateIndex
CREATE INDEX `DespesaViagem_viagemId_idx` ON `DespesaViagem`(`viagemId`);
