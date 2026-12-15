import React, { useState, useEffect } from "react";
import { client, authSettings } from "./supabase.mjs";
export default function Auth({ children }) {
  const [session, setSession] = useState(undefined),
    [mode, setMode] = useState("login"),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [notice, setNotice] = useState(""),
    [email, setEmail] = useState(""),
    [password, setPassword] = useState("");
  useEffect(() => {
    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((event, s) => {
      setSession(s);
      if (event === "SIGNED_OUT") {
        setMode("login");
        setPassword("");
        setNotice("");
      }
    });
    return () => subscription.unsubscribe();
  }, []);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const credentials = { email: email.trim(), password };
      if (mode === "create") {
        const config = await authSettings();
        if (config.mailer_autoconfirm !== false || config.disable_signup)
          throw Error(
            "A confirmação por e-mail precisa estar habilitada no Supabase para o primeiro acesso.",
          );
        const { error } = await client.auth.signUp({
          ...credentials,
          options: { emailRedirectTo: window.location.origin + "/" },
        });
        if (error) throw error;
        setNotice(
          "Abra o e-mail de confirmação e clique no link. Depois, volte a esta página e entre com a senha criada.",
        );
        setMode("login");
      } else {
        const { error } = await client.auth.signInWithPassword(credentials);
        if (error) throw error;
      }
      setPassword("");
    } catch (e) {
      setError(
        {
          invalid_credentials: "E-mail ou senha incorretos.",
          email_not_confirmed: "Confirme o e-mail antes de entrar.",
          over_email_send_rate_limit:
            "Limite de envios atingido. Aguarde antes de tentar novamente.",
          weak_password: "Escolha uma senha mais forte.",
          user_already_exists: "Conta já cadastrada. Use Entrar.",
        }[e.code] || e.message,
      );
    } finally {
      setBusy(false);
    }
  }
  if (session) return children(session);
  return (
    <div className="auth">
      <section className="loginbox">
        <div className="botanical">
          <div className="brand">
            <div className="logo">✳</div>
            <div>
              SmartPlant<small>GESTÃO DE HORTAS</small>
            </div>
          </div>
          <svg viewBox="0 0 320 230" aria-hidden="true" fill="none">
            <circle cx="169" cy="115" r="102" fill="#29563d" />
            <circle cx="232" cy="53" r="26" fill="#f2ce81" />
            <path
              d="M25 208 Q135 155 295 208"
              stroke="#81b586"
              strokeWidth="3"
            />
            <path
              d="M155 185 C68 183 50 134 47 88 Q141 87 155 185Z"
              fill="#94c58c"
            />
            <path
              d="M159 159 Q162 66 270 80 Q263 153 159 159Z"
              fill="#c2e5a4"
            />
            <path d="M158 113 Q99 76 154 13 Q202 65 158 113Z" fill="#73a974" />
            <path
              d="M158 190 L156 49 M158 181 Q121 136 75 110 M158 158 Q199 116 244 96"
              stroke="#20462e"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
          <h2>Gestão de espaços verdes</h2>
          <p>Hortas, equipes e rotinas de rega do IFRJ.</p>
        </div>
        <div className="entry">
          {session === undefined ? (
            <p>Verificando sessão…</p>
          ) : (
            <>
              <h1>
                {mode === "login" ? "Entrar no SmartPlant" : "Primeiro acesso"}
              </h1>
              <p>
                {mode === "login"
                  ? "Use sua conta autorizada para acessar a base principal."
                  : "Use o mesmo e-mail da conta proprietária deste site. Confirme o cadastro pelo link recebido."}
              </p>
              {error && (
                <div className="error" role="alert">
                  {error}
                </div>
              )}
              {notice && (
                <div className="loading" role="status">
                  {notice}
                </div>
              )}
              <form onSubmit={submit}>
                <label>
                  E-mail
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </label>
                <label>
                  Senha
                  <input
                    type="password"
                    autoComplete={
                      mode === "create" ? "new-password" : "current-password"
                    }
                    minLength={mode === "create" ? 8 : 1}
                    placeholder={
                      mode === "create" ? "Mínimo de 8 caracteres" : ""
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </label>
                <button className="primary" disabled={busy}>
                  {busy
                    ? "Aguarde…"
                    : mode === "login"
                      ? "Entrar"
                      : "Criar conta"}
                </button>
              </form>
              <button
                className="outline full"
                disabled={busy}
                onClick={() => {
                  setMode(mode === "login" ? "create" : "login");
                  setPassword("");
                  setError("");
                  setNotice("");
                }}
              >
                {mode === "login" ? "Primeiro acesso" : "Voltar para entrar"}
              </button>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
