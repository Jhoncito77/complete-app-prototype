import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { addReview } from "@/lib/petcare/store";
import { FormField } from "./common";
import { RatingInput } from "./Rating";

const MAX_COMMENT = 300;

export function ReviewDialog({
  open,
  onOpenChange,
  requestId,
  ownerId,
  providerName,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  requestId: string;
  ownerId: string;
  providerName: string;
}) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | undefined>();

  function close(o: boolean) {
    if (!o) {
      setRating(0);
      setComment("");
      setError(undefined);
    }
    onOpenChange(o);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (rating === 0) {
      setError("Elige de 1 a 5 estrellas.");
      return;
    }
    const res = addReview({ requestId, ownerId, rating, comment });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    toast.success("¡Gracias! Tu reseña ya es visible en el perfil del proveedor.");
    close(false);
  }

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-h3">Calificar a {providerName}</DialogTitle>
          <DialogDescription>
            Tu opinión ayuda a otros propietarios a elegir. Solo puedes calificar una vez por
            servicio.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} noValidate className="space-y-4">
          <FormField id="review-rating" label="¿Cómo fue el servicio?" error={error}>
            <RatingInput
              id="review-rating"
              value={rating}
              invalid={!!error}
              onChange={(v) => {
                setRating(v);
                setError(undefined);
              }}
            />
          </FormField>
          <FormField
            id="review-comment"
            label="Comentario"
            optional
            hint={`${comment.length}/${MAX_COMMENT} caracteres`}
          >
            <Textarea
              id="review-comment"
              value={comment}
              maxLength={MAX_COMMENT}
              rows={4}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Cuéntanos qué te gustó o qué podría mejorar"
            />
          </FormField>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => close(false)}>
              Cancelar
            </Button>
            <Button type="submit">Publicar reseña</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
