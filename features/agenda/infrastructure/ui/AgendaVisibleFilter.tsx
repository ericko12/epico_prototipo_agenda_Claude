"use client";
import { Autocomplete, Paper, Stack, TextField, MenuItem, Button } from "@mui/material";
import { ColorsEpico } from "@/features/common/domain/enums/ColorsEpico";
import { useAgenda } from "@/features/agenda/application/AgendaContext";
import { OBJETIVOS_VISITA, RESULTADOS_VISITA } from '@/src/lib/catalogosAgendaVisitas';
import { OwnerId } from "@/features/agenda/domain/agenda.types";

export const AgendaVisibleFilter = () => {
  const a = useAgenda();
  const options = (Object.entries(a.profiles) as [OwnerId, { label: string }][])
    .map(([id, p]) => ({ id, label: p.label }));

  const selected = options.find((x) => x.id === a.owner) ?? null;

  return (
    <Paper
      elevation={0}
      sx={{
        mt: 1,
        p: 0.75,
        border: `1px solid ${ColorsEpico.ColorLightBlueishGray}`,
        borderRadius: "8px",
        bgcolor: ColorsEpico.ColorWhite,
      }}
    >
      <Stack direction={{ xs: "column", md: "row" }} alignItems={{ xs: "stretch", md: "center" }} gap={1.25}>
        <Autocomplete
          size="small"
          options={options}
          value={selected}
          disabled={a.role === "advisor"}
          onChange={(_, option) => option && a.setOwner(option.id)}
          getOptionLabel={(option) => option.label}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          sx={{ minWidth: { xs: "100%", md: 320 }, maxWidth: { md: 460 } }}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Agenda visible"
              placeholder="Buscar asesor"
            />
          )}
          noOptionsText="Sin coincidencias"
        />
      </Stack>
      <Stack direction={{xs:'column',md:'row'}} gap={1} sx={{mt:1,flexWrap:'wrap'}}>
        <TextField select size="small" label="Objetivo" value={a.commercialFilters.objective} onChange={e=>a.setCommercialFilters(p=>({...p,objective:e.target.value}))} sx={{minWidth:180}}><MenuItem value="">Todos</MenuItem>{OBJETIVOS_VISITA.map(o=><MenuItem key={o.codigo} value={o.codigo}>{o.nombre}</MenuItem>)}</TextField>
        <TextField select size="small" label="Resultado" value={a.commercialFilters.result} onChange={e=>a.setCommercialFilters(p=>({...p,result:e.target.value}))} sx={{minWidth:160}}><MenuItem value="">Todos</MenuItem>{RESULTADOS_VISITA.map(o=><MenuItem key={o.codigo} value={o.codigo}>{o.nombre}</MenuItem>)}<MenuItem value="SIN_CAPTURAR">Sin capturar</MenuItem></TextField>
        <TextField select size="small" label="Propuesta comercial" value={a.commercialFilters.quote} onChange={e=>a.setCommercialFilters(p=>({...p,quote:e.target.value,number:e.target.value==='without'?'':p.number}))} sx={{minWidth:180}}><MenuItem value="">Todas</MenuItem><MenuItem value="with">Con propuesta registrada</MenuItem><MenuItem value="without">Sin propuesta registrada</MenuItem></TextField>
        <TextField size="small" label="Número de cotización" disabled={a.commercialFilters.quote==='without'} value={a.commercialFilters.number} onChange={e=>a.setCommercialFilters(p=>({...p,number:e.target.value}))}/>
        <Button size="small" onClick={()=>a.setCommercialFilters({objective:'',result:'',quote:'',number:''})}>Limpiar filtros</Button>
      </Stack>
    </Paper>
  );
};
