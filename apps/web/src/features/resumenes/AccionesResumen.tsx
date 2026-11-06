import type { ResumenDto } from '@sv/shared';
import { FileArchive, FileCode2, MoreHorizontal } from 'lucide-react';
import { useToast } from '../../components/ui';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { descargar, mensajeError } from '../../lib/http';

/** Menú "⋯" del resumen diario: el XML enviado a SUNAT y el CDR con su respuesta. */
export function AccionesResumen({ r }: { r: ResumenDto }) {
  const toast = useToast();
  const nombre = r.identifier ?? `resumen ${r.id}`;
  const bajar = async (que: 'xml' | 'cdr') => {
    try {
      await descargar(`/resumenes/${r.id}/${que}`);
    } catch (err) {
      toast(mensajeError(err), 'error');
    }
  };

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={`Acciones de ${nombre}`} title="Acciones">
          <MoreHorizontal />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-52 [&_[role=menuitem]_svg]:text-primary [&_[data-disabled]_svg]:text-muted-foreground">
        <DropdownMenuItem disabled={!r.archivos.includes('xml')} onSelect={() => void bajar('xml')}>
          <FileCode2 /> Descargar XML
        </DropdownMenuItem>
        <DropdownMenuItem disabled={!r.archivos.includes('cdr')} onSelect={() => void bajar('cdr')}>
          <FileArchive /> Descargar CDR
        </DropdownMenuItem>
        {r.archivos.length < 2 && (
          <DropdownMenuLabel className="max-w-56 text-xs font-normal text-muted-foreground">
            {r.simulado
              ? 'Simulado: no se envió a SUNAT, así que no tiene XML ni CDR.'
              : r.archivos.includes('xml')
                ? 'El CDR estará disponible cuando SUNAT responda.'
                : 'Los archivos estarán disponibles cuando el resumen se envíe a SUNAT.'}
          </DropdownMenuLabel>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
