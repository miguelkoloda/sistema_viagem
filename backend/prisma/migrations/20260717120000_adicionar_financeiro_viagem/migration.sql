-- AlterTable
ALTER TABLE `PassageiroViagem` ADD COLUMN `valorTotal` DECIMAL(10, 2) NOT NULL DEFAULT 0.00;

-- CreateTable
CREATE TABLE `PagamentoCliente` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `viagemId` INTEGER NOT NULL,
    `clienteId` INTEGER NOT NULL,
    `valor` DECIMAL(10, 2) NOT NULL,
    `tipo` ENUM('ENTRADA', 'PARCELA', 'QUITACAO', 'AJUSTE') NOT NULL DEFAULT 'PARCELA',
    `status` ENUM('PENDENTE', 'PAGO', 'CANCELADO') NOT NULL DEFAULT 'PAGO',
    `forma` ENUM('DINHEIRO', 'PIX', 'CARTAO_DEBITO', 'CARTAO_CREDITO', 'TRANSFERENCIA', 'OUTRO') NULL,
    `dataVencimento` DATETIME(3) NULL,
    `dataPagamento` DATETIME(3) NULL,
    `observacao` VARCHAR(255) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `PagamentoCliente_viagemId_clienteId_idx`(`viagemId`, `clienteId`),
    INDEX `PagamentoCliente_status_dataVencimento_idx`(`status`, `dataVencimento`),
    INDEX `PagamentoCliente_dataPagamento_idx`(`dataPagamento`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DespesaViagem` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `viagemId` INTEGER NOT NULL,
    `categoria` ENUM('HOTEL', 'ONIBUS', 'OUTRA') NOT NULL,
    `hotelId` INTEGER NULL,
    `onibusId` INTEGER NULL,
    `descricao` VARCHAR(150) NOT NULL,
    `valorTotal` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `status` ENUM('ABERTA', 'PARCIAL', 'PAGA', 'CANCELADA') NOT NULL DEFAULT 'ABERTA',
    `dataVencimento` DATETIME(3) NULL,
    `observacao` VARCHAR(255) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `DespesaViagem_viagemId_categoria_idx`(`viagemId`, `categoria`),
    INDEX `DespesaViagem_hotelId_idx`(`hotelId`),
    INDEX `DespesaViagem_onibusId_idx`(`onibusId`),
    INDEX `DespesaViagem_status_dataVencimento_idx`(`status`, `dataVencimento`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PagamentoDespesaViagem` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `despesaId` INTEGER NOT NULL,
    `valor` DECIMAL(10, 2) NOT NULL,
    `status` ENUM('PENDENTE', 'PAGO', 'CANCELADO') NOT NULL DEFAULT 'PAGO',
    `forma` ENUM('DINHEIRO', 'PIX', 'CARTAO_DEBITO', 'CARTAO_CREDITO', 'TRANSFERENCIA', 'OUTRO') NULL,
    `dataVencimento` DATETIME(3) NULL,
    `dataPagamento` DATETIME(3) NULL,
    `observacao` VARCHAR(255) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `PagamentoDespesaViagem_despesaId_idx`(`despesaId`),
    INDEX `PagamentoDespesaViagem_status_dataVencimento_idx`(`status`, `dataVencimento`),
    INDEX `PagamentoDespesaViagem_dataPagamento_idx`(`dataPagamento`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `PagamentoCliente` ADD CONSTRAINT `PagamentoCliente_viagemId_clienteId_fkey` FOREIGN KEY (`viagemId`, `clienteId`) REFERENCES `PassageiroViagem`(`viagemId`, `clienteId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DespesaViagem` ADD CONSTRAINT `DespesaViagem_viagemId_fkey` FOREIGN KEY (`viagemId`) REFERENCES `Viagem`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DespesaViagem` ADD CONSTRAINT `DespesaViagem_hotelId_fkey` FOREIGN KEY (`hotelId`) REFERENCES `Hotel`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DespesaViagem` ADD CONSTRAINT `DespesaViagem_onibusId_fkey` FOREIGN KEY (`onibusId`) REFERENCES `Onibus`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PagamentoDespesaViagem` ADD CONSTRAINT `PagamentoDespesaViagem_despesaId_fkey` FOREIGN KEY (`despesaId`) REFERENCES `DespesaViagem`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
