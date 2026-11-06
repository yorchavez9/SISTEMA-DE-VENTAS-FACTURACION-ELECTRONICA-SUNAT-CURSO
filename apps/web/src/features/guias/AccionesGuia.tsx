import type { GuiaListaDto } from '@sv/shared';
import { Eye, FileArchive, FileCode2, FileDown, FileText, MoreHorizontal } from 'lucide-react';
import { formatoGuardado } from '../../components/HojaFlotante';
import { useToast } from '../../components/ui';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { descargar, mensajeError } from '../../lib/http';

/** Menú "⋯" de cada guía, como el de los comprobantes: detalle, PDF y descargas de PDF, XML y CDR. */
export function AccionesGuia({ g, alVer, alVerPdf }: { g: GuiaListaDto; alVer: () => void; alVerPdf: () => void }) {
  const toast = useToast();
  const hay = (a: 'pdf' | 'xml' | 'cdr') => g.archivos.includes(a);
  const bajar = async (a: 'pdf' | 'xml' | 'cdr') => {
    try {
      await descargar(`/guias/${g.id}/${a}${a === 'pdf' ? `?formato=${formatoGuardado()}` : ''}`);
    } catch (err) {
      toast(mensajeError(err), 'error');
    }
  };

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={`Acciones de la guía ${g.numeroCompleto ?? `${g.serie}-…`}`} title="Acciones">
          <MoreHorizontal />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-52 [&_[role=menuitem]_svg]:text-primary [&_[data-disabled]_svg]:text-muted-foreground">
        <DropdownMenuItem onSelect={alVer}>
          <Eye /> Ver detalle
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled={!hay('pdf')} onSelect={alVerPdf}>
          <FileText /> Ver PDF
        </DropdownMenuItem>
        <DropdownMenuItem disabled={!hay('pdf')} onSelect={() => void bajar('pdf')}>
          <FileDown /> Descargar PDF
        </DropdownMenuItem>
        <DropdownMenuItem disabled={!hay('xml')} onSelect={() => void bajar('xml')}>
          <FileCode2 /> Descargar XML
        </DropdownMenuItem>
        <DropdownMenuItem disabled={!hay('cdr')} onSelect={() => void bajar('cdr')}>
          <FileArchive /> Descargar CDR
        </DropdownMenuItem>
        {!hay('cdr') && (
          <DropdownMenuLabel className="max-w-56 text-xs font-normal text-muted-foreground">
            {g.simulado
              ? 'Simulada: no se envió a SUNAT, así que no tiene PDF, XML ni CDR.'
              : hay('pdf')
                ? 'El CDR estará disponible cuando SUNAT acepte la guía.'
                : 'Los archivos estarán disponibles cuando API-PRO registre la guía.'}
          </DropdownMenuLabel>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
