import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { client } from "./supabase.mjs";
import Auth from "./Auth.jsx";
import { erroCampoObrigatorio } from "./validacao.mjs";
import "./style.css";
const F = (key, label, type = "text", options, required = true) => ({
  key,
  label,
  type,
  options,
  required,
});
const schema = {
  espacos_verdes: {
    name: "Espaços verdes",
    single: "espaço verde",
    icon: "♧",
    fields: [
      F("nome", "Nome"),
      F("categoria", "Categoria", "select", ["horta", "jardim", "outro"]),
      F("localizacao", "Localização"),
      F("descricao", "Descrição", "textarea", null, false),
      F("culturas_plantios", "Culturas e plantios", "textarea"),
      F("coordenador_id", "Coordenador", "ref", "usuarios"),
      F("contatos", "Contato", "text", null, false),
      F("area_m2", "Área (m²)", "number", null, false),
    ],
    cols: ["nome", "categoria", "localizacao", "coordenador_id", "area_m2"],
  },
  usuarios: {
    name: "Pessoas",
    single: "pessoa",
    icon: "♙",
    fields: [
      F("nome", "Nome"),
      F("vinculo_ifrj", "Vínculo IFRJ", "select", [
        "servidor",
        "estudante",
        "terceirizado",
        "outro",
      ]),
      F("campus", "Campus"),
      F("identificador", "Identificador"),
      F("estado_conta", "Estado", "select", [
        "ativa",
        "pendente",
        "inativa",
        "bloqueada",
      ]),
      F("identificador_validado", "Identificador validado", "checkbox"),
    ],
    cols: ["nome", "vinculo_ifrj", "campus", "identificador", "estado_conta"],
  },
  participacoes_espaco: {
    name: "Participações",
    single: "participação",
    icon: "◎",
    fields: [
      F("usuario_id", "Pessoa", "ref", "usuarios"),
      F("espaco_id", "Espaço verde", "ref", "espacos_verdes"),
      F("papel", "Papel", "select", ["coordenador", "bolsista", "voluntário"]),
      F("data_inicio", "Início", "date"),
      F("situacao", "Situação", "select", ["ativa", "inativa"]),
    ],
    cols: ["usuario_id", "espaco_id", "papel", "data_inicio", "situacao"],
  },
  atividades_pontuais: {
    name: "Atividades",
    single: "atividade",
    icon: "☷",
    fields: [
      F("espaco_id", "Espaço verde", "ref", "espacos_verdes"),
      F("tipo", "Tipo", "select", [
        "plantio",
        "semeadura",
        "limpeza",
        "manutenção",
        "colheita",
        "mutirão",
      ]),
      F("titulo", "Título"),
      F("descricao", "Descrição", "textarea", null, false),
      F("data_hora", "Data e hora", "datetime-local"),
      F("prioridade", "Prioridade", "select", [
        "baixa",
        "média",
        "alta",
        "urgente",
      ]),
      F("situacao", "Situação", "select", [
        "Pendente",
        "Aceita",
        "Concluída",
        "Cancelada",
      ]),
    ],
    cols: [
      "titulo",
      "espaco_id",
      "tipo",
      "data_hora",
      "prioridade",
      "situacao",
    ],
  },
  rotinas_rega: {
    name: "Rotinas de rega",
    single: "rotina de rega",
    icon: "◉",
    fields: [
      F("espaco_id", "Espaço verde", "ref", "espacos_verdes"),
      F("dias_semana", "Dias da semana"),
      F("horario_turno", "Turno", "select", ["manhã", "tarde", "noite"]),
      F("orientacoes", "Orientações", "textarea"),
      F("ativa", "Ativa", "checkbox"),
    ],
    cols: ["espaco_id", "dias_semana", "horario_turno", "orientacoes", "ativa"],
  },
  ocorrencias_rega: {
    name: "Ocorrências de rega",
    single: "ocorrência de rega",
    icon: "✓",
    fields: [
      F("rotina_id", "Rotina", "ref", "rotinas_rega"),
      F("data_prevista", "Data prevista", "date"),
      F("situacao", "Situação", "select", [
        "Pendente",
        "Concluída",
        "Atrasada",
        "Cancelada",
      ]),
      F("observacao", "Observação", "textarea", null, false),
    ],
    cols: ["rotina_id", "data_prevista", "situacao", "observacao"],
  },
};
const blank = () => Object.fromEntries(Object.keys(schema).map((k) => [k, []]));
function App({ session }) {
  const [data, setData] = useState(blank),
    [ready, setReady] = useState(false),
    [page, setPage] = useState("home"),
    [query, setQuery] = useState(""),
    [scope, setScope] = useState(""),
    [modal, setModal] = useState(null),
    [detail, setDetail] = useState(null),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [toast, setToast] = useState("");
  const [role, setRole] = useState(null);
  const roles = {
    owner: "Proprietário",
    admin: "Administrador",
    coordenador: "Coordenador",
    bolsista: "Bolsista",
    voluntario: "Voluntário",
  };
  const manages = (t) =>
    role === "owner" ||
    role === "admin" ||
    (role === "coordenador" && !["usuarios", "espacos_verdes"].includes(t));
  const canUpdate = (t) =>
    manages(t) ||
    t === "atividades_pontuais" ||
    (t === "ocorrencias_rega" && role === "bolsista");
  async function advance(t, r) {
    const next =
      r.situacao === "Pendente" && t === "atividades_pontuais"
        ? "Aceita"
        : "Concluída";
    setBusy(true);
    setError("");
    try {
      const { data: changed, error } = await client
        .from(t)
        .update({ situacao: next })
        .eq("id", r.id)
        .eq("situacao", r.situacao)
        .select("id");
      if (error) throw error;
      if (!(await load())) return;
      if (!changed.length)
        throw Error("Registro alterado por outra pessoa ou sem permissão.");
      say("Situação atualizada.");
    } catch (e) {
      setError(problem(e));
    } finally {
      setBusy(false);
    }
  }
  const request = React.useRef(0);
  async function load() {
    const n = ++request.current;
    setBusy(true);
    setError("");
    try {
      const access = await client.rpc("smartplant_profile");
      if (access.error) throw access.error;
      if (!Object.hasOwn(roles, access.data)) {
        setReady(false);
        setData(blank());
        throw Error(
          "Conta sem perfil de acesso. Saia e entre com uma conta que tenha um perfil autorizado.",
        );
      }
      const entries = await Promise.all(
        Object.entries(schema).map(async ([t, s]) => {
          const columns = ["id", ...s.fields.map((f) => f.key)].join(",");
          let rows = [];
          for (;;) {
            const {
              data: part,
              error,
              count,
            } = await client
              .from(t)
              .select(columns, { count: "exact" })
              .order("id")
              .range(rows.length, rows.length + 499);
            if (error) throw Error(s.name + " — " + error.message);
            rows.push(...part);
            if (rows.length >= count || !part.length) break;
          }
          return [t, rows];
        }),
      );
      if (request.current === n) {
        setRole(access.data);
        const refreshed = Object.fromEntries(entries);
        setData(refreshed);
        setReady(true);
        return refreshed;
      }
    } catch (e) {
      if (request.current === n) setError(e.message);
    } finally {
      if (request.current === n) setBusy(false);
    }
  }
  useEffect(() => {
    load();
    return () => {
      request.current++;
    };
  }, []);
  function problem(e) {
    return (
      {
        23505: "Este identificador ou vínculo já existe. Confira os dados.",
        23503:
          "Há registros vinculados. Revise os vínculos antes de continuar.",
        42501: "A sua conta não tem permissão para esta operação.",
        23514: "Confira os valores e as opções selecionadas.",
        22001: "Um dos campos ultrapassa o tamanho permitido.",
      }[e.code] || e.message
    );
  }
  function say(s) {
    setToast(s);
    setTimeout(() => setToast(""), 3500);
  }
  function name(t, id) {
    const r = data[t]?.find((x) => x.id === Number(id));
    return r
      ? r.nome ||
          r.titulo ||
          (t === "rotinas_rega"
            ? name("espacos_verdes", r.espaco_id) + " · " + r.horario_turno
            : "#" + id)
      : "—";
  }
  function val(t, k, v) {
    const f = schema[t].fields.find((x) => x.key === k);
    if (f?.type === "ref") return name(f.options, v);
    if (typeof v === "boolean") return v ? "Sim" : "Não";
    if (f?.type === "date" || f?.type === "datetime-local")
      return v
        ? String(v)
            .replace("T", " ")
            .slice(0, 16)
            .split(" ")[0]
            .split("-")
            .reverse()
            .join("/") +
            (String(v).includes("T") ? " " + String(v).slice(11, 16) : "")
        : "—";
    return v ?? "—";
  }
  function navigate(p) {
    setPage(p);
    setQuery("");
    setScope("");
    setDetail(null);
    setError("");
  }
  function open(t, row = null, preset = {}) {
    setError("");
    const values = Object.fromEntries(
      schema[t].fields.map((f) => [
        f.key,
        row?.[f.key] ??
          preset[f.key] ??
          (f.type === "checkbox"
            ? f.key === "ativa"
            : f.type === "select"
              ? f.options[0]
              : ""),
      ]),
    );
    setModal({ t, row, values });
  }
  async function save(e) {
    e.preventDefault();
    const { t, row, values } = modal;
    const payload = {};
    for (const f of schema[t].fields) {
      const v = values[f.key];
      const aviso = erroCampoObrigatorio(f, v);
      if (aviso) {
        setError(aviso);
        return;
      }
      payload[f.key] =
        v === "" ? null : ["number", "ref"].includes(f.type) ? Number(v) : v;
    }
    setBusy(true);
    setError("");
    try {
      const req = row
        ? client
            .from(t)
            .update(payload)
            .eq("id", row.id)
            .select("id")
        : client.from(t).insert(payload).select("id");
      const { data: changed, error } = await req;
      if (error) throw error;
      if (!changed?.length)
        throw Error("Nenhum registro alterado. Confira as políticas RLS.");
      setModal(null);
      const loaded = await load();
      const saved = loaded?.[t]?.find((item) => item.id === changed[0].id);
      if (!saved) {
        setError(
          "O Supabase recebeu a gravação, mas não foi possível reler o registro #" +
            changed[0].id +
            " em public." +
            t +
            ". Clique em Atualizar antes de cadastrar novamente.",
        );
        return;
      }
      if (
        (t === "espacos_verdes" &&
          (saved.nome !== payload.nome ||
            saved.localizacao !== payload.localizacao)) ||
        (t === "usuarios" && saved.campus !== payload.campus)
      ) {
        setError(
          "Os valores lidos no Supabase diferem dos enviados. Confira o registro #" +
            saved.id +
            " em public." +
            t +
            ".",
        );
        return;
      }
      if (page === t) {
        setQuery("");
        setScope("");
      }
      say("Salvo no Supabase · public." + t + " · ID " + saved.id);
    } catch (e) {
      setError(problem(e));
    } finally {
      setBusy(false);
    }
  }
  async function remove(t, r) {
    if (busy) return;
    const routines = data.rotinas_rega.filter((x) =>
      t === "espacos_verdes"
        ? x.espaco_id === r.id
        : t === "rotinas_rega" && x.id === r.id,
    );
    const related =
      data.ocorrencias_rega.filter((x) =>
        routines.some((y) => y.id === x.rotina_id),
      ).length +
      (t === "espacos_verdes"
        ? routines.length +
          data.atividades_pontuais.filter((x) => x.espaco_id === r.id).length +
          data.participacoes_espaco.filter((x) => x.espaco_id === r.id).length
        : 0);
    if (
      !confirm(
        "Excluir da base principal: " +
          schema[t].single +
          " “" +
          (r.nome || r.titulo || "#" + r.id) +
          "”? " +
          (related
            ? "Isso também exclui " + related + " registro(s) vinculado(s). "
            : "") +
          "Esta ação é permanente.",
      )
    )
      return;
    setBusy(true);
    setError("");
    try {
      const { data: removed, error } = await client
        .from(t)
        .delete()
        .eq("id", r.id)
        .select("id");
      if (error) throw error;
      if (!removed?.length)
        throw Error("Registro indisponível ou exclusão não autorizada.");
      const refreshed = await load();
      if (refreshed && !refreshed[t].some((x) => x.id === r.id))
        say("Registro excluído.");
    } catch (e) {
      setError(problem(e));
    } finally {
      setBusy(false);
    }
  }
  const logout = () =>
    client.auth.signOut({ scope: "local" }).then(({ error }) => {
      if (error) setError(error.message);
    });
  if (!ready)
    return (
      <div className="auth">
        <section className="panel">
          <h2>SmartPlant</h2>
          <p role="status">
            {error || "Verificando acesso e carregando os espaços verdes…"}
          </p>
          {error && (
            <>
              <button className="primary" onClick={load}>
                Tentar novamente
              </button>{" "}
              <button className="outline" onClick={logout}>
                Sair da conta
              </button>
            </>
          )}
        </section>
      </div>
    );
  const active = data.participacoes_espaco.filter(
      (r) => r.situacao === "ativa",
    ),
    pending = data.atividades_pontuais.filter((r) => r.situacao === "Pendente"),
    watering = data.ocorrencias_rega.filter(
      (r) => r.situacao === "Pendente" || r.situacao === "Atrasada",
    );
  const gardenCards = (rows) => (
    <div className="gardens">
      {rows.map((r) => (
        <article className="garden" key={r.id}>
          <div className="garden-top">
            <span className="plant">♧</span>
            <span className="chip">{r.categoria}</span>
          </div>
          <h3>{r.nome}</h3>
          <p>⌖ {r.localizacao}</p>
          <p className="crops">{r.culturas_plantios}</p>
          <div className="garden-meta">
            <span>
              ♙{" "}
              {
                new Set(
                  active
                    .filter((x) => x.espaco_id === r.id)
                    .map((x) => x.usuario_id),
                ).size
              }{" "}
              membros
            </span>
            <span>{r.area_m2 ?? "—"} m²</span>
          </div>
          <button className="outline full" onClick={() => setDetail(r.id)}>
            Ver espaço
          </button>
        </article>
      ))}
    </div>
  );
  const table = (t, rows, compact = false) => (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {schema[t].cols.map((k) => (
              <th key={k}>
                {schema[t].fields.find((f) => f.key === k)?.label}
              </th>
            ))}
            {!compact && canUpdate(t) && <th>Ações</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              {schema[t].cols.map((k) => (
                <td key={k}>
                  {["situacao", "estado_conta", "prioridade", "papel"].includes(
                    k,
                  ) ? (
                    <span
                      className={
                        "chip " +
                        (["Pendente", "alta", "Atrasada", "urgente"].includes(
                          r[k],
                        )
                          ? "amber"
                          : "")
                      }
                    >
                      {val(t, k, r[k])}
                    </span>
                  ) : (
                    val(t, k, r[k])
                  )}
                </td>
              ))}
              {!compact && canUpdate(t) && (
                <td>
                  {manages(t) ? (
                    <div className="actions">
                      <button className="small" onClick={() => open(t, r)}>
                        Editar
                      </button>
                      <button
                        className="small danger"
                        onClick={() => remove(t, r)}
                      >
                        Excluir
                      </button>
                    </div>
                  ) : (t === "atividades_pontuais"
                      ? ["Pendente", "Aceita"]
                      : ["Pendente", "Atrasada"]
                    ).includes(r.situacao) ? (
                    <button
                      disabled={busy}
                      className="small"
                      onClick={() => advance(t, r)}
                    >
                      {t === "atividades_pontuais" && r.situacao === "Pendente"
                        ? "Aceitar"
                        : "Concluir"}
                    </button>
                  ) : (
                    "—"
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && <p className="empty">Nenhum registro encontrado.</p>}
    </div>
  );
  const selected = detail && data.espacos_verdes.find((x) => x.id === detail);
  return (
    <div className="app">
      <aside>
        <div className="brand">
          <div className="logo">✳</div>
          <div>
            SmartPlant<small>GESTÃO DE HORTAS</small>
          </div>
        </div>
        <div className="nav-label">GERENCIAMENTO</div>
        <nav>
          <button
            className={page === "home" ? "active" : ""}
            onClick={() => navigate("home")}
          >
            ▦ <span>Visão geral</span>
          </button>
          {Object.entries(schema).map(([t, s]) => (
            <button
              key={t}
              className={page === t ? "active" : ""}
              onClick={() => navigate(t)}
            >
              {s.icon} <span>{s.name}</span>
            </button>
          ))}
        </nav>
        <div className="side-bottom">
          <button
            className={page === "settings" ? "active" : ""}
            onClick={() => navigate("settings")}
          >
            ⚙ <span>Configurações</span>
          </button>
          <div className="side-status">
            <i /> {roles[role]}
          </div>
        </div>
      </aside>
      <main>
        <header>
          <div>
            <span className="crumb">
              SmartPlant /{" "}
              {page === "home"
                ? "Visão geral"
                : schema[page]?.name || "Configurações"}
            </span>
            <h1>
              {page === "home"
                ? "Visão geral"
                : schema[page]?.name || "Configurações"}
            </h1>
          </div>
          <div className="header-right">
            <button className="outline" disabled={busy} onClick={load}>
              Atualizar
            </button>
            <div className="avatar">SP</div>
          </div>
        </header>
        {role !== "owner" && (
          <div className="testnotice">
            <div>
              <strong>Base principal · {roles[role]}</strong>
              <div>
                {
                  {
                    admin:
                      "Você gerencia as seis tabelas originais. Alterações afetam todos os usuários.",
                    coordenador: "Gerencie a equipe, as atividades e as regas.",
                    bolsista:
                      "Aceite e conclua atividades e registre regas concluídas.",
                    voluntario:
                      "Aceite e conclua atividades. Os demais dados são de consulta.",
                  }[role]
                }
              </div>
            </div>
            <button className="outline" onClick={logout}>
              Sair da conta
            </button>
          </div>
        )}
        {error && !modal && (
          <div role="alert" className="error">
            {error}
          </div>
        )}
        {busy && <div className="loading">Carregando…</div>}
        {page === "settings" ? (
          <section className="panel settings">
            <h2>{roles[role]}</h2>
            <p>{session.user.email}</p>
            <p>BD2_Banco_dados_Espaco_Verde · Supabase</p>
            {Object.keys(schema).map((t) => (
              <div className="dbtarget" key={t}>
                {schema[t].name} · <code>public.{t}</code> ·{" "}
                {data[t].length}
              </div>
            ))}
            <p>
              {Object.values(data).reduce((sum, rows) => sum + rows.length, 0)}{" "}
              registros nas seis tabelas
            </p>
            <button className="outline" onClick={logout}>
              Sair da conta
            </button>
          </section>
        ) : page === "home" ? (
          <>
            <div className="welcome">
              <div>
                <div className="eyebrow">CULTIVE CONEXÕES</div>
                <h2>Um espaço para crescer juntos.</h2>
                <p>
                  Acompanhe suas hortas, organize equipes e cuide do que
                  importa.
                </p>
                <button
                  onClick={() => navigate("espacos_verdes")}
                  className="light"
                >
                  Explorar espaços
                </button>
              </div>
              <div className="leaf-art">❋</div>
            </div>
            <div className="stats">
              {[
                [
                  "Espaços verdes",
                  data.espacos_verdes.length,
                  "♧",
                  "espacos_verdes",
                ],
                [
                  "Membros ativos",
                  new Set(active.map((x) => x.usuario_id)).size,
                  "♙",
                  "participacoes_espaco",
                ],
                [
                  "Atividades pendentes",
                  pending.length,
                  "☷",
                  "atividades_pontuais",
                ],
                ["Regas pendentes", watering.length, "◉", "ocorrencias_rega"],
              ].map(([l, n, i, t]) => (
                <button className="stat" onClick={() => navigate(t)} key={t}>
                  <span className="stat-icon">{i}</span>
                  <span>{l}</span>
                  <strong>{n}</strong>
                  <small>Ver registros</small>
                </button>
              ))}
            </div>
            <div className="section-head">
              <div>
                <h2>Seus espaços verdes</h2>
                <p>Hortas e jardins cadastrados</p>
              </div>
              {manages("espacos_verdes") && (
                <button
                  className="primary"
                  onClick={() => open("espacos_verdes")}
                >
                  + Novo espaço
                </button>
              )}
            </div>
            {gardenCards(data.espacos_verdes)}
            <div className="section-head">
              <h2>Atividades pendentes</h2>
              <button
                className="outline"
                onClick={() => navigate("atividades_pontuais")}
              >
                Ver todas
              </button>
            </div>
            {table("atividades_pontuais", pending, true)}
          </>
        ) : (
          <>
            <div className="section-head">
              <p>
                {manages(page) ? "Gerencie" : "Consulte"}{" "}
                {schema[page].name.toLowerCase()} do SmartPlant.
              </p>
              {manages(page) && (
                <button className="primary" onClick={() => open(page)}>
                  + Novo registro
                </button>
              )}
            </div>
            <div className="dbtarget">
              Supabase · <code>public.{page}</code> ·{" "}
              {data[page].length} registros
            </div>
            <div className="filters">
              <input
                placeholder="Buscar registros…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {schema[page].fields.some((f) => f.key === "espaco_id") && (
                <select
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                >
                  <option value="">Todos os espaços</option>
                  {data.espacos_verdes.map((x) => (
                    <option value={x.id} key={x.id}>
                      {x.nome}
                    </option>
                  ))}
                </select>
              )}
            </div>
            {page === "espacos_verdes" &&
              gardenCards(
                data[page].filter((r) =>
                  JSON.stringify(r).toLowerCase().includes(query.toLowerCase()),
                ),
              )}
            {table(
              page,
              data[page].filter(
                (r) =>
                  (!scope || String(r.espaco_id) === scope) &&
                  schema[page].cols.some((k) =>
                    String(val(page, k, r[k]))
                      .toLowerCase()
                      .includes(query.toLowerCase()),
                  ),
              ),
            )}
          </>
        )}
      </main>
      {selected && (
        <div className="overlay" onClick={() => setDetail(null)}>
          <section
            className="dialog detail"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="section-head">
              <h2>{selected.nome}</h2>
              <button className="close" onClick={() => setDetail(null)}>
                ×
              </button>
            </div>
            <p>
              {selected.localizacao} · {selected.categoria}
            </p>
            <p>{selected.descricao}</p>
            <p>
              <b>Coordenador:</b> {name("usuarios", selected.coordenador_id)}
            </p>
            <p>
              <b>Culturas:</b> {selected.culturas_plantios}
            </p>
            <div className="section-head">
              <h3>Membros da horta</h3>
              {manages("participacoes_espaco") && (
                <button
                  className="primary"
                  onClick={() => {
                    setDetail(null);
                    open("participacoes_espaco", null, {
                      espaco_id: selected.id,
                    });
                  }}
                >
                  + Membro
                </button>
              )}
            </div>
            {table(
              "participacoes_espaco",
              data.participacoes_espaco.filter(
                (x) => x.espaco_id === selected.id,
              ),
              true,
            )}
            <h3>Atividades</h3>
            {table(
              "atividades_pontuais",
              data.atividades_pontuais.filter(
                (x) => x.espaco_id === selected.id,
              ),
              true,
            )}
            <h3>Rotinas de rega</h3>
            {table(
              "rotinas_rega",
              data.rotinas_rega.filter((x) => x.espaco_id === selected.id),
              true,
            )}
            <h3>Ocorrências de rega</h3>
            {table(
              "ocorrencias_rega",
              data.ocorrencias_rega.filter((x) =>
                data.rotinas_rega.some(
                  (r) => r.id === x.rotina_id && r.espaco_id === selected.id,
                ),
              ),
              true,
            )}
          </section>
        </div>
      )}
      {modal && (
        <div className="overlay">
          <section className="dialog">
            <div className="section-head">
              <h2>
                {modal.row ? "Editar" : "Cadastrar"} {schema[modal.t].single}
              </h2>
              <button
                className="close"
                onClick={() => {
                  setModal(null);
                  setError("");
                }}
              >
                ×
              </button>
            </div>
            {error && <div className="error" role="alert">{error}</div>}
            <div className="dbtarget">
              Base principal · Supabase ·{" "}
              <code>public.{modal.t}</code>
              {modal.row && " · ID " + modal.row.id}
            </div>
            <form onSubmit={save}>
              {schema[modal.t].fields.map((f) => {
                const v = modal.values[f.key],
                  change = (v) =>
                    setModal((m) => ({
                      ...m,
                      values: { ...m.values, [f.key]: v },
                    }));
                return (
                  <label key={f.key}>
                    {f.label}
                    {f.type === "checkbox" ? (
                      <input
                        type="checkbox"
                        checked={!!v}
                        onChange={(e) => change(e.target.checked)}
                      />
                    ) : f.type === "select" || f.type === "ref" ? (
                      <select
                        required={f.required}
                        value={v}
                        onChange={(e) => change(e.target.value)}
                      >
                        <option value="">Selecione</option>
                        {(f.type === "ref"
                          ? data[f.options]
                              .filter(
                                (r) =>
                                  f.key !== "coordenador_id" ||
                                  r.estado_conta === "ativa",
                              )
                              .map((r) => [
                                r.id,
                                name(f.options, r.id) +
                                  (f.options === "rotinas_rega"
                                    ? " · " + r.dias_semana + " #" + r.id
                                    : ""),
                              ])
                          : f.options.map((x) => [x, x])
                        ).map(([id, n]) => (
                          <option key={id} value={id}>
                            {n}
                          </option>
                        ))}
                      </select>
                    ) : f.type === "textarea" ? (
                      <textarea
                        required={f.required}
                        value={v}
                        onChange={(e) => change(e.target.value)}
                      />
                    ) : (
                      <input
                        required={f.required}
                        type={f.type}
                        min={f.type === "number" ? 0.01 : undefined}
                        max={f.key === "area_m2" ? 999999.99 : undefined}
                        step={
                          f.type === "number"
                            ? "0.01"
                            : f.type === "datetime-local"
                              ? "any"
                              : undefined
                        }
                        value={v}
                        onChange={(e) => change(e.target.value)}
                      />
                    )}
                  </label>
                );
              })}
              <button className="primary" disabled={busy}>
                {busy ? "Salvando…" : "Salvar registro"}
              </button>
            </form>
          </section>
        </div>
      )}
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")).render(
  <Auth>{(session) => <App key={session.user.id} session={session} />}</Auth>,
);
