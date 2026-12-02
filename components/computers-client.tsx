"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  ArrowDownUp,
  Laptop,
  LoaderCircle,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { computersApi, type Computer } from "@/lib/computers-api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function ComputersClient() {
  const [computers, setComputers] = useState<Computer[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Computer | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");

  const loadComputers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await computersApi.list();
      setComputers(data);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível carregar os computadores.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadComputers();
  }, [loadComputers]);

  const openNewForm = () => {
    setEditing(null);
    setMarca("");
    setModelo("");
    setError("");
    setFormOpen(true);
  };

  const openEditForm = (computer: Computer) => {
    setEditing(computer);
    setMarca(computer.marca);
    setModelo(computer.modelo);
    setError("");
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
    setMarca("");
    setModelo("");
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const values = { marca: marca.trim(), modelo: modelo.trim() };
      if (editing) {
        await computersApi.update(editing.id, values);
      } else {
        await computersApi.create(values);
      }
      closeForm();
      await loadComputers();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível salvar o computador.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(computer: Computer) {
    if (!window.confirm(`Excluir ${computer.marca} ${computer.modelo}?`)) return;
    setDeletingId(computer.id);
    setError("");
    try {
      await computersApi.remove(computer.id);
      setComputers((current) => current.filter((item) => item.id !== computer.id));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível excluir o computador.");
    } finally {
      setDeletingId(null);
    }
  }

  const filteredComputers = computers.filter((computer) =>
    `${computer.id} ${computer.marca} ${computer.modelo}`.toLocaleLowerCase("pt-BR").includes(query.toLocaleLowerCase("pt-BR")),
  );

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <header className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Laptop aria-hidden="true" size={23} />
            </div>
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Painel de inventário</p>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Computadores</h1>
              <p className="mt-1 text-sm text-muted-foreground">Gerencie os equipamentos cadastrados.</p>
            </div>
          </div>
          <Button onClick={openNewForm}>
            <Plus aria-hidden="true" size={17} />
            Novo computador
          </Button>
        </header>

        <section className="mb-6 grid gap-4 sm:grid-cols-2">
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-primary">
                <Laptop aria-hidden="true" size={19} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total de computadores</p>
                <p className="text-2xl font-semibold">{loading ? "—" : computers.length}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <ArrowDownUp aria-hidden="true" size={18} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Fonte de dados</p>
                <p className="text-base font-semibold">MockAPI</p>
              </div>
            </CardContent>
          </Card>
        </section>

        {formOpen && (
          <Card className="mb-6">
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle>{editing ? "Editar computador" : "Cadastrar computador"}</CardTitle>
              <Button variant="ghost" size="icon" aria-label="Fechar formulário" onClick={closeForm}>
                <X aria-hidden="true" size={18} />
              </Button>
            </CardHeader>
            <CardContent>
              <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
                <label className="space-y-2 text-sm font-medium">
                  Marca
                  <Input
                    value={marca}
                    onChange={(event) => setMarca(event.target.value)}
                    placeholder="Ex.: Lenovo"
                    maxLength={80}
                    required
                  />
                </label>
                <label className="space-y-2 text-sm font-medium">
                  Modelo
                  <Input
                    value={modelo}
                    onChange={(event) => setModelo(event.target.value)}
                    placeholder="Ex.: ThinkPad E14"
                    maxLength={100}
                    required
                  />
                </label>
                <div className="flex gap-2 sm:col-span-2 sm:justify-end">
                  <Button type="button" variant="outline" onClick={closeForm}>Cancelar</Button>
                  <Button type="submit" disabled={saving}>
                    {saving && <LoaderCircle aria-hidden="true" className="animate-spin" size={16} />}
                    {saving ? "Salvando..." : editing ? "Salvar alterações" : "Cadastrar"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Equipamentos cadastrados</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">Consulte e mantenha seu inventário atualizado.</p>
            </div>
            <div className="flex gap-2">
              <div className="relative min-w-0 flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" size={16} />
                <Input
                  className="pl-9"
                  placeholder="Buscar computador..."
                  aria-label="Buscar computador"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
              <Button variant="outline" size="icon" aria-label="Atualizar lista" onClick={() => void loadComputers()} disabled={loading}>
                <RefreshCw className={loading ? "animate-spin" : ""} aria-hidden="true" size={16} />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {error && (
              <div role="alert" className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-y bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="px-4 py-3 font-medium">ID</th>
                    <th className="px-4 py-3 font-medium">Marca</th>
                    <th className="px-4 py-3 font-medium">Modelo</th>
                    <th className="px-4 py-3 text-right font-medium">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {loading ? (
                    <tr><td colSpan={4} className="px-4 py-12 text-center text-muted-foreground">
                      <span className="inline-flex items-center gap-2"><LoaderCircle className="animate-spin" size={17} /> Carregando computadores...</span>
                    </td></tr>
                  ) : filteredComputers.length === 0 ? (
                    <tr><td colSpan={4} className="px-4 py-12 text-center">
                      <Laptop className="mx-auto mb-3 text-muted-foreground/60" size={28} />
                      <p className="font-medium">{query ? "Nenhum resultado encontrado" : "Nenhum computador cadastrado"}</p>
                      <p className="mt-1 text-muted-foreground">{query ? "Tente buscar por outra marca ou modelo." : "Cadastre o primeiro equipamento para começar."}</p>
                    </td></tr>
                  ) : filteredComputers.map((computer) => (
                    <tr key={computer.id} className="transition-colors hover:bg-muted/30">
                      <td className="px-4 py-4 font-mono text-xs text-muted-foreground">{computer.id}</td>
                      <td className="px-4 py-4 font-medium">{computer.marca}</td>
                      <td className="px-4 py-4">{computer.modelo}</td>
                      <td className="px-4 py-4">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="icon" aria-label={`Editar ${computer.marca} ${computer.modelo}`} onClick={() => openEditForm(computer)}>
                            <Pencil aria-hidden="true" size={16} />
                          </Button>
                          <Button
                            variant="destructive"
                            size="icon"
                            aria-label={`Excluir ${computer.marca} ${computer.modelo}`}
                            onClick={() => void handleDelete(computer)}
                            disabled={deletingId === computer.id}
                          >
                            {deletingId === computer.id ? <LoaderCircle className="animate-spin" size={16} /> : <Trash2 aria-hidden="true" size={16} />}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {!loading && filteredComputers.length > 0 && (
              <p className="mt-4 text-xs text-muted-foreground">
                Exibindo {filteredComputers.length} de {computers.length} computadores
              </p>
            )}
          </CardContent>
        </Card>
        <footer className="py-6 text-center text-xs text-muted-foreground">API Client de computadores · dados armazenados no MockAPI</footer>
      </div>
    </main>
  );
}
