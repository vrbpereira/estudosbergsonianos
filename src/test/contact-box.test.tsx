import { QueryClient } from "@tanstack/react-query";
import { RouterProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

describe("Caixa de contato", () => {
  it("aponta o botão e o endereço para o e-mail do grupo", async () => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/"] }),
      context: { queryClient: new QueryClient() },
      defaultPreload: false,
    });
    await router.load();
    render(<RouterProvider router={router} />);

    await screen.findByText("estudosbergsonianos.ufabc@gmail.com");
    const links = screen.getAllByRole("link").filter((link) => link.getAttribute("href") === "mailto:estudosbergsonianos.ufabc@gmail.com");
    expect(links).toHaveLength(2);
  });
});
