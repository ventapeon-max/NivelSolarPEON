import { useState } from "react";
import { ChevronsUpDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { PAISES } from "@/data/paises";

export default function SelectorPais({ pais, onChange }) {
  const [abierto, setAbierto] = useState(false);
  const actual = PAISES.find((p) => p.id === pais);
  return (
    <Popover open={abierto} onOpenChange={setAbierto}>
      <PopoverTrigger asChild>
        <button
          aria-label="Elegir país"
          className="mb-1.5 flex w-full items-center justify-between gap-1 rounded-md border border-[#0066cc] bg-[#0066cc] px-2 py-1.5 text-[12px] font-bold text-white"
        >
          <span className="truncate">{actual?.nombre}</span>
          <ChevronsUpDown className="h-3.5 w-3.5 shrink-0" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[220px] p-0">
        <Command>
          <CommandInput placeholder="Escribí el nombre del país..." />
          <CommandList>
            <CommandEmpty>Sin resultados</CommandEmpty>
            {PAISES.map((p) => (
              <CommandItem
                key={p.id}
                value={p.nombre}
                onSelect={() => {
                  onChange(p.id);
                  setAbierto(false);
                }}
                className={pais === p.id ? "font-bold" : ""}
              >
                {p.nombre}
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
