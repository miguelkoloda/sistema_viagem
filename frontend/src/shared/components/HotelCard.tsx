import { Button, Card, CardActions, CardContent, CardMedia, Typography } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import HotelIcon from "@mui/icons-material/Hotel";

type HotelCardType = { id: number; nome: string; cidade?: string; endereco: string; imagem?: string; onDeleteClick: (hotel: HotelCardType) => void };

export default function HotelCard(props: HotelCardType) {
  return <Card variant="outlined" sx={{ height: "100%", borderColor: "#dce3ea", borderRadius: 2, boxShadow: "none" }}>
    {props.imagem ? <CardMedia sx={{ height: 112 }} image={props.imagem} title={props.nome} /> : <CardMedia sx={{ height: 90, bgcolor: "#edf3f7", color: "#64768b", display: "grid", placeItems: "center", "& svg": { fontSize: 32 } }}><HotelIcon /></CardMedia>}
    <CardContent sx={{ p: 2, pb: 1 }}>
      <Typography gutterBottom sx={{ fontSize: 15, fontWeight: 700, color: "#15263b" }}>{props.nome || "Hotel"}</Typography>
      <Typography variant="body2" sx={{ color: "text.secondary", fontSize: 12 }}>{props.cidade || "Cidade não informada"}{props.endereco ? ` · ${props.endereco}` : ""}</Typography>
    </CardContent>
    <CardActions sx={{ px: 2, pb: 1.5, pt: 0, justifyContent: "flex-end" }}><Button size="small" startIcon={<DeleteIcon />} color="error" onClick={() => props.onDeleteClick(props)}>Remover</Button></CardActions>
  </Card>;
}
