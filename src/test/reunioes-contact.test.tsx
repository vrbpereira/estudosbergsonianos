import { QueryClient } from "@tanstack/react-query";
import { RouterProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

describe("Página de reuniões", () => {
  it("não mostra a seção Como participar", async () => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/reunioes"] }),
      context: { queryClient: new QueryClient() },
      defaultPreload: false,
    });
    await router.load();

    render(<RouterProvider router={router} />);

    expect(await screen.findByRole("heading", { name: /Percurso de Leituras/i })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /Como participar/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Escrever para o grupo/i })).not.toBeInTheDocument();
  });
});
