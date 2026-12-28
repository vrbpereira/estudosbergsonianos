import { QueryClient } from "@tanstack/react-query";
import { RouterProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

describe("Página de reuniões", () => {
  it("usa o e-mail do grupo para participar", async () => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/reunioes"] }),
      context: { queryClient: new QueryClient() },
      defaultPreload: "none",
    });
    router.update({ path: "/reunioes" });
    await router.load();

    render(<RouterProvider router={router} />);

    const heading = await screen.findByRole("heading", { name: /Como participar/i });
    const section = heading.closest("section");
    if (!section) throw new Error("seção Como participar não encontrada");

    const link = within(section).getByRole("link", { name: /Escrever para a coordenação/i });
    expect(link).toHaveAttribute("href", "mailto:estudosbergsonianos.ufabc@gmail.com");
    expect(within(section).queryByText(/marine\.pereira@ufabc\.edu\.br/i)).not.toBeInTheDocument();
  });
});
