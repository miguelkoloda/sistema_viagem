"use strict";
// import prisma from "../config/prisma";
// type CriarPassageiroParams = {
//   viagemId: number | string;
//   poltrona: number | string;
//   nome: string;
//   cpf: string;
// };
// async function listar(filtros: any) {
//   const {viagemId} = filtros;
//   return prisma.passageiro.findMany({
//     where: {
//       viagemId: viagemId ?  Number(viagemId) : undefined
//     },
//     orderBy: {
//       poltrona: "asc",
//     },
//   });
// }
// async function criar({ viagemId, poltrona, nome, cpf }: CriarPassageiroParams) {
//   return prisma.passageiro.create({
//     data: {
//       viagemId: Number(viagemId),
//       poltrona: Number(poltrona),
//       nome,
//       cpf,
//     },
//   });
// }
// async function listarPorViagem(viagemId: number){
//   return prisma.passageiro.findMany({
//     where:{
//       viagemId
//     }
//   })
// }
// export { listar, criar, listarPorViagem };
