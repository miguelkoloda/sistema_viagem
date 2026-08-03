import { Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import { ViagemService } from "../viagem/viagem.service";
import * as fs from "fs";
import * as path from "path";
import * as Handlebars from "handlebars";
import * as puppeteer from "puppeteer";
import { PassageiroService } from "../passageiro/passageiro.service";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class ReportService {

    constructor(
        private readonly viagemRepository: ViagemService,
        private readonly passageiroRepository: PassageiroService,
        private readonly configService: ConfigService,
    ) { }

    private toNumber(value: unknown) {
        return Number(value ?? 0);
    }

    private formatMoney(value: unknown) {
        return this.toNumber(value).toLocaleString("pt-BR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });
    }

    private templatePath(fileName: string) {
        const candidates = [
            path.join(__dirname, "templates", fileName),
            path.join(process.cwd(), "dist", "report", "templates", fileName),
            path.join(process.cwd(), "src", "report", "templates", fileName),
        ];
        const found = candidates.find((candidate) => fs.existsSync(candidate));
        if (!found) throw new InternalServerErrorException(`Template de relatório não encontrado: ${fileName}`);
        return found;
    }

    private registerHelpers() {
        Handlebars.registerHelper("formatDate", (date: unknown) => {
            if (!date) return "—";
            const parsed = new Date(date as string | number | Date);
            return Number.isNaN(parsed.getTime()) ? "—" : parsed.toLocaleDateString("pt-BR", { timeZone: "UTC" });
        });
    }

    private async renderPdf(html: string) {
        const browser = await puppeteer.launch({
            headless: true,
            args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
        });
        try {
            const page = await browser.newPage();
            await page.setContent(html, { waitUntil: "domcontentloaded" });
            await page.emulateMediaType("print");
            return await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true });
        } finally {
            await browser.close();
        }
    }

    async generateClientePdf(viagemId: number) {
        const passengers = await this.viagemRepository.getPassageiro(viagemId);

        const viagem = await this.viagemRepository.getById(viagemId);

        const templatePath = this.templatePath("clients-report.hbs");

        const source = fs.readFileSync(templatePath, "utf8");

        Handlebars.registerHelper("inc", function (value) {
            return Number(value) + 1;
        });

        this.registerHelpers();

        const template = Handlebars.compile(source);

        const html = template({
            passengers,
            viagem
        });

        return this.renderPdf(html);
    }

    async generatePoltronasPdf(viagemId: number) {
        const [viagem, vinculosOnibus, passageiros] = await Promise.all([
            this.viagemRepository.getById(viagemId),
            this.viagemRepository.getOnibus(viagemId),
            this.viagemRepository.getPassageiro(viagemId),
        ]);

        if (!viagem) throw new NotFoundException("Viagem nao encontrada");
        if (!vinculosOnibus.length) throw new NotFoundException("Nenhum onibus vinculado a esta viagem");

        const onibus = vinculosOnibus.map((vinculo) => {
            const capacidade = vinculo.onibus.capacidade;
            const passageirosDoOnibus = passageiros.filter((passageiro) => passageiro.onibusId === vinculo.onibusId);
            const poltronas = Array.from({ length: capacidade }, (_, index) => {
                const numero = index + 1;
                const passageiro = passageirosDoOnibus.find(
                    (item) => item.usaPoltrona && item.numeroPoltrona === numero,
                );
                return {
                    numero,
                    nome: passageiro?.cliente.nome || "",
                    documento: passageiro?.cliente.numeroDocumento || "",
                };
            });

            return {
                nome: vinculo.onibus.nome || vinculo.onibus.modelo || `Onibus #${vinculo.onibusId}`,
                modelo: vinculo.onibus.modelo || "",
                capacidade,
                ocupadas: passageirosDoOnibus.filter((item) => item.usaPoltrona && item.numeroPoltrona).length,
                poltronas,
            };
        });

        const source = fs.readFileSync(this.templatePath("seat-list-report.hbs"), "utf8");
        this.registerHelpers();
        const html = Handlebars.compile(source)({ viagem, onibus, geradoEm: new Date() });
        return this.renderPdf(html);
    }

    async generateReciboPdf(
        viagemId: number,
        passageiroId: number,
    ) {
        const viagem = await this.viagemRepository.getById(viagemId);

        const passageiro = await this.passageiroRepository.listarPorId(
            viagemId,
            passageiroId,
        );

        if (!viagem) throw new NotFoundException("Viagem não encontrada");
        if (!passageiro) throw new NotFoundException("Passageiro não encontrado nesta viagem");

        const reportTemplatePath = this.templatePath("clients-recibo-report.hbs");
        const reciboTemplatePath = this.templatePath("recibo-template.hbs");

        const reportSource = fs.readFileSync(reportTemplatePath, "utf8");
        const reciboSource = fs.readFileSync(reciboTemplatePath, "utf8");

        this.registerHelpers();

        const reportTemplate = Handlebars.compile(reportSource);
        const reciboTemplate = Handlebars.compile(reciboSource);
        const registros = (passageiro as any).pagamentoCliente ?? [];
        const valorTotal = this.toNumber(registros.find((pagamento: any) => pagamento.tipo === "VALOR_TOTAL")?.valor);
        const pagamentos = registros.filter((pagamento: any) => pagamento.tipo !== "VALOR_TOTAL");
        const valorPago = pagamentos
            .filter((pagamento: any) => pagamento.status === "PAGO")
            .reduce((total: number, pagamento: any) => total + this.toNumber(pagamento.valor), 0);
        const proximoPagamento = pagamentos.find((pagamento: any) => pagamento.status === "PENDENTE");
        const saldo = Math.max(0, valorTotal - valorPago);
        const hospedagem = (passageiro as any).cliente?.hospedagem?.[0];

        const reciboData = {
            codigo: passageiro?.cliente.id,
            dataEmissao: new Date(),
            cliente: passageiro?.cliente,
            viagem,
            cidade: "—",
            localEmbarque: "—",
            hospedagem: hospedagem ? `${hospedagem.apartamento.hotel.nome} · quarto ${hospedagem.apartamento.numero}` : "Não informada",
            refeicoes: "Não informado",
            valorTotal: this.formatMoney(valorTotal),
            valorPago: this.formatMoney(valorPago),
            saldo: this.formatMoney(saldo),
            proximoPagamento: proximoPagamento ? this.formatMoney(proximoPagamento.valor) : "—",
            vencimento: proximoPagamento?.dataVencimento,
            poltrona: passageiro?.usaPoltrona === false ? "Sem poltrona" : passageiro?.numeroPoltrona ?? "-",
            observacoes: "Cliente devera comparecer ao local de embarque com 30 minutos de antecedencia.",
            coordenadorNome: this.configService.get<string>("COORDENADOR_NOME", "Não informado"),
            coordenadorWhatsapp: this.configService.get<string>("COORDENADOR_WHATSAPP", "Não informado"),
        };

        const html = reportTemplate({
            reciboCliente: reciboTemplate({
                ...reciboData,
                via: "VIA DO CLIENTE",
            }),
            reciboCoordenador: reciboTemplate({
                ...reciboData,
                via: "VIA DO COORDENADOR",
            }),
        });

        return this.renderPdf(html);
    }

}
