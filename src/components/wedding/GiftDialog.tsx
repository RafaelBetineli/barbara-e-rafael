import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { giftPrice, type Gift } from "@/data/gifts";
import { giftPix, pix } from "@/data/pix";
import { GiftCard } from "./GiftList";

export function GiftDialog({ gift }: { gift: Gift }) {
  const [feedback, setFeedback] = useState("");
  const code = gift.demo
    ? `DEMONSTRAÇÃO · ${gift.title} · ${giftPrice(gift)} · Sem valor para pagamento`
    : giftPix(gift.priceInCents);

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback(gift.demo ? "Código de teste copiado!" : "Código Pix copiado!");
    } catch {
      setFeedback("Selecione e copie o código no campo acima.");
    }
  }

  return (
    <Dialog onOpenChange={() => setFeedback("")}>
      <DialogTrigger asChild>
        <button
          type="button"
          id={gift.id}
          className="scroll-mt-8 self-start rounded-2xl target:ring-2 target:ring-primary target:ring-offset-4"
          aria-label={`Presentear com ${gift.title} por ${giftPrice(gift)}`}
        >
          <GiftCard gift={gift} />
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[92dvh] w-[calc(100%_-_2rem)] max-w-md overflow-y-auto rounded-3xl bg-card p-6 sm:p-8">
        <DialogHeader className="sm:text-center">
          <DialogTitle className="font-display text-2xl">
            {gift.title} · {giftPrice(gift)}
          </DialogTitle>
          <DialogDescription>
            {gift.demo
              ? "Simulação de Pix. O QR Code e o código de teste contêm apenas texto e não geram cobrança."
              : code
                ? "Escaneie ou copie o código no app do seu banco. Confira o valor e o destinatário antes de confirmar."
                : "O Pix ainda não está disponível para este presente."}
          </DialogDescription>
        </DialogHeader>
        {code && (
          <>
            <QRCodeSVG
              className="mx-auto max-w-full"
              value={code}
              size={208}
              level="M"
              marginSize={4}
              title={gift.demo ? "QR Code de teste" : "QR Code Pix"}
            />
            {!gift.demo && <p className="text-center text-sm">Recebedor: {pix.merchantName}</p>}
            <input
              aria-label={gift.demo ? "Código de teste" : "Pix Copia e Cola"}
              className="min-w-0 w-full rounded-xl border bg-background p-3 text-sm"
              readOnly
              value={code}
              onFocus={(e) => e.currentTarget.select()}
            />
            <button
              type="button"
              onClick={() => void copy(code)}
              className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
            >
              {gift.demo ? "Copiar código de teste" : "Copiar código Pix"}
            </button>
            <p className="min-h-5 text-center text-sm" role="status">
              {feedback}
            </p>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
