/* ============================================================
   Produtos API client (frontend)
   Talks to the Node.js + Express + SQL Server backend.

   Backend routes (see src/modules/produtos/produto.routes.js):
     GET    {base}/produtos
     GET    {base}/produtos/codigo/{codigo}
     GET    {base}/produtos/categoria/{categoria}
     POST   {base}/produtos              body PascalCase
     PUT    {base}/produtos/{id}         body PascalCase
     DELETE {base}/produtos/{id}

   Rows come back PascalCase (Id, Nome, Codigo, Preco, Descricao,
   Quantidade, Avaliacao, Categoria). This client normalizes to
   camelCase for the UI and re-PascalCases on write.
   ============================================================ */

(function () {
  const BASE_URL = "http://localhost:3000/api";

  function fromApi(row) {
    if (!row || typeof row !== "object") return row;
    return {
      id:         row.Id         ?? row.id,
      codigo:     row.Codigo     ?? row.codigo,
      nome:       row.Nome       ?? row.nome,
      preco:      row.Preco      ?? row.preco,
      descricao:  row.Descricao  ?? row.descricao,
      quantidade: row.Quantidade ?? row.quantidade,
      avaliacao:  row.Avaliacao  ?? row.avaliacao,
      categoria:  row.Categoria  ?? row.categoria,
      imagem:     row.Imagem     ?? row.imagem ?? "",
    };
  }
  function toApi(p) {
    return {
      Nome:       p.nome,
      Codigo:     p.codigo,
      Preco:      p.preco,
      Descricao:  p.descricao,
      Quantidade: p.quantidade,
      Avaliacao:  p.avaliacao,
      Categoria:  p.categoria,
      Imagem:     p.imagem || null,
    };
  }

  async function req(method, path, body) {
    const res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`API ${method} ${path} → ${res.status}${text ? ": " + text : ""}`);
    }
    if (res.status === 204) return null;
    const ct = res.headers.get("content-type") || "";
    return ct.includes("application/json") ? res.json() : res.text();
  }

  // Backend PUT/DELETE expect numeric :id, but UI passes codigo.
  // Resolve codigo → id transparently via GET /produtos/codigo/{codigo}.
  async function resolveId(key) {
    const row = await req("GET", `/produtos/codigo/${encodeURIComponent(key)}`);
    const r = Array.isArray(row) ? row[0] : row;
    const id = r && (r.Id ?? r.id);
    if (id == null) throw new Error("Produto não encontrado.");
    return id;
  }

  const api = {
    async list() {
      const rows = await req("GET", "/produtos");
      return Array.isArray(rows) ? rows.map(fromApi) : [];
    },
    async get(codigo) {
      const rows = await req("GET", `/produtos/codigo/${encodeURIComponent(codigo)}`);
      if (Array.isArray(rows)) return rows.length ? fromApi(rows[0]) : null;
      return rows ? fromApi(rows) : null;
    },
    async create(p) {
      const out = await req("POST", "/produtos", toApi(p));
      return out ? fromApi(Array.isArray(out) ? out[0] : out) : p;
    },
    async update(codigoOrId, p) {
      const id = /^\d+$/.test(String(codigoOrId)) ? codigoOrId : await resolveId(codigoOrId);
      const out = await req("PUT", `/produtos/${encodeURIComponent(id)}`, toApi(p));
      return out ? fromApi(Array.isArray(out) ? out[0] : out) : p;
    },
    async remove(codigoOrId) {
      const id = /^\d+$/.test(String(codigoOrId)) ? codigoOrId : await resolveId(codigoOrId);
      return req("DELETE", `/produtos/${encodeURIComponent(id)}`);
    },
  };

  api.formatPrice = function (n) {
    const v = Number(n) || 0;
    return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  };
  api.stars = function (n, max = 5) {
    const k = Math.max(0, Math.min(max, Math.round(Number(n) || 0)));
    return "★".repeat(k) + `<span class="off">${"★".repeat(max - k)}</span>`;
  };

  window.ProdutoAPI = api;
})();

/* ============================================================
   Toast helper
   ============================================================ */
(function () {
  let el;
  function show(msg, ms = 2200) {
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(show._t);
    show._t = setTimeout(() => el.classList.remove("show"), ms);
  }
  window.toast = show;
})();
