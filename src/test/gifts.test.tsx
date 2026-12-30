import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { GiftDialog } from "@/components/wedding/GiftDialog";
import { pix } from "@/data/pix";
import { createStaticPixPayload } from "@/lib/pix";

const gift = { id: "teste", title: "Teste", image: "/teste.webp", priceInCents: 12905 };
const receiver = { key: "teste@example.com", merchantName: "Teste", merchantCity: "Recife" };
const original = { ...pix };

afterEach(() => {
  cleanup();
  Object.assign(pix, original);
});

describe("Presentes via Pix", () => {
  it("permite repetir a escolha sem expor um Pix real na demonstração", () => {
    Object.assign(pix, receiver);
    render(<GiftDialog gift={{ ...gift, demo: true }} />);
    const trigger = screen.getByRole("button");
    for (let i = 0; i < 2; i++) {
      fireEvent.click(trigger);
      expect(screen.getByTitle("QR Code de teste")).toBeInTheDocument();
      const input = screen.getByLabelText<HTMLInputElement>("Código de teste");
      expect(input.value).toMatch(/^DEMONSTRAÇÃO .*Teste .*129,05/);
      expect(input.value).not.toContain(receiver.key);
      fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
      expect(screen.queryByRole("dialog")).toBeNull();
    }
  });

  it("não oferece pagamento sem recebedor", () => {
    Object.assign(pix, receiver, { key: "" });
    render(<GiftDialog gift={gift} />);
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByText(/Pix ainda não está disponível/)).toBeInTheDocument();
    expect(screen.queryByTitle("QR Code Pix")).toBeNull();
  });

  it("inclui o preço do presente com os centavos no Pix", () => {
    Object.assign(pix, receiver);
    render(<GiftDialog gift={gift} />);
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByTitle("QR Code Pix")).toBeInTheDocument();
    const input = screen.getByLabelText<HTMLInputElement>("Pix Copia e Cola");
    expect(input.value).toContain("53039865406129.055802BR");
  });

  it.each([0, -1, 1.5, NaN, Infinity])("rejeita preço inválido %s", (priceInCents) => {
    expect(() => createStaticPixPayload({ ...receiver, priceInCents })).toThrow(RangeError);
  });
});
