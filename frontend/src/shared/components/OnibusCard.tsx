import { Button, Card, CardActions, CardContent, CardMedia, Typography } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";

type OnibusCardType = { id: number; nome?: string | null; modelo?: string | null; capacidade: number; imagem?: string; onDeleteClick: (onibus: OnibusCardType) => void };

export default function OnibusCard(props: OnibusCardType) {
  return <Card variant="outlined" sx={{ height: "100%", borderColor: "#dce3ea", borderRadius: 2, boxShadow: "none" }}>
    {props.imagem ? <CardMedia sx={{ height: 112 }} image={props.imagem} title={props.nome || "Ônibus"} /> : <CardMedia sx={{ height: 90, bgcolor: "#edf3f7", color: "#64768b", display: "grid", placeItems: "center", "& svg": { fontSize: 32 } }}><DirectionsBusIcon /></CardMedia>}
    <CardContent sx={{ p: 2, pb: 1 }}>
      <Typography gutterBottom sx={{ fontSize: 15, fontWeight: 700, color: "#15263b" }}>{props.nome || "Ônibus"}</Typography>
      <Typography variant="body2" sx={{ color: "text.secondary", fontSize: 12 }}>{props.modelo || "Modelo não informado"} · {props.capacidade} lugares</Typography>
    </CardContent>
    <CardActions sx={{ px: 2, pb: 1.5, pt: 0, justifyContent: "flex-end" }}><Button size="small" startIcon={<DeleteIcon />} color="error" onClick={() => props.onDeleteClick(props)}>Remover</Button></CardActions>
  </Card>;
}
