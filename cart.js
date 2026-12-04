// Shared by both pages: accounts (log in / create account), the cart and the phone menu
const byId = id => PRODUCTS.find(p => p.id == id);
const $ = id => document.getElementById(id);

// ----- Accounts -----
// Saved in this browser only. That is fine for a classroom demo, but a real shop
// keeps accounts on a server and never stores passwords like this.
const Auth = {
    users: JSON.parse(localStorage.getItem("anigye-users") || "{}"), // { email: { name, password } }
    current: localStorage.getItem("anigye-user"),                     // email of whoever is logged in

    user() { return this.users[this.current]; },

    signup(name, email, password) {
        email = email.trim().toLowerCase();
        if (!name.trim()) return "Please enter your name.";
        if (this.users[email]) return "That email already has an account. Please log in.";
        if (password.length < 6) return "Your password needs at least 6 characters.";
        this.users[email] = { name: name.trim(), password: password };
        localStorage.setItem("anigye-users", JSON.stringify(this.users));
        return this.start(email);
    },

    login(email, password) {
        email = email.trim().toLowerCase();
        const u = this.users[email];
        if (!u || u.password !== password) return "Wrong email or password.";
        return this.start(email);
    },

    start(email) { this.current = email; localStorage.setItem("anigye-user", email); return ""; },
    logout() { this.current = null; localStorage.removeItem("anigye-user"); }
};

// Styles for the account window (kept here so only this one file needs changing)
const accountStyles = `
.account-btn { background: none; border: 1px solid var(--green); color: var(--green); border-radius: 999px; padding: 7px 14px; font: inherit; cursor: pointer; }
.hello { color: var(--muted); font-size: 0.95rem; }
.modal { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.5); display: none; place-items: center; padding: 20px; z-index: 40; }
.modal.show { display: grid; }
.modal-box { position: relative; background: #fff; border-radius: 12px; padding: 28px; width: min(400px, 100%); }
.modal-box h2 { color: var(--green); font-size: 1.5rem; margin-bottom: 8px; }
.modal-box label { display: block; margin-top: 12px; font-size: 0.9rem; }
.modal-box input { display: block; width: 100%; margin-top: 4px; padding: 10px 12px; border: 1px solid var(--line); border-radius: 8px; font: inherit; }
.modal-box .btn { width: 100%; margin-top: 16px; }
.modal-close { position: absolute; top: 10px; right: 14px; background: none; border: 0; font-size: 1.2rem; cursor: pointer; }
#auth-note { color: var(--muted); font-size: 0.92rem; }
#auth-error { color: #b3261e; min-height: 1.4em; margin-top: 8px; font-size: 0.9rem; }
.link { background: none; border: 0; color: var(--green); text-decoration: underline; font: inherit; cursor: pointer; margin-top: 12px; }
@media (max-width: 700px) { .hello { display: none; } .account-btn { padding: 6px 10px; font-size: 0.9rem; } }`;

// ----- Cart -----
const Cart = {
    items: JSON.parse(localStorage.getItem("anigye-cart") || "{}"), // { productId: quantity }
    mode: "login",   // which form the account window shows: "login" or "signup"
    pending: null,   // product the visitor tried to add before logging in

    count() { return Object.values(this.items).reduce((a, b) => a + b, 0); },
    total() { return Object.keys(this.items).reduce((sum, id) => sum + byId(id).price * this.items[id], 0); },

    save() { localStorage.setItem("anigye-cart", JSON.stringify(this.items)); this.render(); },

    add(id) {
        if (!Auth.user()) { this.pending = id; this.openAuth("login", "Please log in or create an account to buy from us."); return; }
        this.items[id] = (this.items[id] || 0) + 1;
        this.save();
        this.open();
    },

    change(id, step) { this.items[id] += step; if (this.items[id] < 1) delete this.items[id]; this.save(); },
    open() { $("cart-msg").textContent = ""; document.body.classList.add("cart-open"); },
    close() { document.body.classList.remove("cart-open"); },

    checkout() {
        if (!Auth.user()) { this.openAuth("login", "Please log in or create an account to check out."); return; }
        const msg = $("cart-msg");
        if (!this.count()) { msg.textContent = "Your cart is empty."; return; }
        this.items = {};
        this.save();
        msg.textContent = "Thank you, " + Auth.user().name.split(" ")[0] + "! We will contact you to confirm your order.";
    },

    openAuth(mode, note) {
        this.setMode(mode);
        $("auth-note").textContent = note || "";
        $("auth-modal").classList.add("show");
        $("auth-email").focus();
    },
    closeAuth() { $("auth-modal").classList.remove("show"); this.pending = null; },

    setMode(mode) {
        this.mode = mode;
        const signup = mode === "signup";
        $("auth-title").textContent = signup ? "Create account" : "Log in";
        $("auth-submit").textContent = signup ? "Create account" : "Log in";
        $("auth-switch").textContent = signup ? "Already have an account? Log in" : "New here? Create an account";
        $("auth-name-row").style.display = signup ? "" : "none";
        $("auth-error").textContent = "";
    },

    refreshAccount() {
        const u = Auth.user();
        $("hello").textContent = u ? "Hi, " + u.name.split(" ")[0] : "";
        document.querySelector("[data-account]").textContent = u ? "Log out" : "Log in";
    },

    render() {
        document.querySelectorAll("[data-cart-count]").forEach(el => el.textContent = this.count());
        const ids = Object.keys(this.items);
        $("cart-items").innerHTML = ids.length
            ? ids.map(id => {
                const p = byId(id);
                return `<li><span>${p.emoji}</span>
            <div><strong>${p.name}</strong><small>${money(p.price)}</small></div>
            <div class="qty">
              <button data-change="${id}" data-step="-1" aria-label="One less">−</button>
              <b>${this.items[id]}</b>
              <button data-change="${id}" data-step="1" aria-label="One more">+</button>
            </div></li>`;
            }).join("")
            : "<li>Your cart is empty.</li>";
        $("cart-total").textContent = money(this.total());
    },

    init() {
        document.head.insertAdjacentHTML("beforeend", "<style>" + accountStyles + "</style>");
        document.querySelector(".cart-btn").insertAdjacentHTML("beforebegin",
            `<span class="hello" id="hello"></span><button class="account-btn" data-account></button>`);

        document.body.insertAdjacentHTML("beforeend", `
      <div class="overlay" data-cart-close></div>
      <aside class="cart" aria-label="Shopping cart">
        <div class="cart-head"><h2>Your cart</h2><button data-cart-close aria-label="Close cart">✕</button></div>
        <ul id="cart-items"></ul>
        <div class="cart-foot">
          <p><span>Total</span><strong id="cart-total"></strong></p>
          <button class="btn" id="checkout">Checkout</button>
          <p id="cart-msg"></p>
        </div>
      </aside>
      <div class="modal" id="auth-modal">
        <div class="modal-box" role="dialog" aria-label="Account">
          <button class="modal-close" data-auth-close aria-label="Close">✕</button>
          <h2 id="auth-title">Log in</h2>
          <p id="auth-note"></p>
          <form id="auth-form">
            <label id="auth-name-row">Name <input id="auth-name" autocomplete="name"></label>
            <label>Email <input id="auth-email" type="email" required autocomplete="email"></label>
            <label>Password <input id="auth-pass" type="password" required></label>
            <p id="auth-error" role="alert"></p>
            <button class="btn" type="submit" id="auth-submit">Log in</button>
          </form>
          <button class="link" id="auth-switch" type="button"></button>
        </div>
      </div>`);

        document.addEventListener("click", e => {
            const el = e.target.closest("[data-cart-open], [data-cart-close], [data-add], [data-change], [data-account], [data-auth-close], #auth-switch, .nav-toggle, #checkout");
            if (!el) return;
            if (el.matches("[data-cart-open]")) this.open();
            else if (el.matches("[data-cart-close]")) this.close();
            else if (el.matches("[data-add]")) this.add(el.dataset.add);
            else if (el.matches("[data-change]")) this.change(el.dataset.change, +el.dataset.step);
            else if (el.matches("[data-account]")) { if (Auth.user()) { Auth.logout(); this.refreshAccount(); } else this.openAuth("login"); }
            else if (el.matches("[data-auth-close]")) this.closeAuth();
            else if (el.id === "auth-switch") this.setMode(this.mode === "login" ? "signup" : "login");
            else if (el.matches(".nav-toggle")) document.querySelector(".nav-links").classList.toggle("open");
            else this.checkout();
        });

        $("auth-modal").addEventListener("click", e => { if (e.target.id === "auth-modal") this.closeAuth(); });

        $("auth-form").addEventListener("submit", e => {
            e.preventDefault();
            const email = $("auth-email").value, pass = $("auth-pass").value;
            const error = this.mode === "signup" ? Auth.signup($("auth-name").value, email, pass) : Auth.login(email, pass);
            if (error) { $("auth-error").textContent = error; return; }
            const waiting = this.pending;   // the product they tried to add before logging in
            this.closeAuth();
            $("auth-form").reset();
            this.refreshAccount();
            if (waiting) this.add(waiting);
        });

        this.setMode("login");
        this.refreshAccount();
        this.render();
    }
};

Cart.init();