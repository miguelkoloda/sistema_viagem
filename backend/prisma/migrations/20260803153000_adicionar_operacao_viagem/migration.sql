ALTER TABLE `viagem`
  ADD COLUMN `status` VARCHAR(30) NOT NULL DEFAULT 'PLANEJAMENTO',
  ADD COLUMN `localEmbarque` VARCHAR(255) NULL,
  ADD COLUMN `horarioEmbarque` DATETIME(3) NULL,
  ADD COLUMN `coordenadorNome` VARCHAR(150) NULL,
  ADD COLUMN `coordenadorTelefone` VARCHAR(20) NULL,
  ADD COLUMN `pontosParada` TEXT NULL,
  ADD COLUMN `observacoes` TEXT NULL;

ALTER TABLE `passageiroviagem`
  ADD COLUMN `statusEmbarque` VARCHAR(30) NOT NULL DEFAULT 'PENDENTE',
  ADD COLUMN `horarioEmbarque` DATETIME(3) NULL;
