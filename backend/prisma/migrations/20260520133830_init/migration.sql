-- CreateTable
CREATE TABLE `Cliente` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(150) NOT NULL,
    `dataNascimento` DATETIME(3) NULL,
    `tipoDocumento` ENUM('CPF', 'CERTIDAO_NASCIMENTO', 'RG') NULL,
    `numeroDocumento` VARCHAR(50) NULL,
    `telefone` VARCHAR(20) NULL,
    `email` VARCHAR(150) NULL,
    `responsavelId` INTEGER NULL,

    UNIQUE INDEX `Cliente_tipoDocumento_numeroDocumento_key`(`tipoDocumento`, `numeroDocumento`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Onibus` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(100) NULL,
    `modelo` VARCHAR(100) NULL,
    `capacidade` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Viagem` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(150) NOT NULL,
    `destino` VARCHAR(150) NULL,
    `dataSaida` DATETIME(3) NOT NULL,
    `dataRetorno` DATETIME(3) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Hotel` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(150) NOT NULL,
    `endereco` VARCHAR(255) NULL,
    `cidade` VARCHAR(100) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Apartamento` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `numero` VARCHAR(20) NOT NULL,
    `capacidade` INTEGER NOT NULL,
    `hotelId` INTEGER NOT NULL,

    UNIQUE INDEX `Apartamento_hotelId_numero_key`(`hotelId`, `numero`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ViagemOnibus` (
    `viagemId` INTEGER NOT NULL,
    `onibusId` INTEGER NOT NULL,

    PRIMARY KEY (`viagemId`, `onibusId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ViagemHotel` (
    `viagemId` INTEGER NOT NULL,
    `hotelId` INTEGER NOT NULL,

    PRIMARY KEY (`viagemId`, `hotelId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PassageiroViagem` (
    `viagemId` INTEGER NOT NULL,
    `onibusId` INTEGER NOT NULL,
    `clienteId` INTEGER NOT NULL,
    `numeroPoltrona` INTEGER NULL,
    `usaPoltrona` BOOLEAN NOT NULL DEFAULT true,

    UNIQUE INDEX `PassageiroViagem_viagemId_onibusId_numeroPoltrona_key`(`viagemId`, `onibusId`, `numeroPoltrona`),
    UNIQUE INDEX `PassageiroViagem_viagemId_clienteId_key`(`viagemId`, `clienteId`),
    PRIMARY KEY (`viagemId`, `onibusId`, `clienteId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Hospedagem` (
    `viagemId` INTEGER NOT NULL,
    `apartamentoId` INTEGER NOT NULL,
    `clienteId` INTEGER NOT NULL,

    UNIQUE INDEX `Hospedagem_viagemId_clienteId_key`(`viagemId`, `clienteId`),
    PRIMARY KEY (`viagemId`, `apartamentoId`, `clienteId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Cliente` ADD CONSTRAINT `Cliente_responsavelId_fkey` FOREIGN KEY (`responsavelId`) REFERENCES `Cliente`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Apartamento` ADD CONSTRAINT `Apartamento_hotelId_fkey` FOREIGN KEY (`hotelId`) REFERENCES `Hotel`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ViagemOnibus` ADD CONSTRAINT `ViagemOnibus_viagemId_fkey` FOREIGN KEY (`viagemId`) REFERENCES `Viagem`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ViagemOnibus` ADD CONSTRAINT `ViagemOnibus_onibusId_fkey` FOREIGN KEY (`onibusId`) REFERENCES `Onibus`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ViagemHotel` ADD CONSTRAINT `ViagemHotel_viagemId_fkey` FOREIGN KEY (`viagemId`) REFERENCES `Viagem`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ViagemHotel` ADD CONSTRAINT `ViagemHotel_hotelId_fkey` FOREIGN KEY (`hotelId`) REFERENCES `Hotel`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PassageiroViagem` ADD CONSTRAINT `PassageiroViagem_viagemId_onibusId_fkey` FOREIGN KEY (`viagemId`, `onibusId`) REFERENCES `ViagemOnibus`(`viagemId`, `onibusId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PassageiroViagem` ADD CONSTRAINT `PassageiroViagem_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `Cliente`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Hospedagem` ADD CONSTRAINT `Hospedagem_viagemId_fkey` FOREIGN KEY (`viagemId`) REFERENCES `Viagem`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Hospedagem` ADD CONSTRAINT `Hospedagem_apartamentoId_fkey` FOREIGN KEY (`apartamentoId`) REFERENCES `Apartamento`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Hospedagem` ADD CONSTRAINT `Hospedagem_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `Cliente`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
