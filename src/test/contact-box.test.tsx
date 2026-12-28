import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ContactBox } from "@/components/site/ContactBox";

describe("Caixa de contato", () => {
  it("aponta o botão e o endereço para o e-mail do grupo", () => {
    render(<ContactBox />);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(2);
    for (const link of links) {
      expect(link).toHaveAttribute("href", "mailto:estudosbergsonianos.ufabc@gmail.com");
    }
    expect(screen.getByText("estudosbergsonianos.ufabc@gmail.com")).toBeInTheDocument();
  });
});
