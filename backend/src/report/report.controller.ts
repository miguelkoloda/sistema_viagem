import { Controller, Get, Param, ParseIntPipe, Res } from "@nestjs/common";
import { Response } from "express";
import { ReportService } from "./report.service";

@Controller("reports")
export class ReportController {

    constructor(
        private readonly reportService: ReportService
    ) { }

    @Get("viagem/:id/passageiros/pdf")
    async passageirosPdf(
        @Param("id", ParseIntPipe) id: number,
        @Res() res: Response,
    ) {

        const pdf = await this.reportService.generateClientePdf(
            id
        );

        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename=passageiros-viagem-${id}.pdf`,
        });

        res.end(pdf);
    }

    @Get("viagem/:id/poltronas/pdf")
    async poltronasPdf(
        @Param("id", ParseIntPipe) id: number,
        @Res() res: Response,
    ) {
        const pdf = await this.reportService.generatePoltronasPdf(id);
        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename=poltronas-viagem-${id}.pdf`,
            "Content-Length": pdf.length,
        });
        res.end(pdf);
    }

    @Get("recibo/:viagemId/:passageiroId")
    async recibo(
        @Param("viagemId", ParseIntPipe) viagemId: number,
        @Param("passageiroId", ParseIntPipe) passageiroId: number,
        @Res() res: Response,
    ) {

        const pdf = await this.reportService.generateReciboPdf(
            viagemId,
            passageiroId,
        );

        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename=recibo-${viagemId}-${passageiroId}.pdf`,
            "Content-Length": pdf.length,
        });

        res.end(pdf);

    }
}
