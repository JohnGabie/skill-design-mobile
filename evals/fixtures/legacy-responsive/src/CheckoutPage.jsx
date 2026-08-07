import { useState } from "react";
import "./checkout.css";

export default function CheckoutPage({ cart, onSubmit }) {
  const [form, setForm] = useState({
    email: "", name: "", cpf: "", cep: "", street: "", number: "",
    city: "", state: "", card: "", exp: "", cvv: "",
  });

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const total = cart.reduce((acc, i) => acc + i.price * i.qty, 0);

  return (
    <div className="checkout">
      <header className="checkout__header">
        <a href="/" className="checkout__logo">Ateliê Norte</a>
        <nav className="checkout__nav">
          <a href="/produtos">Produtos</a>
          <a href="/colecoes">Coleções</a>
          <a href="/sobre">Sobre</a>
          <a href="/contato">Contato</a>
          <a href="/conta">Minha conta</a>
        </nav>
      </header>

      <main className="checkout__body">
        <section className="checkout__form">
          <h1>Finalizar compra</h1>

          <fieldset>
            <legend>Contato</legend>
            <div className="row">
              <label>E-mail<input value={form.email} onChange={set("email")} /></label>
              <label>Nome completo<input value={form.name} onChange={set("name")} /></label>
            </div>
            <div className="row">
              <label>CPF<input value={form.cpf} onChange={set("cpf")} /></label>
              <label>CEP<input value={form.cep} onChange={set("cep")} /></label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Endereço</legend>
            <div className="row">
              <label>Rua<input value={form.street} onChange={set("street")} /></label>
              <label>Número<input value={form.number} onChange={set("number")} /></label>
            </div>
            <div className="row">
              <label>Cidade<input value={form.city} onChange={set("city")} /></label>
              <label>Estado<input value={form.state} onChange={set("state")} /></label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Pagamento</legend>
            <div className="row">
              <label>Número do cartão<input value={form.card} onChange={set("card")} /></label>
              <label>Validade<input value={form.exp} onChange={set("exp")} /></label>
              <label>CVV<input value={form.cvv} onChange={set("cvv")} /></label>
            </div>
          </fieldset>
        </section>

        <aside className="checkout__summary">
          <h2>Resumo</h2>
          <table className="summary__table">
            <thead>
              <tr><th>Item</th><th>Qtd</th><th>Preço</th></tr>
            </thead>
            <tbody>
              {cart.map((i) => (
                <tr key={i.id}>
                  <td>{i.name}</td>
                  <td>{i.qty}</td>
                  <td>R$ {i.price.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="summary__total">Total: R$ {total.toFixed(2)}</div>
          <button className="summary__cta" onClick={() => onSubmit(form)}>
            Confirmar pedido
          </button>
          <a className="summary__help" href="/ajuda">Precisa de ajuda?</a>
        </aside>
      </main>
    </div>
  );
}
