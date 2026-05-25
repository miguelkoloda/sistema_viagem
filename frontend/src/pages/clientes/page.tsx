import {
    Box,
    Paper,
    Typography,
    Button,
    TextField,
    Stack,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    TableContainer,
    IconButton,
    Chip,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useCliente, useGetCliente } from "../../features/hooks/useCliente";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ConfirmDialog } from "../../shared/components/ConfirmDialog";
import { BackToDashboardButton } from "../../shared/components/BackToDashboardButton";

type TipoDocumento = "CPF" | "CERTIDAO_NASCIMENTO" | "RG" | "";

type ClienteForm = {
    nome: string;
    telefone: string;
    email: string;
    dataNascimento: string;
    tipoDocumento: TipoDocumento;
    numeroDocumento: string;
    responsavelId: number | null;
};

type Cliente = {
    id: number;
    nome: string;
};

export function ClientesPage() {
    const navigate = useNavigate();

    const { mutationCreateCliente, mutationRemoveCliente } = useCliente();

    const [dados, setDados] = useState<ClienteForm>({
        nome: "",
        telefone: "",
        email: "",
        dataNascimento: "",
        tipoDocumento: "",
        numeroDocumento: "",
        responsavelId: null,
    });

    const filters = useMemo(() => { }, []);
    const clientes = useGetCliente(filters).data;

    const [clienteSelecionado, setClienteSelecionado] = useState<Cliente | null>(
        null
    );


    function abrirConfirmacao(cliente: Cliente) {
        setClienteSelecionado(cliente);
    }

    function fecharConfirmacao() {
        setClienteSelecionado(null);
    }

    async function confirmarDelete() {
        if (!clienteSelecionado) return;

        await mutationRemoveCliente.mutateAsync(clienteSelecionado.id);

        fecharConfirmacao();
    }

    function formatarNascimentoComIdade(data?: string | null) {
        if (!data) return "-";

        const somenteData = data.split("T")[0];

        const [ano, mes, dia] = somenteData.split("-").map(Number);

        const hoje = new Date();

        let idade = hoje.getFullYear() - ano;

        const mesAtual = hoje.getMonth() + 1;
        const diaAtual = hoje.getDate();

        if (
            mesAtual < mes ||
            (mesAtual === mes && diaAtual < dia)
        ) {
            idade--;
        }

        const dataFormatada = `${String(dia).padStart(2, "0")}/${String(mes).padStart(2, "0")}/${ano}`;

        return `${dataFormatada} - ${idade} anos`;
    }

    function remove(id: number) {
        if (id < 0) return console.error("Não pode deletar um id nulo ou negativo!");

        mutationRemoveCliente.mutateAsync(id);
    }

    function onSubmit() {
        if (dados.nome === "") {
            return window.alert("Nome esta vazio!");
        }

        mutationCreateCliente.mutate(dados);
    }

    return (
        <>
            <Box
                sx={{
                    minHeight: "100vh",
                    width: "100%",
                    background:
                        "linear-gradient(135deg, #020617 0%, #0f172a 50%, #1e3a8a 100%)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    pt: 5,
                    px: 3,
                    pb: 5,
                }}
            >
                <BackToDashboardButton />
                <Paper
                    elevation={8}
                    sx={{
                        width: "100%",
                        maxWidth: 900,
                        p: 4,
                        borderRadius: 4,
                        backgroundColor: "rgba(255, 255, 255, 0.92)",
                    }}
                >
                    
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        
                        <Box
                            sx={{
                                width: 64,
                                height: 64,
                                borderRadius: 3,
                                backgroundColor: "primary.main",
                                color: "white",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                            }}
                        >
                            
                            <PersonIcon sx={{ fontSize: 36 }} />
                        </Box>

                        <Box>
                            <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }}>
                                Clientes
                            </Typography>

                            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                                Cadastre e gerencie os clientes do sistema.
                            </Typography>
                        </Box>
                    </Box>
                </Paper>

                <Paper
                    elevation={8}
                    sx={{
                        width: "100%",
                        maxWidth: 900,
                        mt: 4,
                        p: 4,
                        borderRadius: 4,
                        backgroundColor: "rgba(255, 255, 255, 0.92)",
                    }}
                >
                    <Typography component="h2" variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                        Novo cliente
                    </Typography>

                    <Stack spacing={2}>
                        <TextField label="Nome completo" fullWidth required
                            onChange={(e) =>
                                setDados((prev) => ({
                                    ...prev,
                                    nome: e.target.value
                                }))} />

                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: 2,

                                "@media (max-width: 700px)": {
                                    gridTemplateColumns: "1fr",
                                },
                            }}
                        >
                            <TextField label="Telefone" fullWidth onChange={(e) =>
                                setDados((prev) => ({
                                    ...prev,
                                    telefone: e.target.value
                                }))} />
                            <TextField label="Email" type="email" fullWidth onChange={(e) =>
                                setDados((prev) => ({
                                    ...prev,
                                    email: e.target.value
                                }))} />
                        </Box>

                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: 2,

                                "@media (max-width: 700px)": {
                                    gridTemplateColumns: "1fr",
                                },
                            }}
                        >
                            <TextField
                                label="Data de nascimento"
                                type="date"
                                fullWidth
                                slotProps={{
                                    inputLabel: {
                                        shrink: true,
                                    },
                                }}
                                onChange={(e) =>
                                    setDados((prev) => ({
                                        ...prev,
                                        dataNascimento: e.target.value.toString()
                                    }))}
                            />

                            <TextField
                                label="Tipo de documento"
                                select
                                fullWidth
                                defaultValue=""
                                slotProps={{
                                    select: {
                                        native: true,
                                    },
                                }}
                                onChange={(e) =>
                                    setDados((prev) => ({
                                        ...prev,
                                        tipoDocumento: e.target.value as TipoDocumento
                                    }))}
                            >
                                <option value="" disabled></option>
                                <option value="CPF">CPF</option>
                                <option value="RG">RG</option>
                                <option value="CERTIDAO_NASCIMENTO">Certidão de nascimento</option>
                            </TextField>
                        </Box>

                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: 2,

                                "@media (max-width: 700px)": {
                                    gridTemplateColumns: "1fr",
                                },
                            }}
                        >
                            <TextField label="Número do documento" fullWidth onChange={(e) =>
                                setDados((prev) => ({
                                    ...prev,
                                    numeroDocumento: e.target.value
                                }))} />

                            <TextField
                                label="Responsável"
                                fullWidth
                                placeholder="ID do responsável"
                                onChange={(e) =>
                                    setDados((prev) => ({
                                        ...prev,
                                        responsavelId: e.target.value === "" ? null : Number(e.target.value)
                                    }))}
                            />
                        </Box>

                        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
                            <Button
                                variant="contained"
                                startIcon={<AddIcon />}
                                sx={{
                                    borderRadius: 3,
                                    px: 3,
                                    py: 1,
                                    fontWeight: 700,
                                }}
                                onClick={() => onSubmit()}
                            >
                                Cadastrar cliente
                            </Button>
                        </Box>
                    </Stack>
                </Paper>

                <Paper
                    elevation={8}
                    sx={{
                        width: "100%",
                        maxWidth: 1100,
                        mt: 4,
                        p: 4,
                        borderRadius: 4,
                        backgroundColor: "rgba(255, 255, 255, 0.92)",
                    }}
                >
                    <Typography component="h2" variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                        Clientes cadastrados
                    </Typography>

                    <Stack spacing={2}>
                        {clientes?.map((cliente) => (
                            <Paper
                                key={cliente.id}
                                elevation={0}
                                sx={{
                                    p: 2.5,
                                    borderRadius: 3,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    backgroundColor: "rgba(255,255,255,0.85)",
                                }}
                            >
                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "flex-start",
                                        gap: 2,

                                        "@media (max-width: 700px)": {
                                            flexDirection: "column",
                                        },
                                    }}
                                >
                                    <Box sx={{ flex: 1 }}>
                                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                            {cliente.nome}
                                        </Typography>

                                        <Typography variant="body2" color="text.secondary">
                                            Cliente #{cliente.id}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <IconButton color="primary" onClick={() => navigate(`${cliente.id}`)}>
                                            <EditIcon />
                                        </IconButton>

                                        <IconButton color="error" onClick={() => abrirConfirmacao(cliente)}>
                                            <DeleteIcon />
                                        </IconButton>
                                    </Box>
                                </Box>

                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: "repeat(2, 1fr)",
                                        gap: 2,
                                        mt: 2,

                                        "@media (max-width: 700px)": {
                                            gridTemplateColumns: "1fr",
                                        },
                                    }}
                                >
                                    <Box>
                                        <Typography variant="caption" color="text.secondary">
                                            Telefone
                                        </Typography>
                                        <Typography sx={{ fontWeight: 600 }}>
                                            {cliente.telefone || "-"}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <Typography variant="caption" color="text.secondary">
                                            Email
                                        </Typography>
                                        <Typography sx={{ fontWeight: 600 }}>
                                            {cliente.email || "-"}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <Typography variant="caption" color="text.secondary">
                                            Data de nascimento
                                        </Typography>
                                        <Typography sx={{ fontWeight: 600 }}>
                                            {formatarNascimentoComIdade(cliente.dataNascimento) || "-"}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <Typography variant="caption" color="text.secondary">
                                            Documento
                                        </Typography>
                                        <Typography sx={{ fontWeight: 600 }}>
                                            {cliente.tipoDocumento
                                                ? `${cliente.tipoDocumento} - ${cliente.numeroDocumento}`
                                                : cliente.numeroDocumento || "-"}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <Typography variant="caption" color="text.secondary">
                                            Responsável
                                        </Typography>
                                        <Typography sx={{ fontWeight: 600 }}>
                                            {cliente.responsavelId || "-"}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Paper>
                        ))}
                    </Stack>
                </Paper>
            </Box>
            <ConfirmDialog
                open={!!clienteSelecionado}
                title="Excluir cliente"
                description={
                    clienteSelecionado
                        ? `Tem certeza que deseja excluir "${clienteSelecionado.nome}"? Essa ação não pode ser desfeita.`
                        : ""
                }
                confirmText="Excluir"
                cancelText="Cancelar"
                loading={mutationRemoveCliente.isPending}
                onClose={fecharConfirmacao}
                onConfirm={confirmarDelete}
            />
        </>
    );
}