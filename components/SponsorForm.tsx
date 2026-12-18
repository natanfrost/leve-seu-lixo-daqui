"use client";

import { FormEvent, useState } from "react";
import { SITE } from "@/lib/content";

type Data = {
  empresa: string;
  cnpj: string;
  segmento: string;
  contato: string;
  telefone: string;
  email: string;
  modalidade: string;
  valor: string;
};

const empty: Data = {
  empresa: "",
  cnpj: "",
  segmento: "",
  contato: "",
  telefone: "",
  email: "",
  modalidade: "Apoiador (a partir de R$ 200)",
  valor: "",
};

function buildMessage(d: Data) {
  return [
    "Olá! Quero participar da campanha Leve Seu Lixo Daqui.",
    "",
    `Empresa: ${d.empresa}`,
    `CNPJ: ${d.cnpj}`,
    `Segmento: ${d.segmento}`,
    `Responsável: ${d.contato}`,
    `Telefone/WhatsApp: ${d.telefone}`,
    `E-mail: ${d.email}`,
    `Modalidade: ${d.modalidade}`,
    `Valor da contribuição: R$ ${d.valor}`,
  ].join("\n");
}

export default function SponsorForm() {
  const [data, setData] = useState<Data>(empty);

  const set =
    (key: keyof Data) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setData((prev) => ({ ...prev, [key]: e.target.value }));

  const onEmail = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Adesão – Leve Seu Lixo Daqui – ${data.empresa}`);
    const body = encodeURIComponent(buildMessage(data));
    window.location.href = `mailto:${SITE.contactEmail}?subject=${subject}&body=${body}`;
  };

  const onWhatsapp = () => {
    const text = encodeURIComponent(buildMessage(data));
    window.open(`https://wa.me/${SITE.contactWhatsapp}?text=${text}`, "_blank", "noopener");
  };

  return (
    <form className="form-card" onSubmit={onEmail}>
      <h3>Cadastro de adesão — empresas parceiras</h3>
      <p>Registre a participação da sua empresa como Patrocinadora ou Apoiadora da campanha.</p>

      <div className="form-grid">
        <div className="field full">
          <label htmlFor="empresa">Razão social / Nome fantasia</label>
          <input id="empresa" required value={data.empresa} onChange={set("empresa")} />
        </div>
        <div className="field">
          <label htmlFor="cnpj">CNPJ</label>
          <input id="cnpj" inputMode="numeric" value={data.cnpj} onChange={set("cnpj")} />
        </div>
        <div className="field">
          <label htmlFor="segmento">Segmento</label>
          <input id="segmento" value={data.segmento} onChange={set("segmento")} />
        </div>
        <div className="field full">
          <label htmlFor="contato">Responsável pelo contato</label>
          <input id="contato" required value={data.contato} onChange={set("contato")} />
        </div>
        <div className="field">
          <label htmlFor="telefone">Telefone / WhatsApp</label>
          <input id="telefone" type="tel" required value={data.telefone} onChange={set("telefone")} />
        </div>
        <div className="field">
          <label htmlFor="email">E-mail</label>
          <input id="email" type="email" required value={data.email} onChange={set("email")} />
        </div>
        <div className="field">
          <label htmlFor="modalidade">Modalidade de apoio</label>
          <select id="modalidade" value={data.modalidade} onChange={set("modalidade")}>
            <option>Patrocinador (a partir de R$ 1.000)</option>
            <option>Apoiador (a partir de R$ 200)</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="valor">Valor da contribuição (R$)</label>
          <input id="valor" inputMode="decimal" value={data.valor} onChange={set("valor")} />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          Enviar por e-mail
        </button>
        <button type="button" className="btn btn-ghost" onClick={onWhatsapp}>
          Enviar por WhatsApp
        </button>
      </div>
      <p className="form-note">
        O formulário monta a mensagem e abre seu app de e-mail ou WhatsApp. Nenhum dado é armazenado neste site.
      </p>
    </form>
  );
}
