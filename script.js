/* Kinetic DX site. Edit IMG paths, CONFIG (prices) and TH (colour themes) below. */
const IMG = {
  hero: "images/hero.jpg",
  legacy: "images/legacy.jpg",
  front: "images/front.jpg",
  lineup: "images/lineup.jpg",
  f: {
    battery: "images/f_battery.jpg",
    storage: "images/f_storage.jpg",
    tele: "images/f_tele.jpg",
    charge: "images/f_charge.jpg",
    flip: "images/f_flip.jpg",
    key: "images/f_key.jpg",
  },
  c: {
    Black: "images/c_black.jpg",
    Blue: "images/c_blue.jpg",
    White: "images/c_white.jpg",
    Red: "images/c_red.jpg",
    Grey: "images/c_grey.jpg",
  },
};

const CONFIG = { price: [null, null, null], campaignLive: true };
const $ = (s) => document.querySelector(s),
  rs = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const COL = {
  Red: "#d92b27",
  Blue: "#2457b8",
  Black: "#1a1a1f",
  Grey: "#6b6f78",
  White: "#f4f4f4",
};
const sp = (a, b, c, d, e, f, g, h) => [
  ["Charger", a],
  ["Battery", b],
  ["IDC range", c],
  ["Quick charge 0–80%", "3 hrs"],
  ["Motor", d],
  ["Riding modes", e],
  ["Park assist", "Reverse"],
  ["Protection", "IP67"],
  ["Brakes", "220 mm disc / 130 mm drum"],
  ["Tyres", "100/80-12 tubeless"],
  ["Ground clearance", "165 mm"],
  ["Wheelbase / seat", "1315 mm / 714 mm"],
];
const M = [
  {
    n: "DX+ 3.1 kWh",
    cols: ["Red", "Blue", "Black", "Grey", "White"],
    s: sp(
      "Easy Charge (built-in)",
      "LFP, 3.1 kWh, 60.8 V",
      "132 km",
      "Hub BLDC, 3.8 kW peak",
      "Range | Power",
    ),
  },
  {
    n: "DX+ 2.6 kWh",
    cols: ["Red", "Blue", "Black", "Grey", "White"],
    s: sp(
      "Easy Charge (built-in)",
      "LFP, 2.6 kWh, 60.8 V",
      "105 km",
      "Hub BLDC, 4.78 kW peak",
      "Range | Power | Turbo",
    ),
  },
  {
    n: "DX 2.6 kWh",
    cols: ["Black", "Grey"],
    s: sp(
      "Off-board charger",
      "LFP, 2.6 kWh, 60.8 V",
      "102 km",
      "Hub BLDC, 4.77 kW peak",
      "Range | Power | Turbo",
    ),
  },
];
const FEAT = [
  [
    "Easy Charge",
    "Pull it, plug it, forget it. A retractable charger is built in.",
    "charge",
  ],
  ["Easy Flip", "The footrest folds out at the press of a button.", "flip"],
  ["Easy Key", "Truly keyless. Nothing to carry or forget.", "key"],
  ["37 L storage", "Biggest in class, plus an extra deep pocket.", "storage"],
  ["LFP battery", "Longer-lasting, safer chemistry.", "battery"],
  [
    "Telekinetics",
    '8.8" cluster, Bluetooth voice navigation, built-in speaker.',
    "tele",
  ],
];
const MORE = [
  "Effortless cruise control",
  "Hill hold",
  "Kinetic Assist, one button for help",
  "Super strong metal body",
  "Illuminated branding",
  "Extended long seat",
  "2 riding modes (3 on 2.6 kWh)",
  "60.8 V efficiency",
  "My Kiney companion app",
];
const TELE = [
  "Find my Kinetic",
  "Track my Kinetic",
  "Geo-fencing alert",
  "Data analytics",
  "Seat and charger opening",
  "Guide me home",
];
const MERCH = [
  ["Heritage tee", "👕", 799],
  ["Tri-stripe cap", "🧢", 499],
  ["Riding helmet", "⛑️", 2499],
  ["Enamel mug", "☕", 399],
  ["Keychain", "🔑", 199],
  ["Tote bag", "👜", 449],
  ["Gloves", "🧤", 699],
  ["Sticker pack", "⭐", 149],
];
const DEAL = {
  Bengaluru: ["Indiranagar", "Whitefield", "Jayanagar"],
  Mumbai: ["Andheri", "Thane"],
  Pune: ["Kothrud", "Hinjewadi"],
  "Delhi NCR": ["Noida", "Gurugram"],
  Hyderabad: ["Madhapur"],
  Chennai: ["Adyar"],
};
const get = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d;
    } catch (e) {
      return d;
    }
  },
  put = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  };
let cart = get("kcart", []),
  sel = 0,
  col = "Red",
  stories = [
    [
      "Rohan, Pune",
      "My father rode a DX to work for 15 years. Test riding the new one felt like a family reunion.",
    ],
  ];
const save = () => {
  $("#cc").textContent = cart.length;
  put("kcart", cart);
};
const city = () => $("#city").value;
const pages = {
  home() {
    const k = tk,
      S = (cls, inner) => `<div class="sl">${inner}</div>`;
    return `<section class="car" id="car">
<div class="sl"><div class="par"><div class="bg" style="background-image:url(${IMG.hero})"></div></div><div class="in tx"><div class="plate">KINETIC DX 1984</div><h1>The legend<br>is reborn.</h1><p>Loved for decades. Now electric, with up to 132 km of range.</p><div class="cta"><a class="btn" href="#test-ride">Book a test ride</a><a class="btn alt" href="#models">Explore the DX</a></div></div></div>
<div class="sl"><div class="par gl"></div><img class="pic" data-cimg src="${IMG.c[k]}" alt="Kinetic DX+"><div class="in tx"><div class="plate">MADE TO MOVE YOU</div><h1>Meet<br>the DX+</h1><p>Five expressive colours. One unmistakable silhouette. Find the DX that feels like you.</p><div class="cta"><a class="btn" href="#models">See colours and specs</a></div></div></div>
<div class="sl"><div class="par gl"></div><img class="pic w" src="${IMG.f.charge}" alt="Easy Charge"><div class="in tx"><h1>Pull it. Plug it.<br>Forget it.</h1><p>Easy Charge is a retractable charger built into the scooter.</p><div class="cta"><a class="btn" href="#tech">See the technology</a></div></div></div>
<div class="sl"><div class="par"><div class="bg" style="background-image:url(${IMG.legacy})"></div></div><div class="in tx"><h1>Ride the<br>legend.</h1><p>Start on the 1984 DX. Finish on the new one.</p><div class="cta"><a class="btn" href="#game">Play now</a></div></div></div>
<button class="arr l" id="cprev" aria-label="Previous slide">‹</button><button class="arr r" id="cnext" aria-label="Next slide">›</button>
<div class="pg">${[1, 2, 3, 4].map((n) => `<button aria-label="Slide ${n}"><i></i></button>`).join("")}</div></section>
<div class="wrap" style="padding-bottom:0"><div class="qa"><a href="#test-ride">Test ride <b>↗</b></a><a href="#models">Compare models <b>↗</b></a><a href="#buy">Check finance <b>↗</b></a><a href="#dealers">Find a dealer <b>↗</b></a></div></div>
<div class="wrap family-section"><h2>The Kinetic electric family</h2><div class="fam">${M.map((m, i) => `<div class="fc rv"><div class="im"><img ${i == 0 ? "data-cimg" : ""} src="${[IMG.c[k], IMG.c.Blue, IMG.c.Grey][i]}" alt="${m.n}"></div><div class="bd"><h3>${m.n}</h3><p style="margin:.3em 0">${m.s[2][1]} IDC range · ${m.s[0][1]}</p><p class="price" style="margin:.2em 0">${CONFIG.price[i] ? "From " + rs(CONFIG.price[i]) : "Price on request"}</p><div class="cta"><a class="btn" href="#test-ride" onclick="window.pick='${m.n}'">Test ride</a><a class="btn alt" href="#models" onclick="sel=${i}">Explore</a></div></div></div>`).join("")}</div></div>
<div class="stats"><div><b><span class="cnt" data-to="132" data-s=" km">132 km</span></b>IDC range, DX+ 3.1 kWh</div><div><b><span class="cnt" data-to="37" data-s=" L">37 L</span></b>Under-seat storage</div><div><b><span class="cnt" data-to="3" data-s=" hrs">3 hrs</span></b>Quick charge to 80%</div><div><b>IP67</b>Water and dust protection</div></div>
<div class="pinw" data-n="${FEAT.length}" style="height:${FEAT.length * 70 + 30}vh"><div class="pin"><ol>${FEAT.map((f, i) => `<li>${f[0]}<small>${f[1]}</small></li>`).join("")}</ol><div class="pv">${FEAT.map((f) => `<img src="${IMG.f[f[2]]}" alt="${f[0]}">`).join("")}</div></div></div>
<div class="wrap"><div class="split"><div><h2>Pick your colour</h2><p>Tap a colour. The whole site follows. Black uses the amber of the headlamp as its accent.</p><div class="sw" id="sws">${["Red", "Blue", "Black", "Grey", "White"].map((c) => `<button data-c="${c}" aria-label="${c}" class="${c == k ? "on" : ""}" style="background:${COL[c]}" onclick="setCol('${c}')"></button>`).join("")}</div><p>Selected: <b id="cname">${k}</b></p><a class="btn" href="#test-ride">Book a test ride</a></div><div class="stage" style="border-radius:28px"><img data-cimg src="${IMG.c[k]}" alt="Kinetic DX+ in your colour"></div></div></div>
<section class="band"><div class="wrap split"><div><div class="plate">PLAY</div><h2>Ride the legend</h2><p>Weave through autos, buses and cows on the 1984 DX, and at 800 points the ride goes electric.</p><a class="btn" href="#game">Start riding</a></div><div><h2>Backed by a legacy</h2><p>3 years or 50,000 km warranty as standard, up to 9 years or 1,00,000 km extended, plus roadside assistance.* Kinetic Assist is one button away.</p><p class="small">*Terms and conditions apply.</p></div></div></section>`;
  },

  models() {
    const m = M[sel];
    if (!m.cols.includes(col)) col = m.cols[0];
    return `<div class="wrap"><h2>Models</h2><div class="tabs" role="tablist">${M.map((x, i) => `<button role="tab" class="${i == sel ? "on" : ""}" onclick="sel=${i};render()">${x.n}</button>`).join("")}</div>
<div class="split" style="margin-top:26px"><div><div class="stage"><img src="${IMG.c[col]}" alt="${col} Kinetic DX"></div><div class="sw" role="group" aria-label="Colour">${m.cols.map((c) => `<button aria-label="${c}" title="${c}" class="${c == col ? "on" : ""}" style="background:${COL[c]}" onclick="setCol('${c}')"></button>`).join("")}</div><p><b>${col}</b>. Photos come from the brochure and show neighbouring scooters at the edges.</p><a class="btn" href="#test-ride" onclick="window.pick='${m.n}'">Book a test ride</a></div>
<div class="scroll"><table>${m.s.map((r) => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join("")}</table></div></div>
<h2 style="margin-top:56px">Compare</h2><div class="scroll"><table><tr><th></th>${M.map((x) => `<td><b>${x.n}</b></td>`).join("")}</tr>${M[0].s.map((r, i) => `<tr><th>${r[0]}</th>${M.map((x) => `<td>${x.s[i][1]}</td>`).join("")}</tr>`).join("")}</table></div></div>`;
  },
  tech() {
    return `<div class="wrap"><h2>Technology</h2><div class="grid">${FEAT.map((f) => `<div class="card" style="padding:0"><img src="${IMG.f[f[2]]}" alt=""><div style="padding:16px 20px"><h3>${f[0]}</h3><p>${f[1]}</p></div></div>`).join("")}</div></div>
<section class="band"><div class="wrap"><h2>Telekinetics</h2><p>Connected features through the My Kiney companion app.</p><div class="grid">${TELE.map((t) => `<div class="card" style="color:var(--ink)"><h3>${t}</h3></div>`).join("")}</div><p>Plus many more.</p></div></section>`;
  },
  game() {
    setTimeout(startGame, 0);
    const b = get("kbest", 0);
    return `<div class="wrap game-wrap"><div class="section-kicker">A LITTLE RIDE THROUGH INDIA</div><h2>Ride the legend</h2><p>Easy does it. Dodge the traffic, collect energy, and see the 1984 DX turn electric.</p><div class="game-shell"><div class="hud"><span id="gs">Score 0</span><span id="gm">1984 - petrol</span><span id="gb">Best ${b}</span></div><canvas id="game" width="480" height="640" aria-label="Kinetic DX road game"></canvas><div class="game-controls" aria-label="Ride controls"><button class="game-left" aria-label="Steer left">LEFT</button><span>STEER</span><button class="game-right" aria-label="Steer right">RIGHT</button></div></div><p class="game-hint">Tap either side of the road, swipe, or use the arrow keys / A and D.</p><div id="gover" class="ok" style="margin:18px auto 0;display:none"></div></div>`;
  },
  buy() {
    setTimeout(calc, 0);
    const chips = (key, arr, f) =>
      `<div class="chips">${arr.map((v) => `<button type="button" class="chip ${B[key] == v ? "on" : ""}" onclick="setB('${key}',${v},this)">${f(v)}</button>`).join("")}</div>`;
    return `<div class="wrap"><h2>Buy</h2><p>Drag to the price your dealer quoted in ${city()}, or tap a quick pick. Everything else is one tap.</p><div class="split" style="align-items:start"><div class="card r"><h3>Monthly EMI</h3><div class="big" id="emi">–</div><p class="small">Vehicle price <b id="pv"></b> · down payment <b id="dpa"></b></p><label>Vehicle price<input id="prs" type="range" min="80000" max="250000" step="5000" value="${B.price}" oninput="B.price=+this.value;document.querySelectorAll('#pc .chip').forEach(c=>c.classList.remove('on'));calc()"></label><div class="chips" id="pc">${[100000, 125000, 150000, 175000, 200000].map((v) => `<button type="button" class="chip ${B.price == v ? "on" : ""}" data-v="${v}" onclick="setB('price',${v},this)">${rs(v)}</button>`).join("")}</div><b>Down payment</b>${chips("dp", [10, 20, 30, 40], (v) => v + "%")}<b>Months</b>${chips("ten", [12, 24, 36, 48, 60], (v) => v + " mo")}</div>
<div class="card"><h3>Fuel savings a year</h3><div class="big" id="sv">–</div><p class="small">Compared with a petrol scooter, using DX+ 3.1 kWh figures, before charging losses.</p><b>Riding per day</b>${chips("km", [10, 20, 30, 40, 60], (v) => v + " km")}</div></div>
<details><summary>Change interest, petrol and electricity rates</summary><form oninput="calc()" onsubmit="return false" style="margin-top:12px"><label>Interest (% a year)<input id="ir" type="number" value="9.5" step=".1"></label><label>Petrol (₹/litre)<input id="pp" type="number" value="102"></label><label>Petrol scooter mileage (km/l)<input id="mi" type="number" value="45"></label><label>Electricity (₹/unit)<input id="eu" type="number" value="8"></label></form></details><p class="cta"><a class="btn" href="#test-ride">Book a test ride</a></p></div>`;
  },
  merch() {
    return `<div class="wrap"><h2>Merch</h2><p>Heritage pieces and ride gear. Items and prices are placeholders.</p><div class="grid">${MERCH.map((x, i) => `<div class="card"><div class="tile">${x[1]}</div><h3>${x[0]}</h3><p class="price">${rs(x[2])}</p><button class="btn" onclick="cart.push(${i});save();render()">Add to cart</button></div>`).join("")}</div><h2 style="margin-top:48px">Your cart</h2>${cart.length ? `<div class="scroll"><table>${cart.map((i, k) => `<tr><td>${MERCH[i][0]}</td><td>${rs(MERCH[i][2])}</td><td><button class="btn alt" style="padding:4px 12px;font-size:15px" onclick="cart.splice(${k},1);save();render()">Remove</button></td></tr>`).join("")}<tr><th>Total</th><td><b>${rs(cart.reduce((a, i) => a + MERCH[i][2], 0))}</b></td><td></td></tr></table></div><p><button class="btn" onclick="alert('Checkout is not connected yet. Add a payment gateway to take orders.')">Check out</button></p>` : "<p>Your cart is empty. Add a piece above.</p>"}</div>`;
  },
  community() {
    return `<section class="hh"><div class="hb"><div style="background-image:url(${IMG.legacy})"></div><div style="background-image:url(${IMG.hero})"></div><div style="background:radial-gradient(circle at 70% 50%,var(--glow),var(--navy) 70%)"></div></div><div class="wrap split"><div><div class="plate">I AM KINETIC</div><h1 style="font-size:clamp(46px,8vw,110px)">You’re part<br>of this story</h1><p>Every Kinetic owner carries a memory, a journey and a story worth remembering. A first ride to college, a family trip, a late-night chai run, learning to ride. Now it’s your turn to become a History Maker.</p><p><b>Share your ride. Share your memories. Join the IAMKINETIC community and keep the legend alive.</b></p><button class="btn" onclick="document.getElementById('history-form').scrollIntoView({behavior:'smooth'})">Know more</button></div><div class="card r" style="background:#fff;padding:0;overflow:hidden"><img src="${IMG.front}" alt="I AM KINETIC community" style="margin:auto;max-height:520px"></div></div><div class="hc"><button class="btn alt" onclick="hgo(-1)" aria-label="Previous scene">←</button><button class="btn alt" onclick="hgo(1)" aria-label="Next scene">→</button><div class="dt"><i></i><i></i><i></i></div><span class="hcap"></span></div></section>
<div class="wrap"><h2>What we gave India</h2><div class="cb"><button class="btn alt" onclick="tkGo('tkm',-1)" aria-label="Previous">←</button><button class="btn alt" onclick="tkGo('tkm',1)" aria-label="Next">→</button><div class="dt" data-d="tkm">${MILE.map(() => "<i></i>").join("")}</div></div><div class="tk" id="tkm" data-auto="4500">${MILE.map((m) => `<div class="card r" style="min-height:210px"><h3>${m[0]}</h3><p>${m[1]}</p></div>`).join("")}</div></div>
<section class="band"><div class="wrap"><h2>History Makers</h2><div class="cb"><button class="btn alt" onclick="tkGo('tkh',-1)" aria-label="Previous">←</button><button class="btn alt" onclick="tkGo('tkh',1)" aria-label="Next">→</button><div class="dt" data-d="tkh">${HIST.map(() => "<i></i>").join("")}</div></div><div class="tk" id="tkh" data-auto="2500">${HIST.map((h, i) => `<button class="gt" onclick="lb(${i})">${h[1] ? `<img src="${h[1]}" alt="${h[0]}">` : ""}<span>${h[0]}</span></button>`).join("")}</div><p class="small">Placeholder tiles. Add image paths in the HIST list in the code.</p></div></section>
<div class="wrap split"><h2>1,001 hours non-stop. A Guinness World Record.</h2><p>In Pune, Harprakash Rishi, Amarjeet Singh and Navjot Chadha rode a Kinetic DX continuously for 1,001 hours across 41 days. Spectators threw glass in their path, and punctured tyres were replaced live so the scooter never stopped moving.</p></div>
<section class="band" id="history-form"><div class="wrap split" style="align-items:start"><div><h2>You’re part of this story</h2><p>Every Kinetic owner carries a piece of this history. Share your ride, your memory, your road, and become a History Maker yourself. Join the I Am Kinetic community and be part of the legacy.</p></div><form onsubmit="return joinSubmit(event)"><label>Full name<input name="n" required autocomplete="name"></label><label>Mobile number<input name="p" required inputmode="numeric" pattern="[6-9][0-9]{9}" maxlength="10" title="10-digit Indian mobile number" autocomplete="tel"></label><label>Email address<input name="e" type="email" required autocomplete="email"></label><label>Pin code<input name="z" required inputmode="numeric" pattern="[1-9][0-9]{5}" maxlength="6" title="6-digit pin code" autocomplete="postal-code"></label><label>Your Kinetic story<textarea name="t" rows="4" maxlength="400" placeholder="Your first ride, a trip, a memory"></textarea></label><label>Upload file<input name="f" type="file" accept="image/*,video/*"></label><button class="btn" type="submit">Submit</button><p class="small" style="color:#a3abcf">Prototype: nothing is sent to a server yet.</p></form></div></section>`;
  },
  dealers() {
    const c = city();
    return `<div class="wrap"><h2>Dealers in ${c}</h2><p>Sub Dealers near you....Coming soon!!</p><div class="grid">${(DEAL[c] || []).map((d) => `<div class="card"><h3>${d}</h3><p>Kinetic EV, ${d}, ${c}</p><a class="btn alt" href="#test-ride">Test ride here</a></div>`).join("")}</div><p>For sub dealer enquiry call us <a href="tel:+91 6363274283"><b>+91 6363274283</b></a>.</p></div>`;
  },
  legacy() {
    return `<div class="wrap"><h2>The legend</h2><img src="${IMG.legacy}" alt="The legend is reborn" style="margin:20px 0;width:100%"><div class="split"><div><p>In 1984 the Kinetic DX rolled out in white with a red and blue stripe and a spare wheel on the back. It became part of how India got around.</p><p>The new DX keeps that face. It won the Viewers’ Choice EV Scooter of the Year at the Times Drive Auto Summit and Awards.</p></div><div class="card r"><div class="plate">KINETIC DX 1984</div><div class="stripe"></div></div></div>
<h2 style="margin-top:48px">Questions</h2>${[
      [
        "How far can it go?",
        "The DX+ 3.1 kWh has a 132 km IDC range. Real-world range varies with load, speed and conditions.",
      ],
      [
        "How long does charging take?",
        "0–80% takes about 3 hours on all variants.",
      ],
      ["Is it waterproof?", "It is rated IP67 for water and dust."],
      [
        "Which variants have the built-in charger?",
        "Both DX+ variants. The DX 2.6 kWh uses an off-board charger.",
      ],
    ]
      .map((q) => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`)
      .join("")}</div>`;
  },
  "test-ride"() {
    return `<div class="wrap"><h2>Book a test ride</h2><p>Pick a model and a day. A Kinetic dealer will call to confirm.</p><div id="fm"><form onsubmit="return book(event)"><label>Full name<input name="n" required autocomplete="name"></label><label>Mobile number<input name="p" required inputmode="numeric" pattern="[6-9][0-9]{9}" maxlength="10" title="10-digit Indian mobile number" autocomplete="tel"></label><label>City<input name="c" required value="${city()}" autocomplete="address-level2"></label><label>Model<select name="m">${M.map((m) => `<option ${window.pick == m.n ? "selected" : ""}>${m.n}</option>`).join("")}</select></label><label>Preferred date<input type="date" name="d" required min="${new Date().toISOString().slice(0, 10)}"></label><button class="btn" type="submit">Book my test ride</button></form></div></div>`;
  },
};
const esc = (s) => String(s).replace(/[<>&"]/g, "");
function book(e) {
  e.preventDefault();
  const f = new FormData(e.target),
    id = "KDX" + Math.floor(1000 + Math.random() * 9000);
  $("#fm").innerHTML =
    `<div class="ok"><div class="plate">${id}</div><h3>Test ride requested</h3><p>Thanks, ${esc(f.get("n"))}. We will call ${esc(f.get("p"))} to confirm a ${esc(f.get("m"))} ride in ${esc(f.get("c"))} on ${esc(f.get("d"))}.</p><p class="small">Prototype note: this form is not connected to a server yet.</p><a class="btn alt" href="#models">Browse models</a></div>`;
  return false;
}
function addStory(e) {
  e.preventDefault();
  const f = new FormData(e.target);
  stories.unshift([esc(f.get("a")), esc(f.get("t"))]);
  render();
  return false;
}
const B = { price: 150000, dp: 20, ten: 36, km: 30 };
function setB(k, v, btn) {
  B[k] = v;
  if (btn)
    btn.parentElement
      .querySelectorAll(".chip")
      .forEach((c) => c.classList.toggle("on", c === btn));
  if (k == "price") {
    $("#prs").value = v;
    document
      .querySelectorAll("#pc .chip")
      .forEach((c) => c.classList.toggle("on", +c.dataset.v == v));
  }
  calc();
}
function calc() {
  if (!$("#emi")) return;
  const P = B.price * (1 - B.dp / 100),
    n = B.ten,
    r = ($("#ir").value || 0) / 1200;
  $("#pv").textContent = rs(B.price);
  $("#dpa").textContent = rs((B.price * B.dp) / 100);
  $("#emi").textContent = rs(
    r ? (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : P / n,
  );
  const d = B.km * 365;
  $("#sv").textContent = rs(
    Math.max(
      0,
      (d / $("#mi").value) * $("#pp").value - d * (3.1 / 132) * $("#eu").value,
    ),
  );
}
const MILE = [
  [
    "India’s first gearless scooter",
    "The Kinetic DX taught a generation to ride without a gear shift.",
  ],
  [
    "Built for every family",
    "First rides to college, family trips and late-night chai runs.",
  ],
  [
    "1,001 hours non-stop",
    "A Guinness World Record set in Pune on a Kinetic DX.",
  ],
  [
    "Sahara to Khardung La",
    "Riders took Kinetic scooters across the Sahara Desert and up the Khardung La pass.",
  ],
  [
    "Over 52 years on Indian roads",
    "Generations of riders, from first deliveries to monsoon commutes.",
  ],
  ["Now electric", "The legend returns as the Kinetic DX electric scooter."],
];
const HIST = [
  ["History Maker moment", ""],
  ["History Maker moment", ""],
  ["Sahara Desert expedition", ""],
  ["Sahara Desert ride", ""],
  ["Khardung La pass", ""],
  ["Khardung La adventure", ""],
  ["Delivering the first Kinetic scooter", ""],
  ["First delivery ceremony", ""],
  ["Kinetic founder legacy", ""],
  ["Monsoon scooter ride", ""],
];
const tkGo = (id, d) => {
  const t = $("#" + id);
  t && t._go(d);
};
function tkInit() {
  const rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  document.querySelectorAll(".tk").forEach((t) => {
    const step = () => t.children[0].getBoundingClientRect().width + 18,
      max = () => Math.max(0, t.scrollWidth - t.clientWidth),
      n = () => Math.round(max() / step()) + 1,
      dc = document.querySelector(`[data-d="${t.id}"]`);
    let i = 0;
    if (dc) dc.innerHTML = Array(n()).fill("<i></i>").join("");
    const show = () =>
      dc &&
      [...dc.children].forEach((d, j) => d.classList.toggle("on", j == i));
    const to = (k) => {
      const m = n();
      i = ((k % m) + m) % m;
      t.scrollTo({
        left: i == m - 1 ? max() : i * step(),
        behavior: rm ? "auto" : "smooth",
      });
      show();
    };
    t._go = (d) => {
      const end = t.scrollLeft >= max() - 4;
      i = end ? n() - 1 : Math.round(t.scrollLeft / step());
      to(i + d);
    };
    t.addEventListener(
      "scroll",
      () => {
        i =
          t.scrollLeft >= max() - 4
            ? n() - 1
            : Math.round(t.scrollLeft / step());
        show();
      },
      { passive: true },
    );
    show();
    const id = setInterval(() => {
      if (!t.isConnected) return clearInterval(id);
      if (!document.hidden) t._go(1);
    }, +t.dataset.auto || 4000);
  });
}
function heroInit() {
  const h = $(".hh");
  if (!h) return;
  const s = [...h.querySelectorAll(".hb div")],
    c = h.querySelector(".hcap"),
    dots = [...h.querySelectorAll(".hc .dt i")],
    N = ["Sahara Desert", "Khardung La pass", "I Am Kinetic"];
  let i = 0;
  const go = (n) => {
    i = (n + s.length) % s.length;
    s.forEach((e, j) => e.classList.toggle("on", j == i));
    dots.forEach((d, j) => d.classList.toggle("on", j == i));
    c.textContent = N[i];
  };
  window.hgo = (d) => go(i + d);
  go(0);
  const id = setInterval(() => {
    if (!h.isConnected) return clearInterval(id);
    if (!document.hidden) go(i + 1);
  }, 5000);
}
function showM(h) {
  const m = $("#jm");
  m.innerHTML = `<div class="mb" role="dialog" aria-modal="true">${'<button class="mx" aria-label="Close" onclick="closeM()">×</button>' + h}</div>`;
  m.hidden = false;
}
function closeM() {
  $("#jm").hidden = true;
}
const lb = (i) =>
  showM(
    `<div class="gt" style="cursor:default;aspect-ratio:4/3">${HIST[i][1] ? `<img src="${HIST[i][1]}" alt="">` : ""}<span>${HIST[i][0]}</span></div>`,
  );
function joinSubmit(e) {
  e.preventDefault();
  const f = new FormData(e.target),
    n = esc(f.get("n")),
    z = esc(f.get("z")),
    code = "IAK-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  showM(
    CONFIG.campaignLive
      ? `<h3>Welcome to the I Am Kinetic Community!</h3><p>Dear ${n},</p><p>It is truly special to have you with us.</p><p class="small" style="margin-bottom:4px">Your community verification code</p><div class="code">${code}</div><h3 style="font-size:22px;margin-top:16px">What happens next?</h3><ul><li>Visit your nearest Kinetic EV showroom near ${z} and show this code to our team.</li><li>Once verified, you will receive your exclusive Kinetic gift.</li></ul><p><b>And there is more.</b> Take a test ride of the all-new Kinetic DX, fill out the lucky draw coupon at the showroom, and you could win your very own Kinetic EV.</p><p class="small">*Terms and conditions apply.</p><a class="btn" href="#dealers" onclick="closeM()">Explore dealers and merchandise near you</a>`
      : `<h3>Welcome to the I Am Kinetic Community!</h3><p>Dear ${n},</p><p>We are building something special for you: exclusive experiences, rewards and moments that bring back the Kinetic legacy in new ways. We will reach out soon with what comes next.</p><p><b>Stay connected. There is a lot in store.</b></p><p class="small">*Terms and conditions apply.</p><a class="btn" href="#dealers" onclick="closeM()">Explore dealers and merchandise near you</a>`,
  );
  e.target.reset();
  return false;
}
addEventListener("keydown", (e) => {
  if (e.key == "Escape") closeM();
});

/* ---- road game ---- */
let G = null;
function startGame() {
  const cv = $("#game");
  if (!cv) return;
  const x = cv.getContext("2d"),
    W = 480,
    H = 640,
    RX = 64,
    LW = 88,
    PY = 500,
    lx = (i) => RX + LW * i + LW / 2;
  const s = {
    st: "ready",
    lane: 1,
    x: lx(1),
    sp: 5,
    sc: 0,
    dist: 0,
    slow: 0,
    ob: [],
    pk: [],
    lives: 5,
    inv: 0,
    t: 0,
    retro: true,
    flash: 0,
    next: 130,
    shake: 0,
  };
  G = s;
  const cl = (v, a, b) => Math.max(a, Math.min(b, v)),
    rr = (a, b, w, h, r, c) => {
      x.fillStyle = c;
      x.beginPath();
      x.roundRect ? x.roundRect(a, b, w, h, r) : x.rect(a, b, w, h);
      x.fill();
    };
  const mv = (d) => {
      if (s.st == "run") s.lane = cl(s.lane + d, 0, 3);
    },
    steer = (d) => {
      if (s.st == "ready") s.st = "run";
      mv(d);
    },
    act = () => {
      if (s.st == "ready") s.st = "run";
      else if (s.st == "over") startGame();
    };
  let px = null;
  cv.onpointerdown = (e) => {
    px = e.clientX;
    act();
  };
  cv.onpointerup = (e) => {
    if (px == null) return;
    const d = e.clientX - px;
    if (Math.abs(d) > 30) mv(d > 0 ? 1 : -1);
    else {
      const r = cv.getBoundingClientRect();
      mv(e.clientX - r.left < r.width / 2 ? -1 : 1);
    }
    px = null;
  };
  const left = $(".game-left"), right = $(".game-right");
  if (left) left.onclick = () => steer(-1);
  if (right) right.onclick = () => steer(1);
  window.onkeydown = (e) => {
    if (G !== s) return;
    const k = e.key;
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(k))
      e.preventDefault();
    if (k == "ArrowLeft" || k == "a") mv(-1);
    else if (k == "ArrowRight" || k == "d") mv(1);
    else if (k == " " || k == "Enter") act();
  };
  $("#gover").style.display = "none";
  const TY = [
    ["auto", 40, 58, 0.35],
    ["car", 44, 84, 0.5],
    ["bus", 58, 150, 0.3],
    ["truck", 62, 140, 0.25],
    ["cow", 42, 66, 0],
    ["bump", LW - 8, 16, 0],
  ];
  function spawn() {
    const n = s.sc > 650 && Math.random() < 0.16 ? 2 : 1;
    [0, 1, 2, 3]
      .sort(() => Math.random() - 0.5)
      .slice(0, n)
      .forEach((l) => {
        const r = Math.random(),
          t =
            r < 0.16
              ? TY[4]
              : r < 0.28
                ? TY[5]
                : r < 0.5
                  ? TY[0]
                  : r < 0.7
                    ? TY[1]
                    : r < 0.85
                      ? TY[2]
                      : TY[3],
          wr =
          false;
        s.ob.push({
          k: t[0],
          w: t[1],
          h: t[2],
          v: wr ? -0.5 : t[3],
          x: lx(l),
          y: -t[2] / 2,
          c: Math.random(),
          wr,
        });
      });
    if (Math.random() < 0.88)
      s.pk.push({ x: lx(Math.floor(Math.random() * 4)), y: -120 });
  }
  function drawOb(o) {
    x.save();
    x.translate(o.x, o.y);
    if (o.wr) x.rotate(Math.PI);
    const w = o.w,
      h = o.h;
    if (o.k == "auto") {
      rr(-w / 2, -h / 2, w, h, 10, "#f2c200");
      rr(-17, -h / 2 + 6, 34, 28, 6, "#1a1a1a");
      rr(-w / 2, h / 2 - 22, w, 22, 8, "#1f8f4e");
    } else if (o.k == "car") {
      rr(-w / 2, -h / 2, w, h, 12, `hsl(${o.c * 360},60%,48%)`);
      rr(-17, -h / 2 + 18, 34, 18, 4, "#a9d8ff");
      rr(-17, h / 2 - 26, 34, 12, 4, "#7fb2dd");
    } else if (o.k == "bus") {
      rr(-w / 2, -h / 2, w, h, 8, "#c8372d");
      rr(-w / 2 + 4, -h / 2 + 10, w - 8, h - 20, 4, "#e9e1d0");
      for (let i = 0; i < 7; i++)
        rr(-w / 2 + 8, -h / 2 + 16 + i * 18, w - 16, 10, 2, "#5b7fa6");
    } else if (o.k == "truck") {
      rr(-28, -h / 2, 56, 34, 8, "#2a6fdb");
      rr(-w / 2, -h / 2 + 36, w, h - 36, 4, "#e8a33d");
      x.save();
      x.translate(0, 14);
      x.rotate(-Math.PI / 2);
      x.fillStyle = "#b3261e";
      x.font = "bold 13px sans-serif";
      x.textAlign = "center";
      x.fillText("HORN OK PLEASE", 0, 5);
      x.restore();
    } else if (o.k == "cow") {
      x.fillStyle = "#f5f1e8";
      x.beginPath();
      x.ellipse(0, 6, 18, 28, 0, 0, 7);
      x.fill();
      x.fillStyle = "#6b4a2b";
      x.beginPath();
      x.ellipse(-6, 4, 7, 10, 0, 0, 7);
      x.ellipse(7, 16, 6, 8, 0, 0, 7);
      x.fill();
      x.fillStyle = "#d8c9a8";
      x.beginPath();
      x.arc(0, -26, 9, 0, 7);
      x.fill();
      x.fillStyle = "#eee";
      x.fillRect(-14, -32, 6, 3);
      x.fillRect(8, -32, 6, 3);
    } else {
      for (let i = 0; i < w; i += 16) {
        x.fillStyle = (i / 16) % 2 ? "#111" : "#ffd400";
        x.fillRect(-w / 2 + i, -8, 16, 16);
      }
    }
    if (o.k != "cow" && o.k != "bump") {
      x.fillStyle = "#fff8c0";
      x.beginPath();
      x.arc(-w / 2 + 8, -h / 2 + 3, 3, 0, 7);
      x.arc(w / 2 - 8, -h / 2 + 3, 3, 0, 7);
      x.fill();
    }
    x.restore();
    if (o.wr && o.y < 20) {
      x.fillStyle = "#ff3b3b";
      x.font = "bold 18px sans-serif";
      x.textAlign = "center";
      x.fillText("WRONG WAY", o.x, 28);
    }
  }
  function drawP() {
    if (s.inv > 0 && Math.floor(s.t / 5) % 2) return;
    x.save();
    x.translate(s.x, PY);
    const palette = { Red: "#d92b27", Blue: "#2457b8", Black: "#24242a", Grey: "#89909d", White: "#f4f4f4" };
    const body = s.retro ? "#f4f1e9" : palette[tk] || "#d92b27";
    x.fillStyle = "rgba(0,0,0,.38)";
    x.beginPath(); x.ellipse(0, 8, 29, 47, 0, 0, Math.PI * 2); x.fill();
    // DX mirrors and handlebar
    x.strokeStyle = "#25272d"; x.lineWidth = 4; x.lineCap = "round";
    x.beginPath(); x.moveTo(-13, -28); x.lineTo(-29, -43); x.moveTo(13, -28); x.lineTo(29, -43); x.stroke();
    rr(-34, -49, 13, 9, 5, "#20232a"); rr(21, -49, 13, 9, 5, "#20232a");
    rr(-30, -30, 60, 7, 4, "#20232a");
    // front mudguard and wheel
    rr(-10, 24, 20, 28, 9, "#15171b");
    x.strokeStyle = "#7a7e87"; x.lineWidth = 2;
    x.beginPath(); x.ellipse(0, 39, 8, 9, 0, 0, Math.PI * 2); x.stroke();
    // wide, rounded DX front apron
    const paint = x.createLinearGradient(-30, -25, 28, 24);
    paint.addColorStop(0, body); paint.addColorStop(.52, s.retro ? "#fff" : "#ff6252"); paint.addColorStop(1, body);
    x.beginPath(); x.moveTo(-20, -34); x.quadraticCurveTo(-29, -31, -28, -16);
    x.lineTo(-24, 16); x.quadraticCurveTo(-22, 30, 0, 36);
    x.quadraticCurveTo(22, 30, 24, 16); x.lineTo(28, -16);
    x.quadraticCurveTo(29, -31, 20, -34); x.closePath();
    x.fillStyle = paint; x.fill(); x.strokeStyle = "rgba(20,20,24,.7)"; x.lineWidth = 2; x.stroke();
    // distinctive broad DX lamp and indicators
    rr(-23, -34, 46, 20, 8, s.retro ? "#d8d6d0" : "#292c34");
    rr(-17, -30, 34, 12, 6, "#fff7d6");
    rr(-25, -28, 5, 9, 2, "#ff9b46"); rr(20, -28, 5, 9, 2, "#ff9b46");
    // classic DX tri-stripe, updated with the electric K mark
    if (s.retro) {
      rr(-20, -5, 40, 4, 1, "#d92b27"); rr(-18, 1, 36, 3, 1, "#2457b8");
      rr(-8, 10, 16, 11, 4, "#20232a");
    } else {
      rr(-8, 5, 16, 16, 5, "rgba(20,25,35,.82)");
      x.fillStyle = "#fff"; x.font = "bold 11px sans-serif"; x.textAlign = "center"; x.fillText("K", 0, 17);
      x.fillStyle = "rgba(255,255,255,.55)"; x.fillRect(-12, 25, 24, 2);
    }
    if (s.inv > 0) {
      x.strokeStyle = `rgba(255,226,100,${.35 + .25 * Math.sin(s.t / 4)})`;
      x.lineWidth = 3; x.beginPath(); x.ellipse(0, 1, 34, 52, 0, 0, Math.PI * 2); x.stroke();
    }
    x.restore();
  }
  function frame() {
    if (G !== s) return;
    s.t++;
    if (s.st == "run") {
      s.slow = Math.max(0, s.slow - 0.008);
      s.sp = Math.min(8.5, 4 + s.sc / 520) * (1 - s.slow);
      s.sc += s.sp * 0.08;
      s.dist += s.sp;
      s.inv = Math.max(0, s.inv - 1);
      s.shake = Math.max(0, s.shake - 1);
      if (s.retro && s.sc >= 800) {
        s.retro = false;
        s.flash = 60;
        s.ob = [];
        s.pk = [];
        s.lives = Math.min(5, s.lives + 1);
      }
      s.next -= s.sp;
      if (s.next <= 0) {
        spawn();
        s.next = Math.max(142, 210 - s.sc / 24);
      }
      s.x += (lx(s.lane) - s.x) * 0.22;
      s.ob.forEach((o) => (o.y += s.sp * (1 - o.v)));
      s.pk.forEach((p) => (p.y += s.sp));
      s.ob = s.ob.filter((o) => {
        if (
          Math.abs(o.x - s.x) < (o.w + 22) / 2 &&
          Math.abs(o.y - PY) < (o.h + 54) / 2
        ) {
          if (o.k == "bump") {
            if (!o.hit) {
              o.hit = 1;
              s.slow = 0.28;
              s.shake = 5;
            }
            return true;
          }
          if (s.inv <= 0) {
            s.lives--;
            s.inv = 105;
            s.shake = 7;
            s.slow = 0.24;
          }
          return false;
        }
        return o.y < H + 120;
      });
      s.pk = s.pk.filter((p) => {
        if (Math.abs(p.x - s.x) < 28 && Math.abs(p.y - PY) < 40) {
          s.sc += 75;
          s.inv = Math.max(s.inv, 48);
          return false;
        }
        return p.y < H + 40;
      });
      if (s.lives <= 0) {
        s.st = "over";
        const b = Math.max(get("kbest", 0), Math.floor(s.sc));
        put("kbest", b);
        $("#gb").textContent = "Best " + b;
        const g = $("#gover");
        g.style.display = "block";
        g.innerHTML = `<h3>${s.retro ? "The legend needs a rest" : "Out of juice"}</h3><p>You scored ${Math.floor(s.sc)}. Tap the game to ride again, or try the real thing.</p><a class="btn" href="#test-ride">Book a test ride</a>`;
      }
    }
    x.save();
    if (s.shake)
      x.translate(
        (Math.random() - 0.5) * s.shake,
        (Math.random() - 0.5) * s.shake,
      );
    x.fillStyle = s.retro ? "#b9a77d" : "#61746c";
    x.fillRect(-10, -10, W + 20, H + 20);
    const road = x.createLinearGradient(RX, 0, RX + LW * 4, 0);
    road.addColorStop(0, "#292c30"); road.addColorStop(.5, "#42464b"); road.addColorStop(1, "#292c30");
    x.fillStyle = road;
    x.fillRect(RX, -10, LW * 4, H + 20);
    x.fillStyle = "#e7e1ce";
    x.fillRect(RX - 4, -10, 4, H + 20);
    x.fillRect(RX + LW * 4, -10, 4, H + 20);
    const d0 = s.dist % 60;
    for (let l = 1; l < 4; l++)
      for (let y = -60; y < H + 60; y += 60)
        x.fillRect(RX + LW * l - 2, y + d0, 4, 30);
    s.pk.forEach((p) => {
      x.fillStyle = s.retro ? "#b5651d" : "#ffe600";
      x.beginPath();
      x.arc(p.x, p.y, 13, 0, 7);
      x.fill();
      x.fillStyle = "#111";
      x.font = "bold 14px sans-serif";
      x.textAlign = "center";
      x.fillStyle = "#24252a"; x.beginPath(); x.moveTo(p.x + 3, p.y - 9); x.lineTo(p.x - 5, p.y + 1); x.lineTo(p.x - 1, p.y + 1); x.lineTo(p.x - 3, p.y + 9); x.lineTo(p.x + 6, p.y - 2); x.lineTo(p.x + 2, p.y - 2); x.closePath(); x.fill();
    });
    s.ob.forEach(drawOb);
    drawP();
    x.restore();
    x.fillStyle = "#fff";
    x.font = "bold 22px sans-serif";
    x.textAlign = "left";
    x.fillText("LIVES " + s.lives, 10, 28);
    if (s.flash > 0) {
      x.fillStyle = `rgba(255,255,255,${s.flash / 60})`;
      x.fillRect(0, 0, W, H);
      x.fillStyle = "#d92b27";
      x.font = '800 58px "Barlow Condensed",Impact,sans-serif';
      x.textAlign = "center";
      x.fillText("NOW ELECTRIC", W / 2, H / 2);
      s.flash--;
    }
    if (s.st != "run") {
      x.fillStyle = "rgba(0,0,0,.6)";
      x.fillRect(0, 0, W, H);
      x.fillStyle = "#fff";
      x.textAlign = "center";
      x.font = '800 52px "Barlow Condensed",Impact,sans-serif';
      x.fillText(
        s.st == "ready" ? "RIDE THROUGH INDIA" : "GAME OVER",
        W / 2,
        H / 2 - 20,
      );
      x.font = "20px sans-serif";
      x.fillText(
        s.st == "ready" ? "Tap or press Space to start" : "Tap to ride again",
        W / 2,
        H / 2 + 20,
      );
      if (s.st == "ready")
        x.fillText("Swipe, tap left or right, or use ← →", W / 2, H / 2 + 50);
    }
    $("#gs").textContent = "Score " + Math.floor(s.sc);
    $("#gm").textContent = s.retro ? "1984 · petrol" : "Today · electric";
    requestAnimationFrame(frame);
  }
  frame();
}

const CT = {};
let tk,
  pi = -1;
const TH = {
  Red: {
    ac: "#e5322d",
    on: "#fff",
    bg: "#150a0c",
    card: "#211316",
    line: "#3d2327",
    ink: "#f6efef",
    mut: "#bba5a8",
    navy: "#0b0506",
    glow: "#7a1d20",
    hd: "rgba(21,10,12,.82)",
    hdt: "#fff",
  },
  Blue: {
    ac: "#4a86f5",
    on: "#fff",
    bg: "#0a1020",
    card: "#121a30",
    line: "#25315a",
    ink: "#eef2fc",
    mut: "#9fb0d6",
    navy: "#060a16",
    glow: "#1d3f8f",
    hd: "rgba(10,16,32,.82)",
    hdt: "#fff",
  },
  Black: {
    ac: "#ff8a3d",
    on: "#111",
    bg: "#0d0d0f",
    card: "#17171a",
    line: "#2d2d33",
    ink: "#f3f3f5",
    mut: "#a4a4ad",
    navy: "#060607",
    glow: "#5a3418",
    hd: "rgba(13,13,15,.82)",
    hdt: "#fff",
  },
  Grey: {
    ac: "#b9c2d6",
    on: "#14171d",
    bg: "#12151a",
    card: "#1b1f27",
    line: "#313846",
    ink: "#f0f2f6",
    mut: "#a5adbd",
    navy: "#0a0c10",
    glow: "#4a5366",
    hd: "rgba(18,21,26,.82)",
    hdt: "#fff",
  },
  White: {
    ac: "#1b2a63",
    on: "#fff",
    bg: "#f2f3f6",
    card: "#fff",
    line: "#d5d9e6",
    ink: "#14204a",
    mut: "#56608a",
    navy: "#1b2a63",
    glow: "#c3cff5",
    hd: "rgba(255,255,255,.86)",
    hdt: "#14204a",
  },
};
function applyTheme(k) {
  tk = k;
  const t = TH[k],
    r = document.documentElement.style;
  [
    ["red", "ac"],
    ["on", "on"],
    ["bg", "bg"],
    ["card", "card"],
    ["line", "line"],
    ["ink", "ink"],
    ["mut", "mut"],
    ["navy", "navy"],
    ["glow", "glow"],
    ["hd", "hd"],
    ["hdt", "hdt"],
  ].forEach((a) => r.setProperty("--" + a[0], t[a[1]]));
  put("ktheme", k);
  document
    .querySelectorAll("[data-c],.dots button")
    .forEach((b) =>
      b.classList.toggle("on", (b.dataset.c || b.dataset.k) == k),
    );
  const cn = $("#cname");
  if (cn) cn.textContent = k;
  document.querySelectorAll("[data-cimg]").forEach((i) => (i.src = IMG.c[k]));
}
function setCol(k) {
  col = k;
  applyTheme(k);
  if (location.hash == "#models") render();
}
function pinSet(i) {
  if (i === pi) return;
  pi = i;
  document
    .querySelectorAll(".pin li")
    .forEach((l, j) => l.classList.toggle("on", j == i));
  document
    .querySelectorAll(".pv img")
    .forEach((m, j) => m.classList.toggle("on", j == i));
}
function initCar() {
  const car = $("#car");
  if (!car) return;
  const sl = [...car.querySelectorAll(".sl")],
    bars = [...car.querySelectorAll(".pg i")],
    D = 7000,
    still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let i = 0,
    acc = 0,
    last = performance.now(),
    paused = still,
    sx = null;
  const go = (n) => {
    i = (n + sl.length) % sl.length;
    sl.forEach((s, j) => s.classList.toggle("on", j == i));
    acc = 0;
    bars.forEach(
      (b, j) => (b.style.transform = j < i ? "scaleX(1)" : "scaleX(0)"),
    );
  };
  car
    .querySelectorAll(".pg button")
    .forEach((b, j) => (b.onclick = () => go(j)));
  $("#cprev").onclick = () => go(i - 1);
  $("#cnext").onclick = () => go(i + 1);
  car.onpointerdown = (e) => (sx = e.clientX);
  car.onpointerup = (e) => {
    if (sx != null && Math.abs(e.clientX - sx) > 50)
      go(i + (e.clientX < sx ? 1 : -1));
    sx = null;
  };
  car.onfocusin = () => { paused = true; };
  car.onfocusout = (e) => {
    if (!car.contains(e.relatedTarget)) paused = still;
  };
  go(0);
  CT.car = car;
  (function tick(now) {
    if (CT.car !== car) return;
    const dt = now - last;
    last = now;
    if (!paused && !document.hidden) {
      acc += dt;
      if (acc >= D) go(i + 1);
      else bars[i].style.transform = `scaleX(${acc / D})`;
    }
    requestAnimationFrame(tick);
  })(last);
}
const easeCount = (el) => {
  const to = +el.dataset.to,
    s = el.dataset.s || "",
    t0 = performance.now();
  (function f(n) {
    const p = Math.min(1, (n - t0) / 1200);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + s;
    if (p < 1) requestAnimationFrame(f);
  })(t0);
};
const IO = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        if (e.target.classList.contains("cnt")) easeCount(e.target);
        IO.unobserve(e.target);
      }
    }),
  { threshold: 0.15 },
);
function hook() {
  document.querySelectorAll(".wrap h2,.card,.qa a,.stats div").forEach((el) => {
    el.classList.add("rv");
    IO.observe(el);
  });
  document.querySelectorAll(".cnt").forEach((el) => {
    el.textContent = "0" + (el.dataset.s || "");
    IO.observe(el);
  });
  document.querySelectorAll(".fc").forEach((el) => IO.observe(el));
}
let tq = false;
addEventListener(
  "scroll",
  () => {
    if (tq) return;
    tq = true;
    requestAnimationFrame(() => {
      tq = false;
      const car = $("#car");
      if (car)
        car.style.setProperty("--p", Math.min(1, scrollY / car.offsetHeight));
      const pw = $(".pinw");
      if (pw) {
        const r = pw.getBoundingClientRect(),
          n = +pw.dataset.n;
        pinSet(
          Math.floor(
            Math.min(0.999, Math.max(0, -r.top / (r.height - innerHeight))) * n,
          ),
        );
      }
    });
  },
  { passive: true },
);
const dd = (l, it) =>
  `<div class="dd"><button aria-haspopup="true">${l} ▾</button><div class="dm">${it.map((i) => `<a href="#${i[0]}">${i[1]}</a>`).join("")}</div></div>`;
const navHtml = (p) =>
  dd("Vehicles", [
    ["models", "All models"],
    ["buy", "Buy and EMI"],
    ["test-ride", "Book a test ride"],
  ]) +
  [
    ["tech", "Technology"],
    ["game", "Ride the legend"],
  ]
    .map(
      (n) => `<a href="#${n[0]}" class="${n[0] == p ? "on" : ""}">${n[1]}</a>`,
    )
    .join("") +
  dd("More", [
    ["merch", "Merch"],
    ["community", "Community"],
    ["dealers", "Dealers"],
    ["legacy", "Legacy"],
  ]);
const TITLES = {
  models: "Models",
  tech: "Technology",
  game: "Ride the legend",
  buy: "Buy",
  merch: "Merch",
  community: "Community",
  dealers: "Dealers",
  legacy: "Legacy",
  "test-ride": "Test ride",
};
function render() {
  const h0 = (location.hash || "#home").slice(1),
    h = h0 == "history-form" ? "community" : h0,
    p = pages[h] ? h : "home";
  if (p != "game") G = null;
  CT.car = null;
  pi = -1;
  const f = () => {
    $("#app").innerHTML = pages[p]();
    $("#nav").innerHTML = navHtml(p);
    $("#nav").classList.remove("open");
    document.title = (TITLES[p] ? TITLES[p] + " – " : "") + "Kinetic DX";
    hook();
    initCar();
    pinSet(0);
    tkInit();
    heroInit();
    if (h0 == "history-form")
      setTimeout(() => {
        const f = $("#history-form");
        f && f.scrollIntoView();
      }, 60);
  };
  document.startViewTransition &&
  !matchMedia("(prefers-reduced-motion:reduce)").matches
    ? document.startViewTransition(f)
    : f();
}
{
  const last = get("ktheme", ""),
    ks = Object.keys(TH).filter((x) => x != last);
  tk = ks[Math.floor(Math.random() * ks.length)];
  col = tk;
  $("#dots").innerHTML = Object.keys(TH)
    .map(
      (k) =>
        `<button data-k="${k}" aria-label="${k} theme" title="${k}" style="background:${COL[k]}" onclick="setCol('${k}')"></button>`,
    )
    .join("");
  applyTheme(tk);
}
addEventListener("hashchange", () => {
  scrollTo(0, 0);
  render();
});
$("#city").onchange = render;
save();
render();
