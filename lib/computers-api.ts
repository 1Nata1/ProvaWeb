export type Computer = {
  id: string;
  marca: string;
  modelo: string;
};

const configuredUrl = process.env.NEXT_PUBLIC_MOCKAPI_URL?.trim();

function getCollectionUrl() {
  if (!configuredUrl || configuredUrl.includes("SEU-PROJETO")) {
    throw new Error(
      "Configure NEXT_PUBLIC_MOCKAPI_URL com a URL do recurso computadores no MockAPI.",
    );
  }

  return configuredUrl.replace(/\/+$/, "");
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(detail || `A API respondeu com o status ${response.status}.`);
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export const computersApi = {
  list: () => request<Computer[]>(getCollectionUrl()),
  create: (computer: Omit<Computer, "id">) =>
    request<Computer>(getCollectionUrl(), {
      method: "POST",
      body: JSON.stringify(computer),
    }),
  update: (id: string, computer: Omit<Computer, "id">) =>
    request<Computer>(`${getCollectionUrl()}/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(computer),
    }),
  remove: (id: string) =>
    request<void>(`${getCollectionUrl()}/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }),
};
