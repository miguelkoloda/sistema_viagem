import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface MunicipioIBGE {
  id: number;
  nome: string;
}

async function main() {
  const response = await fetch(
    'https://servicodados.ibge.gov.br/api/v1/localidades/estados/PR/municipios',
  );

  if (!response.ok) {
    throw new Error(
      `Erro ao buscar municípios do IBGE: ${response.status}`,
    );
  }

  const municipios = (await response.json()) as MunicipioIBGE[];

  const cidades = municipios.map((municipio) => ({
    nome: municipio.nome,
    uf: 'PR',
  }));

  const resultado = await prisma.cidade.createMany({
    data: cidades,
    skipDuplicates: true,
  });

  console.log(`${resultado.count} cidades cadastradas.`);
  console.log(`${municipios.length} cidades recebidas do IBGE.`);
}

main()
  .catch((error) => {
    console.error('Erro ao executar seed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });