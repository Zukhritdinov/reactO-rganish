/* =============================================
   REACT DEVELOPER ROADMAP 2026
   Interaktiv O'quv Platformasi — app.js
   ============================================= */

// ── STATE ──────────────────────────────────────
const STATE = {
  done: JSON.parse(localStorage.getItem('rdm_done') || '{}'),
  save() { localStorage.setItem('rdm_done', JSON.stringify(this.done)); }
};

// ── MODULE COLORS ──────────────────────────────
const MODULE_COLORS = [
  { color: '#7c3aed', light: '#a855f7' },
  { color: '#0ea5e9', light: '#38bdf8' },
  { color: '#10b981', light: '#34d399' },
  { color: '#f59e0b', light: '#fbbf24' },
  { color: '#ef4444', light: '#f87171' },
  { color: '#ec4899', light: '#f472b6' },
];

// ═══════════════════════════════════════════════
//   ROADMAP DATA — Barcha modullar va darslar
// ═══════════════════════════════════════════════
const ROADMAP = [
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // MODULE 1: JavaScript Chuqur
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 'm1',
    num: '01',
    title: 'Poydevor — JavaScript Chuqur',
    duration: '2-3 hafta',
    project: { icon: '🌤', name: 'Havo holati ilovasi', desc: 'fetch + DOM + async/await. API: OpenWeatherMap' },
    topics: [
      {
        id: 'm1t1',
        name: 'ES6+ Zamonaviy Sintaksis',
        desc: 'destructuring, spread/rest, optional chaining, nullish coalescing',
        lesson: {
          title: 'ES6+ Zamonaviy Sintaksis',
          subtitle: 'destructuring, spread/rest, optional chaining, nullish coalescing',
          theory: `
<div class="theory-block">
  <h3>1. Destructuring (Ajratib olish)</h3>
  <p>Destructuring — massiv yoki obyektdan qiymatlarni qisqa yo'l bilan ajratib olish usuli.</p>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JavaScript</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="cmt">// Obyekt destructuring</span>
<span class="kw">const</span> user = { name: <span class="str">'Ali'</span>, age: <span class="num">25</span>, city: <span class="str">'Toshkent'</span> };
<span class="kw">const</span> { name, age } = user;
<span class="fn">console</span>.log(name); <span class="cmt">// 'Ali'</span>

<span class="cmt">// Default qiymat bilan</span>
<span class="kw">const</span> { city = <span class="str">'Noma\\'lum'</span>, country = <span class="str">'O\\'zbekiston'</span> } = user;

<span class="cmt">// Massiv destructuring</span>
<span class="kw">const</span> [first, second, ...rest] = [<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>, <span class="num">40</span>];
<span class="fn">console</span>.log(first);  <span class="cmt">// 10</span>
<span class="fn">console</span>.log(rest);   <span class="cmt">// [30, 40]</span>

<span class="cmt">// React da ko'p ishlatiladi:</span>
<span class="kw">const</span> [count, setCount] = <span class="fn">useState</span>(<span class="num">0</span>);</pre>
  </div>
</div>
<div class="theory-block">
  <h3>2. Spread va Rest operatori</h3>
  <p><code>...</code> — uch nuqta — ikki maqsadda ishlatiladi:</p>
  <ul>
    <li><strong>Spread</strong>: massiv/obyektni "yoyib" yuborish</li>
    <li><strong>Rest</strong>: qolgan elementlarni yig'ish</li>
  </ul>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JavaScript</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="cmt">// Spread — massivni birlashtirish</span>
<span class="kw">const</span> a = [<span class="num">1</span>, <span class="num">2</span>, <span class="num">3</span>];
<span class="kw">const</span> b = [<span class="num">4</span>, <span class="num">5</span>];
<span class="kw">const</span> merged = [...a, ...b]; <span class="cmt">// [1,2,3,4,5]</span>

<span class="cmt">// Spread — obyektni nusxalash (React state uchun muhim!)</span>
<span class="kw">const</span> user = { name: <span class="str">'Ali'</span>, age: <span class="num">25</span> };
<span class="kw">const</span> updated = { ...user, age: <span class="num">26</span> }; <span class="cmt">// { name:'Ali', age:26 }</span>

<span class="cmt">// Rest — funksiya parametrlarida</span>
<span class="kw">function</span> <span class="fn">sum</span>(...nums) {
  <span class="kw">return</span> nums.<span class="fn">reduce</span>((acc, n) => acc + n, <span class="num">0</span>);
}
<span class="fn">sum</span>(<span class="num">1</span>, <span class="num">2</span>, <span class="num">3</span>, <span class="num">4</span>); <span class="cmt">// 10</span></pre>
  </div>
</div>
<div class="theory-block">
  <h3>3. Optional Chaining (?.) va Nullish Coalescing (??)</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JavaScript</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="cmt">// Optional Chaining — xavfsiz murojaat</span>
<span class="kw">const</span> user = { profile: { avatar: <span class="str">'img.png'</span> } };
<span class="fn">console</span>.log(user?.profile?.avatar); <span class="cmt">// 'img.png'</span>
<span class="fn">console</span>.log(user?.address?.city);   <span class="cmt">// undefined (xato emas!)</span>

<span class="cmt">// Nullish Coalescing — null/undefined bo'lsa default</span>
<span class="kw">const</span> name = user?.name ?? <span class="str">'Mehmon'</span>;
<span class="fn">console</span>.log(name); <span class="cmt">// 'Mehmon'</span>

<span class="cmt">// Farqi: || va ?? farqi</span>
<span class="fn">console</span>.log(<span class="num">0</span> || <span class="str">'default'</span>);  <span class="cmt">// 'default' (0 falsy)</span>
<span class="fn">console</span>.log(<span class="num">0</span> ?? <span class="str">'default'</span>);  <span class="cmt">// 0 (?? faqat null/undefined)</span></pre>
  </div>
  <div class="info-box tip">
    <span class="info-icon">💡</span>
    <span class="info-text"><strong>React da</strong>: <code>user?.name ?? 'Noma\'lum'</code> — API dan kelgan ma'lumot bo'sh bo'lsa default ko'rsatish uchun juda qulay!</span>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m1t1_1',
              num: 'Mashq 1',
              title: 'Destructuring qiling',
              desc: 'Quyidagi obyektdan `title` va `year` ni destructuring orqali ajratib oling va consolega chiqaring.',
              starter: `const movie = {
  title: "Inception",
  year: 2010,
  director: "Nolan",
  rating: 8.8
};

// Shu yerda destructuring yozing:
`,
              test: (code) => {
                try {
                  const logs = [];
                  const mockConsole = { log: (...a) => logs.push(a.join(' ')) };
                  const fn = new Function('console', code);
                  fn(mockConsole);
                  const allOut = logs.join(' ');
                  if (allOut.includes('Inception') && allOut.includes('2010')) {
                    return { ok: true, msg: '✅ Ajoyib! title va year to\'g\'ri ajratildi.' };
                  }
                  return { ok: false, msg: '❌ title va year ni consolega chiqaring.' };
                } catch (e) { return { ok: false, msg: '❌ Xato: ' + e.message }; }
              },
              hint: 'const { title, year } = movie; console.log(title, year);'
            },
            {
              id: 'ex_m1t1_2',
              num: 'Mashq 2',
              title: 'Spread bilan state yangilash',
              desc: 'user obyektini spread bilan nusxalab, faqat age ni 30 ga o\'zgartiring.',
              starter: `const user = { name: "Zafar", age: 25, city: "Toshkent" };

// Spread bilan yangi obyekt yarating (age=30):
const updated = 

console.log(updated);`,
              test: (code) => {
                try {
                  const logs = [];
                  const fn = new Function('console', code);
                  fn({ log: (...a) => logs.push(JSON.stringify(a)) });
                  const out = logs.join('');
                  if (out.includes('Zafar') && out.includes('30') && out.includes('Toshkent')) {
                    return { ok: true, msg: '✅ Zo\'r! Spread to\'g\'ri ishlatildi.' };
                  }
                  return { ok: false, msg: '❌ { ...user, age: 30 } shaklida yozing.' };
                } catch (e) { return { ok: false, msg: '❌ ' + e.message }; }
              },
              hint: 'const updated = { ...user, age: 30 };'
            }
          ],
          quiz: [
            {
              q: 'Quyidagi kod nima chiqaradi?\n`const [a, , b] = [1, 2, 3];`',
              options: ['a=1, b=2', 'a=1, b=3', 'a=1, b=undefined', 'Xato'],
              correct: 1,
              explain: '`[a, , b]` — o\'rta element o\'tkazib yuboriladi. a=1, b=3.'
            },
            {
              q: '`??` operatori `||` dan qanday farq qiladi?',
              options: [
                '`??` faqat null va undefined ni tekshiradi',
                '`??` barcha falsy qiymatlarni tekshiradi',
                '`??` va `||` bir xil ishlaydi',
                '`??` faqat stringlarda ishlaydi'
              ],
              correct: 0,
              explain: '`??` — faqat `null` va `undefined` uchun default qaytaradi. `0`, `""`, `false` lar uchun qaytarmaydi.'
            },
            {
              q: '`user?.address?.city` — address mavjud bo\'lmasa nima bo\'ladi?',
              options: ['TypeError: Cannot read property city', 'null', 'undefined', '""'],
              correct: 2,
              explain: 'Optional chaining `?.` — agar property mavjud bo\'lmasa `undefined` qaytaradi, xato chiqarmaydi.'
            },
            {
              q: 'Spread operatori qachon yangi nusxa yaratadi?',
              options: [
                'Har doim chuqur nusxa (deep copy) yaratadi',
                'Faqat birinchi darajali nusxa (shallow copy) yaratadi',
                'Asl obyektni o\'zgartiradi',
                'Spread nusxa yaratmaydi'
              ],
              correct: 1,
              explain: 'Spread `...` — shallow copy (sayoz nusxa) yaratadi. Ichki obyektlar havolasi saqlanib qoladi.'
            }
          ]
        }
      },
      {
        id: 'm1t2',
        name: 'Async/Await va Promise',
        desc: 'fetch API, error handling, Promise.all, real API chaqiriqlar',
        lesson: {
          title: 'Async/Await va Promise',
          subtitle: 'Asinxron dasturlash — fetch, Promise.all, xatolarni boshqarish',
          theory: `
<div class="theory-block">
  <h3>1. Promise nima?</h3>
  <p>Promise — kelajakda tayyor bo'ladigan qiymatni ifodalovchi obyekt. Uch holati bor: <strong>pending</strong>, <strong>fulfilled</strong>, <strong>rejected</strong>.</p>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JavaScript</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">const</span> myPromise = <span class="kw">new</span> <span class="fn">Promise</span>((resolve, reject) => {
  <span class="kw">const</span> success = <span class="kw">true</span>;
  <span class="kw">if</span> (success) {
    <span class="fn">resolve</span>(<span class="str">'Ma\'lumot tayyor!'</span>);
  } <span class="kw">else</span> {
    <span class="fn">reject</span>(<span class="kw">new</span> <span class="fn">Error</span>(<span class="str">'Xato yuz berdi'</span>));
  }
});

myPromise
  .<span class="fn">then</span>(data => <span class="fn">console</span>.log(data))   <span class="cmt">// 'Ma\'lumot tayyor!'</span>
  .<span class="fn">catch</span>(err => <span class="fn">console</span>.error(err));</pre>
  </div>
</div>
<div class="theory-block">
  <h3>2. Async/Await — Zamonaviy usul</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JavaScript</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="cmt">// Fetch + async/await + try/catch</span>
<span class="kw">async function</span> <span class="fn">getWeather</span>(city) {
  <span class="kw">try</span> {
    <span class="kw">const</span> res = <span class="kw">await</span> <span class="fn">fetch</span>(
      <span class="str">\`https://api.openweathermap.org/data/2.5/weather?q=\${city}&appid=KEY\`</span>
    );

    <span class="kw">if</span> (!res.ok) {
      <span class="kw">throw new</span> <span class="fn">Error</span>(<span class="str">\`HTTP Xato: \${res.status}\`</span>);
    }

    <span class="kw">const</span> data = <span class="kw">await</span> res.<span class="fn">json</span>();
    <span class="fn">console</span>.log(data.main.temp);
    <span class="kw">return</span> data;
  } <span class="kw">catch</span> (err) {
    <span class="fn">console</span>.error(<span class="str">'Xato:'</span>, err.message);
  }
}

<span class="fn">getWeather</span>(<span class="str">'Tashkent'</span>);</pre>
  </div>
</div>
<div class="theory-block">
  <h3>3. Promise.all — Parallel so'rovlar</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JavaScript</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="cmt">// Bir vaqtda bir nechta API chaqirish</span>
<span class="kw">async function</span> <span class="fn">loadDashboard</span>() {
  <span class="kw">const</span> [users, posts, stats] = <span class="kw">await</span> Promise.<span class="fn">all</span>([
    <span class="fn">fetch</span>(<span class="str">'/api/users'</span>).<span class="fn">then</span>(r => r.<span class="fn">json</span>()),
    <span class="fn">fetch</span>(<span class="str">'/api/posts'</span>).<span class="fn">then</span>(r => r.<span class="fn">json</span>()),
    <span class="fn">fetch</span>(<span class="str">'/api/stats'</span>).<span class="fn">then</span>(r => r.<span class="fn">json</span>()),
  ]);

  <span class="fn">console</span>.log(users, posts, stats);
}
<span class="cmt">// ✅ 3 ta so'rov parallel ketadi, hammasi tayyor bo'lgach davom etadi!</span></pre>
  </div>
  <div class="info-box warning">
    <span class="info-icon">⚠️</span>
    <span class="info-text"><strong>Eslatma:</strong> <code>Promise.all</code> — bitta so'rov xato bersa, hammasi reject bo'ladi. Har biri alohida xatoni boshqarish uchun <code>Promise.allSettled</code> ishlating.</span>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m1t2_1',
              num: 'Mashq 1',
              title: 'Async funksiya yozing',
              desc: 'Simulyatsiya qilingan API dan foydalanib, 1 soniyadan keyin foydalanuvchi nomini qaytaradigan async funksiya yozing.',
              starter: `// fakeApi() — 1 soniyada 'Ali Valiyev' qaytaradi
function fakeApi() {
  return new Promise(resolve => {
    setTimeout(() => resolve('Ali Valiyev'), 1000);
  });
}

// Shu yerda async funksiya yozing va console.log chiqaring:
async function getUser() {

}

getUser();`,
              test: (code) => {
                try {
                  if (code.includes('await') && code.includes('async') && code.includes('fakeApi')) {
                    return { ok: true, msg: '✅ To\'g\'ri! async/await ishlatdingiz.' };
                  }
                  return { ok: false, msg: '❌ async/await va fakeApi() ishlatish kerak.' };
                } catch (e) { return { ok: false, msg: '❌ ' + e.message }; }
              },
              hint: 'const user = await fakeApi(); console.log(user);'
            }
          ],
          quiz: [
            {
              q: '`async` funksiya har doim nima qaytaradi?',
              options: ['undefined', 'Promise', 'Callback', 'Generator'],
              correct: 1,
              explain: '`async` funksiya har doim Promise qaytaradi. `return 5` yozsangiz ham `Promise.resolve(5)` bo\'ladi.'
            },
            {
              q: '`await` qayerda ishlatilishi mumkin?',
              options: ['Har qanday funksiyada', 'Faqat async funksiya ichida', 'Faqat .then() ichida', 'Global scope da'],
              correct: 1,
              explain: '`await` faqat `async` deb belgilangan funksiya ichida ishlatilishi mumkin.'
            },
            {
              q: 'Promise.all() qachon reject bo\'ladi?',
              options: [
                'Barcha promiselar reject bo\'lganda',
                'Birinchi promise reject bo\'lganda',
                'Oxirgi promise reject bo\'lganda',
                'Hech qachon reject bo\'lmaydi'
              ],
              correct: 1,
              explain: 'Promise.all() — birinchi reject bo\'lgan promise bilan darhol reject bo\'ladi.'
            }
          ]
        }
      },
      {
        id: 'm1t3',
        name: 'Array Metodlari',
        desc: 'map, filter, reduce, find — React logikasi asosi',
        lesson: {
          title: 'Array Metodlari',
          subtitle: 'map, filter, reduce, find — React da eng ko\'p ishlatiladigan metodlar',
          theory: `
<div class="theory-block">
  <h3>1. map() — Har elementni o'zgartirish</h3>
  <p>Yangi massiv yaratadi. Har bir elementni o'zgartiradi. React da ro'yxat render uchun asosiy usul.</p>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JavaScript</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">const</span> numbers = [<span class="num">1</span>, <span class="num">2</span>, <span class="num">3</span>, <span class="num">4</span>, <span class="num">5</span>];

<span class="cmt">// Ikkilantirish</span>
<span class="kw">const</span> doubled = numbers.<span class="fn">map</span>(n => n * <span class="num">2</span>);
<span class="cmt">// [2, 4, 6, 8, 10]</span>

<span class="cmt">// Obyektlardan string yaratish</span>
<span class="kw">const</span> users = [
  { id: <span class="num">1</span>, name: <span class="str">'Ali'</span> },
  { id: <span class="num">2</span>, name: <span class="str">'Vali'</span> },
];
<span class="kw">const</span> names = users.<span class="fn">map</span>(u => u.name);
<span class="cmt">// ['Ali', 'Vali']</span>

<span class="cmt">// React da (JSX qaytaradi):</span>
<span class="cmt">// users.map(u => &lt;li key={u.id}&gt;{u.name}&lt;/li&gt;)</span></pre>
  </div>
</div>
<div class="theory-block">
  <h3>2. filter() va find()</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JavaScript</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">const</span> products = [
  { id: <span class="num">1</span>, name: <span class="str">'Noutbuk'</span>, price: <span class="num">5000</span>, inStock: <span class="kw">true</span> },
  { id: <span class="num">2</span>, name: <span class="str">'Telefon'</span>, price: <span class="num">1200</span>, inStock: <span class="kw">false</span> },
  { id: <span class="num">3</span>, name: <span class="str">'Planshet'</span>, price: <span class="num">800</span>, inStock: <span class="kw">true</span> },
];

<span class="cmt">// filter — shartga mos elementlar massivi</span>
<span class="kw">const</span> available = products.<span class="fn">filter</span>(p => p.inStock);
<span class="cmt">// [Noutbuk, Planshet]</span>

<span class="kw">const</span> affordable = products.<span class="fn">filter</span>(p => p.price < <span class="num">2000</span>);
<span class="cmt">// [Telefon, Planshet]</span>

<span class="cmt">// find — birinchi moslikni qaytaradi</span>
<span class="kw">const</span> laptop = products.<span class="fn">find</span>(p => p.id === <span class="num">1</span>);
<span class="cmt">// { id:1, name:'Noutbuk', ... }</span></pre>
  </div>
</div>
<div class="theory-block">
  <h3>3. reduce() — Eng kuchli metod</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JavaScript</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">const</span> cart = [
  { name: <span class="str">'Noutbuk'</span>, price: <span class="num">5000</span>, qty: <span class="num">1</span> },
  { name: <span class="str">'Sichqoncha'</span>, price: <span class="num">50</span>, qty: <span class="num">2</span> },
  { name: <span class="str">'Klaviatura'</span>, price: <span class="num">120</span>, qty: <span class="num">1</span> },
];

<span class="cmt">// Jami summa hisoblash</span>
<span class="kw">const</span> total = cart.<span class="fn">reduce</span>((sum, item) => {
  <span class="kw">return</span> sum + item.price * item.qty;
}, <span class="num">0</span>);
<span class="fn">console</span>.log(total); <span class="cmt">// 5220</span>

<span class="cmt">// Massivni obyektga aylantirish</span>
<span class="kw">const</span> byId = cart.<span class="fn">reduce</span>((acc, item) => {
  acc[item.name] = item.price;
  <span class="kw">return</span> acc;
}, {});
<span class="cmt">// { Noutbuk: 5000, Sichqoncha: 50, Klaviatura: 120 }</span></pre>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m1t3_1',
              num: 'Mashq 1',
              title: 'map va filter birlashma',
              desc: 'Faqat aktiv (active: true) foydalanuvchilar nomlarini katta harf bilan qaytaring.',
              starter: `const users = [
  { name: 'ali', active: true },
  { name: 'vali', active: false },
  { name: 'soli', active: true },
];

// Faqat aktiv userlar nomlarini KATTA harf bilan:
const result = 

console.log(result); // ['ALI', 'SOLI']`,
              test: (code) => {
                try {
                  const logs = [];
                  const fn = new Function('console', code);
                  fn({ log: (...a) => logs.push(JSON.stringify(a)) });
                  const out = logs.join('');
                  if (out.includes('ALI') && out.includes('SOLI') && !out.includes('VALI')) {
                    return { ok: true, msg: '✅ Mukammal! filter + map to\'g\'ri ishlatildi.' };
                  }
                  return { ok: false, msg: '❌ .filter(u=>u.active).map(u=>u.name.toUpperCase())' };
                } catch (e) { return { ok: false, msg: '❌ ' + e.message }; }
              },
              hint: 'const result = users.filter(u => u.active).map(u => u.name.toUpperCase());'
            },
            {
              id: 'ex_m1t3_2',
              num: 'Mashq 2',
              title: 'reduce bilan summa',
              desc: 'Savat elementlari narxlari yig\'indisini reduce bilan toping.',
              starter: `const cart = [
  { name: 'Kitob', price: 25 },
  { name: 'Qalam', price: 5 },
  { name: 'Daftar', price: 10 },
];

const total = 

console.log(total); // 40`,
              test: (code) => {
                try {
                  const logs = [];
                  const fn = new Function('console', code);
                  fn({ log: (...a) => logs.push(a.join(' ')) });
                  if (logs.join('').includes('40')) {
                    return { ok: true, msg: '✅ To\'g\'ri! Jami: 40.' };
                  }
                  return { ok: false, msg: '❌ cart.reduce((sum, item) => sum + item.price, 0)' };
                } catch (e) { return { ok: false, msg: '❌ ' + e.message }; }
              },
              hint: 'const total = cart.reduce((sum, item) => sum + item.price, 0);'
            }
          ],
          quiz: [
            {
              q: '`map()` va `filter()` qanday farq qiladi?',
              options: [
                'Ikkalasi ham bir xil ishlaydi',
                'map() har elementni o\'zgartiradi, filter() shartga mos elementlarni tanlaydi',
                'filter() elementlarni o\'zgartiradi, map() tanlaydi',
                'map() faqat raqamlar bilan ishlaydi'
              ],
              correct: 1,
              explain: 'map() — barcha elementlarni qayta ishlaydi, yangi massiv. filter() — shartga mos elementlarni tanlaydi.'
            },
            {
              q: '`[1,2,3].reduce((acc, n) => acc + n, 0)` nima qaytaradi?',
              options: ['[1,2,3]', '6', '0', '3'],
              correct: 1,
              explain: 'reduce — 0+1=1, 1+2=3, 3+3=6. Natija: 6.'
            },
            {
              q: 'find() va filter() farqi?',
              options: [
                'find() birinchi mos elementni qaytaradi, filter() massiv qaytaradi',
                'filter() birinchi elementni qaytaradi',
                'Ikkalasi massiv qaytaradi',
                'find() massiv qaytaradi'
              ],
              correct: 0,
              explain: 'find() — birinchi mos elementni qaytaradi (yoki undefined). filter() — barcha mos elementlar massivini qaytaradi.'
            }
          ]
        }
      },
      {
        id: 'm1t4',
        name: 'Modullar (ESM)',
        desc: 'import/export, named vs default, module pattern',
        lesson: {
          title: 'ES Modullar (ESM)',
          subtitle: 'import/export — kodni tashkil etish usuli',
          theory: `
<div class="theory-block">
  <h3>Named va Default Export</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JavaScript</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="cmt">// utils.js — named exports</span>
<span class="kw">export function</span> <span class="fn">add</span>(a, b) { <span class="kw">return</span> a + b; }
<span class="kw">export function</span> <span class="fn">multiply</span>(a, b) { <span class="kw">return</span> a * b; }
<span class="kw">export const</span> PI = <span class="num">3.14159</span>;

<span class="cmt">// user.js — default export</span>
<span class="kw">export default function</span> <span class="fn">getUser</span>() {
  <span class="kw">return</span> { name: <span class="str">'Ali'</span>, role: <span class="str">'admin'</span> };
}

<span class="cmt">// main.js — import</span>
<span class="kw">import</span> getUser <span class="kw">from</span> <span class="str">'./user.js'</span>;          <span class="cmt">// default</span>
<span class="kw">import</span> { add, PI } <span class="kw">from</span> <span class="str">'./utils.js'</span>;      <span class="cmt">// named</span>
<span class="kw">import</span> * <span class="kw">as</span> utils <span class="kw">from</span> <span class="str">'./utils.js'</span>;       <span class="cmt">// hammasi</span>
<span class="kw">import</span> { add <span class="kw">as</span> sum } <span class="kw">from</span> <span class="str">'./utils.js'</span>;  <span class="cmt">// alias</span></pre>
  </div>
  <div class="info-box">
    <span class="info-icon">📌</span>
    <span class="info-text"><strong>Qoida:</strong> Har faylda faqat bitta <code>default export</code> bo'lishi mumkin, lekin xohlagan miqdorda <code>named export</code> bo'lishi mumkin.</span>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m1t4_1',
              num: 'Mashq 1',
              title: 'Named vs Default farqini toping',
              desc: 'Qaysi import sintaksisi to\'g\'ri? Quyidagi kodda xatoni toping va to\'g\'rilang.',
              starter: `// Faraz qiling: math.js da
// export default function square(n) { return n*n; }
// export function cube(n) { return n*n*n; }

// Quyidagi import to'g'rimi? Tuzating:
import { square } from './math.js';     // 1-qator
import cube from './math.js';           // 2-qator

console.log(square(4)); // 16
console.log(cube(3));   // 27`,
              test: (code) => {
                if ((code.includes('import square from') || code.includes("import square from './math.js'")) &&
                  (code.includes('import { cube }') || code.includes("import { cube } from"))) {
                  return { ok: true, msg: '✅ To\'g\'ri! default import {}siz, named import {}bilan.' };
                }
                return { ok: false, msg: '❌ square — default, shuning uchun {}siz. cube — named, {}bilan import qilinadi.' };
              },
              hint: "import square from './math.js'; // default — {}siz\nimport { cube } from './math.js'; // named — {}bilan"
            }
          ],
          quiz: [
            {
              q: 'Default export ni import qilish qanday?',
              options: ["import { myFunc } from './file'", "import myFunc from './file'", "import * from './file'", "require('./file')"],
              correct: 1,
              explain: "Default export — qavslar {} siz import qilinadi va istalgan nom beriladi."
            },
            {
              q: 'Bir faylda nechta default export bo\'lishi mumkin?',
              options: ['Cheksiz', 'Faqat 1 ta', '2 ta', '10 tagacha'],
              correct: 1,
              explain: 'Har bir faylda faqat bitta default export bo\'lishi mumkin.'
            }
          ]
        }
      },
      {
        id: 'm1t5',
        name: 'Closure va Scope',
        desc: 'lexical scope, hoisting, useCallback ni tushunish uchun zamin',
        lesson: {
          title: 'Closure va Scope',
          subtitle: 'Lexical scope, hoisting, useCallback ning asosi',
          theory: `
<div class="theory-block">
  <h3>1. Scope — O'zgaruvchining ko'rinish doirasi</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JavaScript</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="cmt">// Global scope</span>
<span class="kw">const</span> appName = <span class="str">'MyApp'</span>;

<span class="kw">function</span> <span class="fn">outer</span>() {
  <span class="kw">const</span> x = <span class="num">10</span>; <span class="cmt">// function scope</span>

  <span class="kw">function</span> <span class="fn">inner</span>() {
    <span class="kw">const</span> y = <span class="num">20</span>; <span class="cmt">// inner scope</span>
    <span class="fn">console</span>.log(x); <span class="cmt">// 10 ✅ outer dan ko'radi</span>
    <span class="fn">console</span>.log(appName); <span class="cmt">// 'MyApp' ✅ global ko'radi</span>
  }

  <span class="fn">console</span>.log(y); <span class="cmt">// ❌ ReferenceError! y inner da</span>
}</pre>
  </div>
</div>
<div class="theory-block">
  <h3>2. Closure — Kuchli pattern</h3>
  <p>Closure — funksiya o'zini yaratgan scope dagi o'zgaruvchilarni "eslab qolishi".</p>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JavaScript</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">function</span> <span class="fn">makeCounter</span>() {
  <span class="kw">let</span> count = <span class="num">0</span>; <span class="cmt">// bu o'zgaruvchi closure da saqlanadi</span>

  <span class="kw">return</span> {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count,
  };
}

<span class="kw">const</span> counter = <span class="fn">makeCounter</span>();
counter.<span class="fn">increment</span>(); <span class="cmt">// 1</span>
counter.<span class="fn">increment</span>(); <span class="cmt">// 2</span>
counter.<span class="fn">decrement</span>(); <span class="cmt">// 1</span>
<span class="fn">console</span>.log(counter.<span class="fn">getCount</span>()); <span class="cmt">// 1</span>

<span class="cmt">// React useCallback — closure bilan ishlaydi:</span>
<span class="cmt">// const handleClick = useCallback(() => {</span>
<span class="cmt">//   console.log(count); // count ni closure orqali oladi</span>
<span class="cmt">// }, [count]);</span></pre>
  </div>
  <div class="info-box tip">
    <span class="info-icon">💡</span>
    <span class="info-text">React da <code>useState</code>, <code>useEffect</code>, <code>useCallback</code> — hammasi closure ga asoslangan. Closureni tushunish hooks ni tushunishning kaliti!</span>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m1t5_1',
              num: 'Mashq 1',
              title: 'Closure yozing',
              desc: 'Har safar chaqirilganda son qo\'shadigan multiplier funksiyasi yarating. multiply(3)(4) = 12 bo\'lsin.',
              starter: `// multiply(3)(4) => 12 bo'lsin (Currying + Closure)
function multiply(x) {
  // Shu yerda closure yozing:

}

console.log(multiply(3)(4)); // 12
console.log(multiply(2)(10)); // 20`,
              test: (code) => {
                try {
                  const logs = [];
                  const fn = new Function('console', code);
                  fn({ log: (...a) => logs.push(a.join(' ')) });
                  const out = logs.join(' ');
                  if (out.includes('12') && out.includes('20')) {
                    return { ok: true, msg: '✅ Ajoyib! Closure to\'g\'ri ishlayapti.' };
                  }
                  return { ok: false, msg: '❌ return (y) => x * y; shaklida yozing.' };
                } catch (e) { return { ok: false, msg: '❌ ' + e.message }; }
              },
              hint: 'return function(y) { return x * y; };'
            }
          ],
          quiz: [
            {
              q: 'Closure nima?',
              options: [
                'Funksiyani to\'xtatish usuli',
                'Funksiya o\'z tashqi scope dagi o\'zgaruvchilarga murojaat qila olishi',
                'Global o\'zgaruvchilar',
                'Modul sistema'
              ],
              correct: 1,
              explain: 'Closure — funksiya o\'zini yaratgan leksik scope dagi o\'zgaruvchilarni "eslab qoladi".'
            },
            {
              q: 'Hoisting nima?',
              options: [
                'O\'zgaruvchi e\'lonlarini kod tepasiga ko\'tarish',
                'Funksiyani ko\'chirish',
                'Modullarni import qilish',
                'Async kodni yuqoriga ko\'tarish'
              ],
              correct: 0,
              explain: 'Hoisting — var va funksiya e\'lonlari kod bajarilishidan oldin "yuqoriga ko\'tariladi". let/const ham hoisting bo\'ladi, lekin Temporal Dead Zone tufayli ishlatib bo\'lmaydi.'
            }
          ]
        }
      }
    ]
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // MODULE 2: React Asoslari
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 'm2',
    num: '02',
    title: 'React Asoslari',
    duration: '3-4 hafta',
    project: { icon: '✅', name: 'Todo ilovasi (localStorage)', desc: 'CRUD, localStorage, filter (all/active/done), drag & drop' },
    topics: [
      {
        id: 'm2t1',
        name: 'JSX va Komponentlar',
        desc: 'function component, props, children, fragment',
        lesson: {
          title: 'JSX va Komponentlar',
          subtitle: 'React ning asosi — komponentlar va JSX sintaksisi',
          theory: `
<div class="theory-block">
  <h3>1. JSX — JavaScript + HTML</h3>
  <p>JSX — JavaScript ichida HTML yozish imkonini beradi. Babel uni <code>React.createElement()</code> ga aylantiradi.</p>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="cmt">// JSX</span>
<span class="kw">const</span> element = (
  &lt;<span class="fn">div</span> className=<span class="str">"card"</span>&gt;
    &lt;<span class="fn">h1</span>&gt;Salom, {name}!&lt;/<span class="fn">h1</span>&gt;
    &lt;<span class="fn">p</span>&gt;Yosh: {age}&lt;/<span class="fn">p</span>&gt;
  &lt;/<span class="fn">div</span>&gt;
);

<span class="cmt">// JSX qoidalari:</span>
<span class="cmt">// 1. class → className</span>
<span class="cmt">// 2. for → htmlFor</span>
<span class="cmt">// 3. Bitta root element (yoki Fragment)</span>
<span class="cmt">// 4. {} ichida JS ifodalar</span>
<span class="cmt">// 5. Self-closing: &lt;img /&gt; &lt;input /&gt;</span></pre>
  </div>
</div>
<div class="theory-block">
  <h3>2. Funksional Komponent va Props</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="cmt">// Komponent — katta harf bilan boshlanadi!</span>
<span class="kw">function</span> <span class="fn">UserCard</span>({ name, age, avatar, children }) {
  <span class="kw">return</span> (
    &lt;<span class="fn">div</span> className=<span class="str">"card"</span>&gt;
      &lt;<span class="fn">img</span> src={avatar} alt={name} /&gt;
      &lt;<span class="fn">h2</span>&gt;{name}&lt;/<span class="fn">h2</span>&gt;
      &lt;<span class="fn">span</span>&gt;{age} yosh&lt;/<span class="fn">span</span>&gt;
      {children}  <span class="cmt">// ichiga joylangan elementlar</span>
    &lt;/<span class="fn">div</span>&gt;
  );
}

<span class="cmt">// Ishlatish:</span>
&lt;<span class="fn">UserCard</span> name=<span class="str">"Ali"</span> age={<span class="num">25</span>} avatar=<span class="str">"/img.png"</span>&gt;
  &lt;<span class="fn">button</span>&gt;Profil&lt;/<span class="fn">button</span>&gt;  <span class="cmt">// children</span>
&lt;/<span class="fn">UserCard</span>&gt;</pre>
  </div>
</div>
<div class="theory-block">
  <h3>3. Fragment — Ildiz elementisiz</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="cmt">// ❌ Xato — ikki element</span>
<span class="kw">return</span> (
  &lt;<span class="fn">h1</span>&gt;Sarlavha&lt;/<span class="fn">h1</span>&gt;
  &lt;<span class="fn">p</span>&gt;Matn&lt;/<span class="fn">p</span>&gt;
);

<span class="cmt">// ✅ Fragment bilan</span>
<span class="kw">return</span> (
  &lt;&gt;
    &lt;<span class="fn">h1</span>&gt;Sarlavha&lt;/<span class="fn">h1</span>&gt;
    &lt;<span class="fn">p</span>&gt;Matn&lt;/<span class="fn">p</span>&gt;
  &lt;/&gt;
);</pre>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m2t1_1',
              num: 'Mashq 1',
              title: 'JSX qoidalarini toping',
              desc: 'Quyidagi JSX kodda 3 ta xato bor. Ularni toping.',
              starter: `// Bu JSX kodda xatolar bor, toping va tuzating:
function ProductCard(props) {
  return (
    <div class="product">           // Xato 1
      <img src={props.image}>       // Xato 2
      <h2>{props.name}</h2>
      <p for="price">{props.price}</p>  // Xato 3
    </div>
  );
}

// To'g'rilangan kodni yozing:`,
              test: (code) => {
                const hasClassName = code.includes('className=');
                const hasSelfClose = code.includes('<img') && (code.includes('/>') || code.includes('img />'));
                const hasHtmlFor = code.includes('htmlFor=');
                if (hasClassName && hasSelfClose && hasHtmlFor) {
                  return { ok: true, msg: '✅ Zo\'r! Barcha 3 xatoni topdingiz.' };
                }
                const found = [hasClassName, hasSelfClose, hasHtmlFor].filter(Boolean).length;
                return { ok: false, msg: `❌ ${found}/3 xato topildi. class→className, img/>selfclose, for→htmlFor` };
              },
              hint: '1. class="..." → className="..."\n2. <img src=...> → <img src=... />\n3. for="..." → htmlFor="..."'
            }
          ],
          quiz: [
            {
              q: 'JSX da HTML class atributi qanday yoziladi?',
              options: ['class="..."', 'className="..."', 'htmlClass="..."', 'cssClass="..."'],
              correct: 1,
              explain: 'JSX da `class` — JavaScript kalit so\'zi, shuning uchun `className` ishlatiladi.'
            },
            {
              q: 'Props nima?',
              options: [
                'Component ichidagi o\'zgaruvchilar',
                'Parent component dan child ga uzatiladigan ma\'lumotlar',
                'Global state',
                'CSS stillar'
              ],
              correct: 1,
              explain: 'Props (properties) — parent komponentdan child komponentga ma\'lumot uzatish usuli. Read-only.'
            },
            {
              q: 'Komponent nomi qanday boshlanishi kerak?',
              options: ['Kichik harf bilan', 'Katta harf bilan', 'Underscore bilan', 'Dollar belgisi bilan'],
              correct: 1,
              explain: 'React komponent nomlari KATTA harf bilan boshlanishi shart — bu DOM elementlaridan ajratish uchun.'
            }
          ]
        }
      },
      {
        id: 'm2t2',
        name: 'useState va useEffect',
        desc: 'state boshqaruvi, side effects, cleanup funksiyalar',
        lesson: {
          title: 'useState va useEffect',
          subtitle: 'React Hooks — state va side effects boshqaruvi',
          theory: `
<div class="theory-block">
  <h3>1. useState — Komponent holati</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">import</span> { useState } <span class="kw">from</span> <span class="str">'react'</span>;

<span class="kw">function</span> <span class="fn">Counter</span>() {
  <span class="cmt">// [qiymat, o'zgartiruvchi] = useState(boshlang'ich)</span>
  <span class="kw">const</span> [count, setCount] = <span class="fn">useState</span>(<span class="num">0</span>);
  <span class="kw">const</span> [name, setName] = <span class="fn">useState</span>(<span class="str">''</span>);

  <span class="kw">const</span> <span class="fn">increment</span> = () => <span class="fn">setCount</span>(prev => prev + <span class="num">1</span>);
  <span class="cmt">// ↑ prev — oldingi qiymat (xavfsizroq)</span>

  <span class="kw">return</span> (
    &lt;<span class="fn">div</span>&gt;
      &lt;<span class="fn">p</span>&gt;Soni: {count}&lt;/<span class="fn">p</span>&gt;
      &lt;<span class="fn">button</span> onClick={increment}&gt;+1&lt;/<span class="fn">button</span>&gt;
      &lt;<span class="fn">button</span> onClick={() => <span class="fn">setCount</span>(<span class="num">0</span>)}&gt;Reset&lt;/<span class="fn">button</span>&gt;
    &lt;/<span class="fn">div</span>&gt;
  );
}</pre>
  </div>
  <div class="info-box warning">
    <span class="info-icon">⚠️</span>
    <span class="info-text">State ni to'g'ridan to'g'ri o'zgartirmang! <code>count++</code> — xato. Har doim setter funksiyasini ishlating: <code>setCount(count + 1)</code>.</span>
  </div>
</div>
<div class="theory-block">
  <h3>2. useEffect — Yon ta'sirlar</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">import</span> { useState, useEffect } <span class="kw">from</span> <span class="str">'react'</span>;

<span class="kw">function</span> <span class="fn">UserProfile</span>({ userId }) {
  <span class="kw">const</span> [user, setUser] = <span class="fn">useState</span>(<span class="kw">null</span>);
  <span class="kw">const</span> [loading, setLoading] = <span class="fn">useState</span>(<span class="kw">true</span>);

  <span class="fn">useEffect</span>(() => {
    <span class="cmt">// userId o'zgarganda bajariladi</span>
    <span class="kw">let</span> cancelled = <span class="kw">false</span>;

    <span class="kw">async function</span> <span class="fn">loadUser</span>() {
      <span class="kw">const</span> data = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">\`/api/users/\${userId}\`</span>).<span class="fn">then</span>(r => r.<span class="fn">json</span>());
      <span class="kw">if</span> (!cancelled) <span class="fn">setUser</span>(data);
      <span class="fn">setLoading</span>(<span class="kw">false</span>);
    }

    <span class="fn">loadUser</span>();

    <span class="kw">return</span> () => { cancelled = <span class="kw">true</span>; }; <span class="cmt">// Cleanup!</span>
  }, [userId]); <span class="cmt">// dependency array</span>

  <span class="kw">if</span> (loading) <span class="kw">return</span> &lt;<span class="fn">p</span>&gt;Yuklanmoqda...&lt;/<span class="fn">p</span>&gt;;
  <span class="kw">return</span> &lt;<span class="fn">h1</span>&gt;{user?.name}&lt;/<span class="fn">h1</span>&gt;;
}</pre>
  </div>
</div>
<div class="theory-block">
  <h3>useEffect dependency array qoidasi</h3>
  <ul>
    <li><code>useEffect(fn)</code> — har render da ishlaydi</li>
    <li><code>useEffect(fn, [])</code> — faqat birinchi render da (componentDidMount)</li>
    <li><code>useEffect(fn, [x, y])</code> — x yoki y o'zgarganda ishlaydi</li>
    <li><code>return () => {}</code> — cleanup (componentWillUnmount)</li>
  </ul>
</div>`,
          exercises: [
            {
              id: 'ex_m2t2_1',
              num: 'Mashq 1',
              title: 'useState xatosini toping',
              desc: 'Quyidagi kodda state noto\'g\'ri yangilanmoqda. Xatoni toping va tuzating.',
              starter: `function BuggyCounter() {
  const [count, setCount] = useState(0);
  
  // Bu kod xato! Nima uchun?
  const handleClick = () => {
    count = count + 1;  // XATO!
    setCount(count);
  };
  
  return <button onClick={handleClick}>{count}</button>;
}

// To'g'ri variant:`,
              test: (code) => {
                if (code.includes('setCount(prev') || code.includes('setCount(count + 1)') || code.includes('setCount(c =>')) {
                  return { ok: true, msg: '✅ To\'g\'ri! State setter funksiyasi orqali yangilanadi.' };
                }
                return { ok: false, msg: '❌ count = ... xato. setCount(prev => prev + 1) ishlatish kerak.' };
              },
              hint: 'const handleClick = () => setCount(prev => prev + 1);'
            }
          ],
          quiz: [
            {
              q: 'useState da state ni to\'g\'ridan to\'g\'ri o\'zgartirsa nima bo\'ladi?',
              options: [
                'Ishlaydi, ammo sekin bo\'ladi',
                'Re-render bo\'lmaydi, UI yangilanmaydi',
                'Xato chiqadi',
                'State o\'chib ketadi'
              ],
              correct: 1,
              explain: 'State ni to\'g\'ridan to\'g\'ri o\'zgartirish React ga o\'zgarish haqida bildirmaydi, shuning uchun UI yangilanmaydi.'
            },
            {
              q: 'useEffect da bo\'sh dependency array `[]` qachon ishlaydi?',
              options: [
                'Har render da',
                'Hech qachon',
                'Faqat birinchi render da (mount)',
                'Faqat oxirgi render da (unmount)'
              ],
              correct: 2,
              explain: 'useEffect(fn, []) — faqat komponent birinchi marta render bo\'lganda ishlaydi. componentDidMount ga teng.'
            },
            {
              q: 'useEffect cleanup funksiyasi qachon chaqiriladi?',
              options: [
                'Komponent qayta render bo\'lishidan oldin va unmount da',
                'Faqat unmount da',
                'Har render dan keyin',
                'Cleanup funksiyasi yo\'q'
              ],
              correct: 0,
              explain: 'Cleanup — har yangi effect ishlamasdan oldin va komponent unmount bo\'lganda chaqiriladi.'
            }
          ]
        }
      },
      {
        id: 'm2t3',
        name: 'Event Handling',
        desc: 'onClick, onChange, onSubmit — synthetic events',
        lesson: {
          title: 'Event Handling',
          subtitle: 'React da hodisalarni boshqarish — synthetic events',
          theory: `
<div class="theory-block">
  <h3>React Synthetic Events</h3>
  <p>React barcha native hodisalarni o'z "Synthetic Event" da o'raydi — barcha brauzerlarda bir xil ishlash uchun.</p>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">function</span> <span class="fn">FormExample</span>() {
  <span class="kw">const</span> [text, setText] = <span class="fn">useState</span>(<span class="str">''</span>);

  <span class="cmt">// onClick — tugma bosilganda</span>
  <span class="kw">const</span> <span class="fn">handleClick</span> = (e) => {
    e.<span class="fn">preventDefault</span>(); <span class="cmt">// default xatti-harakatni to'xtatish</span>
    <span class="fn">console</span>.log(<span class="str">'Bosildi!'</span>, e.target);
  };

  <span class="cmt">// onChange — input o'zgarganda</span>
  <span class="kw">const</span> <span class="fn">handleChange</span> = (e) => {
    <span class="fn">setText</span>(e.target.value);
  };

  <span class="cmt">// onSubmit — form yuborganda</span>
  <span class="kw">const</span> <span class="fn">handleSubmit</span> = (e) => {
    e.<span class="fn">preventDefault</span>(); <span class="cmt">// sahifani reload qilishni to'xtatadi</span>
    <span class="fn">console</span>.log(<span class="str">'Yuborildi:'</span>, text);
  };

  <span class="kw">return</span> (
    &lt;<span class="fn">form</span> onSubmit={handleSubmit}&gt;
      &lt;<span class="fn">input</span>
        value={text}
        onChange={handleChange}
        placeholder=<span class="str">"Yozing..."</span>
      /&gt;
      &lt;<span class="fn">button</span> type=<span class="str">"submit"</span>&gt;Yuborish&lt;/<span class="fn">button</span>&gt;
    &lt;/<span class="fn">form</span>&gt;
  );
}</pre>
  </div>
  <div class="info-box">
    <span class="info-icon">📌</span>
    <span class="info-text"><strong>Muhim:</strong> Event handlerlarni JSX da chaqirmang! <br/>
    ❌ <code>onClick={handleClick()}</code> — darhol chaqiradi<br/>
    ✅ <code>onClick={handleClick}</code> — bosilganda chaqiradi</span>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m2t3_1',
              num: 'Mashq 1',
              title: 'Event handler xatosini toping',
              desc: 'Quyidagi 3 ta koddan qaysi biri to\'g\'ri?',
              starter: `// Qaysi variant to'g'ri? Sababini yozing.

// A:
<button onClick={handleDelete(item.id)}>O'chir</button>

// B:
<button onClick={() => handleDelete(item.id)}>O'chir</button>

// C:
<button onClick="handleDelete(item.id)">O'chir</button>

// Javob va sabab:`,
              test: (code) => {
                if (code.toLowerCase().includes('b') && (code.includes('arrow') || code.includes("() =>") || code.includes('anon') || code.includes('to\'g\'ri') || code.includes('togri'))) {
                  return { ok: true, msg: '✅ B to\'g\'ri! Arrow funksiya bilan chaqirish kerak.' };
                }
                if (code.includes('B') && !code.includes('C') && !code.includes('A:')) {
                  return { ok: true, msg: '✅ B to\'g\'ri! Arrow funksiya chaqirishda to\'g\'ri usul.' };
                }
                return { ok: false, msg: '❌ B variant to\'g\'ri: () => handleDelete(item.id). A — render da darhol chaqiradi. C — string qabul qilinmaydi.' };
              },
              hint: 'B variant to\'g\'ri: () => handleDelete(item.id)\nA — render da darhol chaqiriladi (xato)\nC — JSX stringni event handler sifatida qabul qilmaydi'
            }
          ],
          quiz: [
            {
              q: '`e.preventDefault()` nima qiladi?',
              options: [
                'Eventni boshqa elementlarga tarqalishini to\'xtatadi',
                'Brauzerni default xatti-harakatini (form submit, link) to\'xtatadi',
                'Komponentni qayta render qiladi',
                'State ni reset qiladi'
              ],
              correct: 1,
              explain: 'preventDefault() — form submit (sahifani reload), link o\'tishi kabi default browser harakatlarini to\'xtatadi.'
            },
            {
              q: 'React da event handlerlar HTML dan qanday farq qiladi?',
              options: [
                'Farq yo\'q',
                'camelCase: onClick, onChange (HTML da onclick, onchange)',
                'Katta harf bilan: OnClick',
                'Prefix bilan: react-onClick'
              ],
              correct: 1,
              explain: 'React da hodisalar camelCase: onClick, onChange, onSubmit. HTML da kichik: onclick, onchange.'
            }
          ]
        }
      },
      {
        id: 'm2t4',
        name: 'Conditional Rendering',
        desc: '&&, ternary, early return pattern',
        lesson: {
          title: 'Conditional Rendering',
          subtitle: 'Shartli ko\'rsatish — &&, ternary, early return',
          theory: `
<div class="theory-block">
  <h3>3 ta usul</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">function</span> <span class="fn">Dashboard</span>({ user, isLoading, error }) {

  <span class="cmt">// 1. Early return — eng toza usul</span>
  <span class="kw">if</span> (isLoading) <span class="kw">return</span> &lt;<span class="fn">Spinner</span> /&gt;;
  <span class="kw">if</span> (error) <span class="kw">return</span> &lt;<span class="fn">ErrorMessage</span> msg={error} /&gt;;

  <span class="kw">return</span> (
    &lt;<span class="fn">div</span>&gt;
      <span class="cmt">// 2. && operator — faqat true da ko'rsatadi</span>
      {user.isAdmin && &lt;<span class="fn">AdminPanel</span> /&gt;}

      <span class="cmt">// 3. Ternary — ikki variant</span>
      &lt;<span class="fn">span</span>&gt;
        {user.isPremium ? <span class="str">'👑 Premium'</span> : <span class="str">'Free'</span>}
      &lt;/<span class="fn">span</span>&gt;

      <span class="cmt">// ⚠️ && da 0 diqqat!</span>
      {<span class="num">0</span> && &lt;<span class="fn">p</span>&gt;Ko'rinmaydi&lt;/<span class="fn">p</span>&gt;}
      <span class="cmt">// ↑ Bu 0 ni ekranga chiqaradi!</span>

      <span class="cmt">// ✅ To'g'ri:</span>
      {count > <span class="num">0</span> && &lt;<span class="fn">p</span>&gt;{count} element&lt;/<span class="fn">p</span>&gt;}
    &lt;/<span class="fn">div</span>&gt;
  );
}</pre>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m2t4_1',
              num: 'Mashq 1',
              title: 'Conditional rendering',
              desc: 'Foydalanuvchi login bo\'lgan bo\'lsa "Xush kelibsiz, [name]!" ko\'rsating, aks holda "Iltimos kiring" tugmasini ko\'rsating.',
              starter: `const user = { name: "Ali", isLoggedIn: true };

// Conditional rendering yozing:
function Greeting({ user }) {
  return (
    <div>
      {/* Shu yerda shartli ko'rsatishni yozing */}
    </div>
  );
}`,
              test: (code) => {
                const hasTernary = code.includes('?') && code.includes(':');
                const hasAnd = code.includes('&&');
                const hasIf = code.includes('if (');
                if (hasTernary || hasAnd || hasIf) {
                  return { ok: true, msg: '✅ To\'g\'ri! Shartli ko\'rsatish ishlatildi.' };
                }
                return { ok: false, msg: '❌ Ternary (? :) yoki && operatoridan foydalaning.' };
              },
              hint: '{user.isLoggedIn ? <p>Xush kelibsiz, {user.name}!</p> : <button>Kirish</button>}'
            }
          ],
          quiz: [
            {
              q: '`{0 && <Component />}` nima ko\'rsatadi?',
              options: ['Hech narsa', '<Component />', '0 raqamini', 'false'],
              correct: 2,
              explain: 'JSX da 0 — falsy, lekin React uni ekranga chiqaradi. `{count > 0 && <Component />}` ishlatish kerak.'
            },
            {
              q: 'Early return pattern qachon ishlatiladi?',
              options: [
                'Har doim',
                'Loading, error kabi holatlar uchun komponent boshida',
                'Faqat xato holatlarda',
                'Faqat server da'
              ],
              correct: 1,
              explain: 'Early return — loading, error, empty state kabi holatlarni boshida hal qiladi. Kod o\'qilishi yaxshilanadi.'
            }
          ]
        }
      },
      {
        id: 'm2t5',
        name: 'List va Key',
        desc: 'array.map(), key prop ahamiyati, reconciliation',
        lesson: {
          title: 'List va Key',
          subtitle: 'Ro\'yxatlar — map(), key prop va React reconciliation',
          theory: `
<div class="theory-block">
  <h3>React da ro'yxatlar</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">const</span> products = [
  { id: <span class="num">1</span>, name: <span class="str">'Noutbuk'</span>, price: <span class="num">5000</span> },
  { id: <span class="num">2</span>, name: <span class="str">'Telefon'</span>, price: <span class="num">1200</span> },
  { id: <span class="num">3</span>, name: <span class="str">'Planshet'</span>, price: <span class="num">800</span> },
];

<span class="kw">function</span> <span class="fn">ProductList</span>() {
  <span class="kw">return</span> (
    &lt;<span class="fn">ul</span>&gt;
      {products.<span class="fn">map</span>(product => (
        <span class="cmt">// key — React uchun majburiy!</span>
        &lt;<span class="fn">li</span> key={product.id}&gt;
          &lt;<span class="fn">strong</span>&gt;{product.name}&lt;/<span class="fn">strong</span>&gt; —
          \${product.price}
        &lt;/<span class="fn">li</span>&gt;
      ))}
    &lt;/<span class="fn">ul</span>&gt;
  );
}

<span class="cmt">// ❌ Index ni key sifatida ishlatmang (agar ro'yxat o'zgarsa)</span>
products.<span class="fn">map</span>((p, index) => &lt;<span class="fn">li</span> key={index}&gt;...&lt;/<span class="fn">li</span>&gt;);

<span class="cmt">// ✅ Unikal ID ishlatish</span>
products.<span class="fn">map</span>(p => &lt;<span class="fn">li</span> key={p.id}&gt;...&lt;/<span class="fn">li</span>&gt;);</pre>
  </div>
  <div class="info-box">
    <span class="info-icon">🔑</span>
    <span class="info-text"><strong>Key nima uchun kerak?</strong> React reconciliation — key orqali qaysi element qo'shildi/o'chirildi/o'zgarganini tezda aniqlaydi va minimal DOM o'zgarishlar qiladi.</span>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m2t5_1',
              num: 'Mashq 1',
              title: 'Ro\'yxat render qiling',
              desc: 'cities massivini ul/li bilan render qiling. Har bir shaharning ID si key bo\'lsin.',
              starter: `const cities = [
  { id: 'tsh', name: 'Toshkent' },
  { id: 'smr', name: 'Samarqand' },
  { id: 'bxr', name: 'Buxoro' },
];

function CityList() {
  return (
    <ul>
      {/* map bilan render qiling, key = id */}
    </ul>
  );
}`,
              test: (code) => {
                if (code.includes('.map(') && code.includes('key=') && (code.includes('key={') || code.includes('key="'))) {
                  return { ok: true, msg: '✅ To\'g\'ri! map va key to\'g\'ri ishlatildi.' };
                }
                return { ok: false, msg: '❌ .map() ishlatib, har <li> ga key={city.id} qo\'shing.' };
              },
              hint: '{cities.map(city => (<li key={city.id}>{city.name}</li>))}'
            }
          ],
          quiz: [
            {
              q: 'Nima uchun key sifatida array index ishlatish yomon?',
              options: [
                'Index 0 dan boshlanadi',
                'Ro\'yxat tartibi o\'zgarsa React noto\'g\'ri element tanib oladi',
                'Index juda katta bo\'lishi mumkin',
                'Index string bo\'lishi kerak'
              ],
              correct: 1,
              explain: 'Ro\'yxat o\'rtasidan element qo\'shilsa yoki o\'chirilsa, indekslar siljiydi. React noto\'g\'ri elementni yangilashi mumkin.'
            }
          ]
        }
      }
    ]
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // MODULE 3: React Chuqur
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 'm3',
    num: '03',
    title: 'React Chuqur — Hooks va Patterns',
    duration: '4-5 hafta',
    project: { icon: '🛒', name: 'E-commerce Savat', desc: 'Context + useReducer bilan savat, mahsulot filtr, qidiruv, fake API' },
    topics: [
      {
        id: 'm3t1',
        name: 'useRef va useMemo',
        desc: 'DOM access, qiymat saqlash, performance optimallash',
        lesson: {
          title: 'useRef va useMemo',
          subtitle: 'DOM access, qiymat saqlash va performance optimallash',
          theory: `
<div class="theory-block">
  <h3>1. useRef — Re-rendersiz murojaat</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">import</span> { useRef } <span class="kw">from</span> <span class="str">'react'</span>;

<span class="kw">function</span> <span class="fn">SearchInput</span>() {
  <span class="kw">const</span> inputRef = <span class="fn">useRef</span>(<span class="kw">null</span>);

  <span class="kw">const</span> <span class="fn">focusInput</span> = () => {
    inputRef.current.<span class="fn">focus</span>(); <span class="cmt">// DOM ga to'g'ridan murojaat</span>
  };

  <span class="cmt">// Re-render chaqirmasdan qiymat saqlash:</span>
  <span class="kw">const</span> renderCount = <span class="fn">useRef</span>(<span class="num">0</span>);
  renderCount.current++; <span class="cmt">// bu render chaqirmaydi!</span>

  <span class="kw">return</span> (
    &lt;&gt;
      &lt;<span class="fn">input</span> ref={inputRef} placeholder=<span class="str">"Qidiring..."</span> /&gt;
      &lt;<span class="fn">button</span> onClick={focusInput}&gt;Focus&lt;/<span class="fn">button</span>&gt;
    &lt;/&gt;
  );
}</pre>
  </div>
</div>
<div class="theory-block">
  <h3>2. useMemo — Og'ir hisoblashlarni memoize qilish</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">import</span> { useMemo } <span class="kw">from</span> <span class="str">'react'</span>;

<span class="kw">function</span> <span class="fn">ProductList</span>({ products, search, sortBy }) {
  <span class="cmt">// Bu hisoblash har render da qayta bajarilmaydi</span>
  <span class="kw">const</span> filteredProducts = <span class="fn">useMemo</span>(() => {
    <span class="kw">return</span> products
      .<span class="fn">filter</span>(p => p.name.<span class="fn">toLowerCase</span>().<span class="fn">includes</span>(search))
      .<span class="fn">sort</span>((a, b) => a[sortBy] - b[sortBy]);
  }, [products, search, sortBy]); <span class="cmt">// faqat bular o'zgarganda</span>

  <span class="kw">return</span> filteredProducts.<span class="fn">map</span>(p =>
    &lt;<span class="fn">ProductCard</span> key={p.id} {...p} /&gt;
  );
}
<span class="cmt">// ✅ 10 000 mahsulot bo'lsa ham har render da filter bajarilmaydi!</span></pre>
  </div>
  <div class="info-box warning">
    <span class="info-icon">⚠️</span>
    <span class="info-text">useMemo ni hamma joyda ishlatmang! Oddiy hisoblashlar uchun qo'shgan xarajat (overhead) foydadan ko'proq. Faqat sekin hisoblashlar uchun ishlating.</span>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m3t1_1',
              num: 'Mashq 1',
              title: 'useRef yoki useState?',
              desc: 'Quyidagi holatlar uchun useRef mi yoki useState mi to\'g\'ri? Sababini yozing.',
              starter: `// Har bir holat uchun useRef yoki useState tanlang:

// 1. Input qiymati ko'rsatish uchun (UI yangilanishi kerak)
const value = ??? ('');

// 2. Timer ID saqlash (UI ga kerak emas)
const timerId = ??? (null);

// 3. Form data (submit da ishlatiladi)
const formData = ??? ({});

// 4. Input ga focus berish
const inputRef = ??? (null);`,
              test: (code) => {
                const line1ok = code.match(/1[\s\S]*?useState/);
                const line2ok = code.match(/2[\s\S]*?useRef/);
                const line4ok = code.match(/4[\s\S]*?useRef/);
                if (line1ok && line2ok && line4ok) {
                  return { ok: true, msg: '✅ To\'g\'ri tanlov! useState — UI uchun, useRef — DOM/qiymat saqlash.' };
                }
                return { ok: false, msg: '❌ 1→useState, 2→useRef, 3→useState, 4→useRef' };
              },
              hint: '1. useState — UI ko\'rsatishi kerak\n2. useRef — timer ID re-render kerak emas\n3. useState — submit da kerak\n4. useRef — DOM murojaat'
            }
          ],
          quiz: [
            {
              q: 'useRef va useState ning asosiy farqi?',
              options: [
                'useRef faqat stringlar uchun',
                'useRef o\'zgartirilganda re-render bo\'lmaydi',
                'useState DOM ga murojaat qila oladi',
                'Farqi yo\'q'
              ],
              correct: 1,
              explain: 'useRef.current o\'zgarganda React re-render qilmaydi. useState esa har o\'zgarishda render chaqiradi.'
            },
            {
              q: 'useMemo qachon ishlatish kerak?',
              options: [
                'Har doim',
                'Hech qachon, useState yetarli',
                'Og\'ir hisoblashlar yoki katta massivlar filter/sort da',
                'Faqat number tiplar uchun'
              ],
              correct: 2,
              explain: 'useMemo — og\'ir hisoblashlarni memoize qiladi. Oddiy hisoblashlar uchun qo\'llash keraksiz murakkablik qo\'shadi.'
            }
          ]
        }
      },
      {
        id: 'm3t2',
        name: 'useCallback',
        desc: 'funksiya memoization, child re-render oldini olish',
        lesson: {
          title: 'useCallback',
          subtitle: 'Funksiya memoization — child komponent optimallash',
          theory: `
<div class="theory-block">
  <h3>useCallback — Funksiyani memoize qilish</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">import</span> { useCallback, memo } <span class="kw">from</span> <span class="str">'react'</span>;

<span class="cmt">// Child — React.memo bilan render optimallash</span>
<span class="kw">const</span> ProductItem = <span class="fn">memo</span>(({ product, onDelete }) => {
  <span class="fn">console</span>.log(<span class="str">'ProductItem render'</span>, product.id);
  <span class="kw">return</span> (
    &lt;<span class="fn">div</span>&gt;
      {product.name}
      &lt;<span class="fn">button</span> onClick={() => <span class="fn">onDelete</span>(product.id)}&gt;
        O'chir
      &lt;/<span class="fn">button</span>&gt;
    &lt;/<span class="fn">div</span>&gt;
  );
});

<span class="cmt">// Parent</span>
<span class="kw">function</span> <span class="fn">ProductList</span>() {
  <span class="kw">const</span> [products, setProducts] = <span class="fn">useState</span>([...]);

  <span class="cmt">// useCallback — har render da yangi funksiya yaratilmaydi</span>
  <span class="kw">const</span> handleDelete = <span class="fn">useCallback</span>((id) => {
    <span class="fn">setProducts</span>(prev => prev.<span class="fn">filter</span>(p => p.id !== id));
  }, []); <span class="cmt">// dependency yo'q — setProducts stable</span>

  <span class="kw">return</span> products.<span class="fn">map</span>(p =>
    &lt;<span class="fn">ProductItem</span> key={p.id} product={p} onDelete={handleDelete} /&gt;
  );
}</pre>
  </div>
  <div class="info-box tip">
    <span class="info-icon">💡</span>
    <span class="info-text">useCallback — React.memo bilan juft ishlaydi. Agar child <code>memo</code> bilan o'ralmagan bo'lsa, useCallback foyda bermaydi.</span>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m3t2_1',
              num: 'Mashq 1',
              title: 'useCallback qo\'shing',
              desc: 'Quyidagi kodda handleAdd funksiyasini useCallback bilan memoize qiling.',
              starter: `function ShoppingCart({ items, dispatch }) {
  // Bu funksiyani useCallback bilan o'rang:
  const handleAdd = (item) => {
    dispatch({ type: 'ADD_ITEM', item });
  };

  return items.map(item => (
    <CartItem key={item.id} item={item} onAdd={handleAdd} />
  ));
}`,
              test: (code) => {
                if (code.includes('useCallback') && code.includes('[dispatch]') || code.includes('useCallback') && code.includes('[]')) {
                  return { ok: true, msg: '✅ To\'g\'ri! useCallback dependency array bilan.' };
                }
                if (code.includes('useCallback')) {
                  return { ok: true, msg: '✅ useCallback ishlatildi! Dependency arrayni tekshiring: [dispatch].' };
                }
                return { ok: false, msg: '❌ useCallback(() => {...}, [dispatch]) shaklida yozing.' };
              },
              hint: 'const handleAdd = useCallback((item) => {\n  dispatch({ type: \'ADD_ITEM\', item });\n}, [dispatch]);'
            }
          ],
          quiz: [
            {
              q: 'useCallback va useMemo farqi?',
              options: [
                'Ikkalasi bir xil',
                'useCallback funksiyani, useMemo qiymatni memoize qiladi',
                'useMemo funksiyani memoize qiladi',
                'useCallback faqat async uchun'
              ],
              correct: 1,
              explain: 'useCallback — funksiyani memoize qiladi. useMemo — hisoblash natijasini (qiymatni) memoize qiladi.'
            }
          ]
        }
      },
      {
        id: 'm3t3',
        name: 'useContext',
        desc: 'prop drilling muammo, Context API, provider pattern',
        lesson: {
          title: 'useContext — Context API',
          subtitle: 'Prop drilling muammosini hal qilish',
          theory: `
<div class="theory-block">
  <h3>Prop Drilling muammosi</h3>
  <p>Prop drilling — ma'lumotni ko'p darajali komponentlar orqali uzatish. Bu kodni murakkablashtiradi.</p>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="cmt">// 1. Context yaratish</span>
<span class="kw">const</span> CartContext = <span class="fn">createContext</span>(<span class="kw">null</span>);

<span class="cmt">// 2. Custom hook (yaxshi amaliyot)</span>
<span class="kw">export function</span> <span class="fn">useCart</span>() {
  <span class="kw">const</span> ctx = <span class="fn">useContext</span>(CartContext);
  <span class="kw">if</span> (!ctx) <span class="kw">throw new</span> <span class="fn">Error</span>(<span class="str">'useCart: Provider topilmadi!'</span>);
  <span class="kw">return</span> ctx;
}

<span class="cmt">// 3. Provider yaratish</span>
<span class="kw">export function</span> <span class="fn">CartProvider</span>({ children }) {
  <span class="kw">const</span> [cart, setCart] = <span class="fn">useState</span>([]);

  <span class="kw">const</span> <span class="fn">addToCart</span> = (item) =>
    <span class="fn">setCart</span>(prev => [...prev, item]);

  <span class="kw">const</span> value = { cart, addToCart, total: cart.length };

  <span class="kw">return</span> (
    &lt;<span class="fn">CartContext</span>.Provider value={value}&gt;
      {children}
    &lt;/<span class="fn">CartContext</span>.Provider&gt;
  );
}

<span class="cmt">// 4. Istalgan joyda ishlatish:</span>
<span class="kw">function</span> <span class="fn">ProductCard</span>({ product }) {
  <span class="kw">const</span> { addToCart } = <span class="fn">useCart</span>();
  <span class="kw">return</span> &lt;<span class="fn">button</span> onClick={() => <span class="fn">addToCart</span>(product)}&gt;+&lt;/<span class="fn">button</span>&gt;;
}</pre>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m3t3_1',
              num: 'Mashq 1',
              title: 'Context bosqichlarini tartiblang',
              desc: 'Context ishlatish uchun 3 ta asosiy qadam qaysi tartibda bajariladi?',
              starter: `// Quyidagi 3 qadamni to'g'ri tartibda yozing:

// A: const { user } = useContext(UserContext);
// B: const UserContext = createContext(null);
// C: <UserContext.Provider value={userData}>

// To'g'ri tartib: ___, ___, ___`,
              test: (code) => {
                if (code.includes('B') && code.includes('C') && code.includes('A')) {
                  const idx = [code.indexOf('B'), code.indexOf('C'), code.indexOf('A')];
                  if (idx[0] < idx[1] && idx[1] < idx[2]) {
                    return { ok: true, msg: '✅ To\'g\'ri tartib: B (yaratish) → C (provider) → A (ishlatish).' };
                  }
                }
                return { ok: false, msg: '❌ To\'g\'ri tartib: B → C → A. Avval Context yaratiladi, keyin Provider, keyin useContext.' };
              },
              hint: 'To\'g\'ri tartib: B → C → A\n1. B: createContext() — yaratish\n2. C: Provider — o\'rash\n3. A: useContext() — ishlatish'
            }
          ],
          quiz: [
            {
              q: 'Context qachon ishlatish kerak?',
              options: [
                'Har doim useState o\'rniga',
                'Global ma\'lumotlar: auth, theme, savat, til uchun',
                'Faqat styling uchun',
                'Faqat API chaqiriqlar uchun'
              ],
              correct: 1,
              explain: 'Context — global ma\'lumotlar (auth, theme, cart, language) uchun. Har komponent uchun emas — performance muammosi bo\'lishi mumkin.'
            },
            {
              q: 'Provider qayerga joylashtiriladi?',
              options: [
                'Faqat App.jsx da',
                'Foydalanuvchi komponentning o\'zida',
                'Context ga kirishi kerak bo\'lgan barcha komponentlarni o\'rovchi joyda',
                'index.html da'
              ],
              correct: 2,
              explain: 'Provider — Context ga kirishi kerak bo\'lgan barcha komponentlarni "o\'rab" turishi kerak. Odatda App yoki layout komponentda.'
            }
          ]
        }
      },
      {
        id: 'm3t4',
        name: 'Custom Hooks',
        desc: 'useFetch, useLocalStorage, useDebounce — logikani ajratish',
        lesson: {
          title: 'Custom Hooks',
          subtitle: 'useFetch, useLocalStorage, useDebounce — logikani qayta ishlatish',
          theory: `
<div class="theory-block">
  <h3>Custom Hook — "use" prefiksi bilan</h3>
  <p>Custom Hook — oddiy funksiya, lekin ichida boshqa hooklar ishlatadi. Logikani qayta ishlatish uchun.</p>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="cmt">// useFetch — API dan ma'lumot olish</span>
<span class="kw">function</span> <span class="fn">useFetch</span>(url) {
  <span class="kw">const</span> [data, setData] = <span class="fn">useState</span>(<span class="kw">null</span>);
  <span class="kw">const</span> [loading, setLoading] = <span class="fn">useState</span>(<span class="kw">true</span>);
  <span class="kw">const</span> [error, setError] = <span class="fn">useState</span>(<span class="kw">null</span>);

  <span class="fn">useEffect</span>(() => {
    <span class="kw">let</span> cancelled = <span class="kw">false</span>;
    <span class="fn">fetch</span>(url)
      .<span class="fn">then</span>(r => r.<span class="fn">json</span>())
      .<span class="fn">then</span>(d => { <span class="kw">if</span> (!cancelled) <span class="fn">setData</span>(d); })
      .<span class="fn">catch</span>(e => { <span class="kw">if</span> (!cancelled) <span class="fn">setError</span>(e.message); })
      .<span class="fn">finally</span>(() => { <span class="kw">if</span> (!cancelled) <span class="fn">setLoading</span>(<span class="kw">false</span>); });
    <span class="kw">return</span> () => { cancelled = <span class="kw">true</span>; };
  }, [url]);

  <span class="kw">return</span> { data, loading, error };
}

<span class="cmt">// useDebounce — qidiruv uchun</span>
<span class="kw">function</span> <span class="fn">useDebounce</span>(value, delay = <span class="num">400</span>) {
  <span class="kw">const</span> [debounced, setDebounced] = <span class="fn">useState</span>(value);
  <span class="fn">useEffect</span>(() => {
    <span class="kw">const</span> timer = <span class="fn">setTimeout</span>(() => <span class="fn">setDebounced</span>(value), delay);
    <span class="kw">return</span> () => <span class="fn">clearTimeout</span>(timer); <span class="cmt">// cleanup!</span>
  }, [value, delay]);
  <span class="kw">return</span> debounced;
}

<span class="cmt">// useLocalStorage — localStorage + state</span>
<span class="kw">function</span> <span class="fn">useLocalStorage</span>(key, initialValue) {
  <span class="kw">const</span> [value, setValue] = <span class="fn">useState</span>(() => {
    <span class="kw">const</span> saved = localStorage.<span class="fn">getItem</span>(key);
    <span class="kw">return</span> saved ? <span class="fn">JSON</span>.<span class="fn">parse</span>(saved) : initialValue;
  });

  <span class="kw">const</span> set = (val) => {
    <span class="fn">setValue</span>(val);
    localStorage.<span class="fn">setItem</span>(key, <span class="fn">JSON</span>.<span class="fn">stringify</span>(val));
  };

  <span class="kw">return</span> [value, set];
}

<span class="cmt">// Ishlatish — juda qulay!</span>
<span class="kw">function</span> <span class="fn">SearchPage</span>() {
  <span class="kw">const</span> [search, setSearch] = <span class="fn">useState</span>(<span class="str">''</span>);
  <span class="kw">const</span> debouncedSearch = <span class="fn">useDebounce</span>(search, <span class="num">350</span>);
  <span class="kw">const</span> { data, loading } = <span class="fn">useFetch</span>(<span class="str">\`/api/search?q=\${debouncedSearch}\`</span>);
  <span class="cmt">// ✅ Foydalanuvchi terishi to'xtagan 350ms keyin so'rov ketadi</span>
}</pre>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m3t4_1',
              num: 'Mashq 1',
              title: 'useToggle hook yozing',
              desc: 'true/false holatini almashtiradigan useToggle custom hook yozing.',
              starter: `// useToggle hook:
// - Boshlang'ich qiymatni qabul qilsin
// - [value, toggle] qaytarsin
// - toggle() — qiymatni o'girsin

function useToggle(initialValue = false) {
  // Shu yerda yozing:

}

// Ishlatish:
function Modal() {
  const [isOpen, toggleModal] = useToggle(false);
  return (
    <>
      <button onClick={toggleModal}>
        {isOpen ? 'Yopish' : 'Ochish'}
      </button>
      {isOpen && <div>Modal mazmuni</div>}
    </>
  );
}`,
              test: (code) => {
                if (code.includes('useState') && code.includes('useToggle') &&
                  (code.includes('!') || code.includes('prev =>') || code.includes('!prev'))) {
                  return { ok: true, msg: '✅ Zo\'r! useToggle custom hook yozildi.' };
                }
                return { ok: false, msg: '❌ useState bilan yozing. toggle = () => setValue(prev => !prev)' };
              },
              hint: 'function useToggle(init = false) {\n  const [value, setValue] = useState(init);\n  const toggle = () => setValue(prev => !prev);\n  return [value, toggle];\n}'
            }
          ],
          quiz: [
            {
              q: 'Custom Hook qoidasi qanday?',
              options: [
                'Nomsi ixtiyoriy',
                'use prefiksi bilan boshlanishi shart',
                'Class da bo\'lishi kerak',
                'Faqat async funksiyalar'
              ],
              correct: 1,
              explain: 'Custom Hook — use prefiksi bilan boshlanishi shart (useFetch, useCart...). Bu React eslint qoidasi va hooks qoidalari ishlashi uchun kerak.'
            },
            {
              q: 'useDebounce nima uchun kerak?',
              options: [
                'Animation uchun',
                'Qidiruv inputida har harf terilganda so\'rov ketishini oldini olish',
                'State ni tozalash',
                'Komponentni o\'chirish'
              ],
              correct: 1,
              explain: 'useDebounce — foydalanuvchi terishi to\'xtaganidan keyin (masalan 400ms) so\'rov yuboradi. Ortiqcha API chaqiriqlarini kamaytiradi.'
            }
          ]
        }
      }
    ]
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // MODULE 4: Routing va State Menejment
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 'm4',
    num: '04',
    title: 'Routing va State Menejment',
    duration: '3-4 hafta',
    project: { icon: '📝', name: 'Blog Platformasi', desc: 'React Router + React Query + Zustand. Auth, CRUD postlar, comment, pagination' },
    topics: [
      {
        id: 'm4t1',
        name: 'React Router v7',
        desc: 'nested routes, dynamic params, loader/action, protected routes',
        lesson: {
          title: 'React Router v7',
          subtitle: 'Routing — SPA navigatsiya, nested routes, protected routes',
          theory: `
<div class="theory-block">
  <h3>React Router v7 asoslari</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">import</span> { createBrowserRouter, RouterProvider, Outlet, Link, useParams, useNavigate } <span class="kw">from</span> <span class="str">'react-router-dom'</span>;

<span class="cmt">// Router konfiguratsiya</span>
<span class="kw">const</span> router = <span class="fn">createBrowserRouter</span>([
  {
    path: <span class="str">'/'</span>,
    element: &lt;<span class="fn">Layout</span> /&gt;,
    children: [
      { index: <span class="kw">true</span>, element: &lt;<span class="fn">Home</span> /&gt; },
      { path: <span class="str">'about'</span>, element: &lt;<span class="fn">About</span> /&gt; },
      {
        path: <span class="str">'blog'</span>,
        children: [
          { index: <span class="kw">true</span>, element: &lt;<span class="fn">BlogList</span> /&gt; },
          { path: <span class="str">':id'</span>, element: &lt;<span class="fn">BlogPost</span> /&gt; },
        ]
      },
    ]
  },
]);

<span class="cmt">// Layout — Outlet bilan</span>
<span class="kw">function</span> <span class="fn">Layout</span>() {
  <span class="kw">return</span> (
    &lt;&gt;
      &lt;<span class="fn">nav</span>&gt;
        &lt;<span class="fn">Link</span> to=<span class="str">"/"</span>&gt;Bosh sahifa&lt;/<span class="fn">Link</span>&gt;
        &lt;<span class="fn">Link</span> to=<span class="str">"/blog"</span>&gt;Blog&lt;/<span class="fn">Link</span>&gt;
      &lt;/<span class="fn">nav</span>&gt;
      &lt;<span class="fn">Outlet</span> /&gt;  <span class="cmt">{/* child route shu yerga render bo'ladi */}</span>
    &lt;/&gt;
  );
}

<span class="cmt">// Dynamic params</span>
<span class="kw">function</span> <span class="fn">BlogPost</span>() {
  <span class="kw">const</span> { id } = <span class="fn">useParams</span>(); <span class="cmt">// URL dan :id olish</span>
  <span class="kw">const</span> navigate = <span class="fn">useNavigate</span>();
  <span class="cmt">// navigate('/') — dasturiy yo'naltirish</span>
}</pre>
  </div>
</div>
<div class="theory-block">
  <h3>Protected Routes — Himoyalangan sahifalar</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">function</span> <span class="fn">ProtectedRoute</span>({ children }) {
  <span class="kw">const</span> { user } = <span class="fn">useAuth</span>();
  <span class="kw">if</span> (!user) <span class="kw">return</span> &lt;<span class="fn">Navigate</span> to=<span class="str">"/login"</span> replace /&gt;;
  <span class="kw">return</span> children;
}

<span class="cmt">// Router da:</span>
{ path: <span class="str">'dashboard'</span>, element: &lt;<span class="fn">ProtectedRoute</span>&gt;&lt;<span class="fn">Dashboard</span> /&gt;&lt;/<span class="fn">ProtectedRoute</span>&gt; }</pre>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m4t1_1',
              num: 'Mashq 1',
              title: 'Route strukturasini qurishib chiqing',
              desc: 'Blog ilovasi uchun router konfiguratsiyasini tuzing: /, /login, /blog, /blog/:id, /dashboard (protected).',
              starter: `// createBrowserRouter bilan router qurishib chiqing:
import { createBrowserRouter } from 'react-router-dom';

const router = createBrowserRouter([
  // Shu yerda 5 ta route qo'shing:
  // 1. / - Home
  // 2. /login - Login
  // 3. /blog - BlogList
  // 4. /blog/:id - BlogPost (dynamic)
  // 5. /dashboard - Dashboard (protected)
]);`,
              test: (code) => {
                const hasRoot = code.includes("path: '/'") || code.includes('path: "/"');
                const hasLogin = code.includes('/login');
                const hasBlog = code.includes('/blog');
                const hasDynamic = code.includes(':id');
                const hasDash = code.includes('dashboard');
                const count = [hasRoot, hasLogin, hasBlog, hasDynamic, hasDash].filter(Boolean).length;
                if (count >= 4) return { ok: true, msg: `✅ Ajoyib! ${count}/5 route to'g'ri.` };
                return { ok: false, msg: `❌ ${count}/5. Barcha 5 routeni qo'shing.` };
              },
              hint: "{ path: '/', element: <Layout /> }\n{ path: '/login', element: <Login /> }\n{ path: '/blog', element: <BlogList /> }\n{ path: '/blog/:id', element: <BlogPost /> }\n{ path: '/dashboard', element: <ProtectedRoute><Dashboard /></ProtectedRoute> }"
            }
          ],
          quiz: [
            {
              q: 'React Router da `<Link>` va `<a>` farqi?',
              options: [
                'Farqi yo\'q',
                'Link — sahifani reload qilmasdan navigatsiya, a — reload qiladi',
                'a — faqat tashqi linklar uchun',
                'Link — faqat styled-components bilan ishlaydi'
              ],
              correct: 1,
              explain: '<Link> — React Router navigatsiyasi, sahifa reload bo\'lmaydi, SPA saqlanadi. <a href> — sahifani to\'liq reload qiladi.'
            },
            {
              q: 'useParams() nima qaytaradi?',
              options: [
                'URL query parametrlar',
                'URL dynamic parametrlar (masalan :id)',
                'State parametrlar',
                'Headers'
              ],
              correct: 1,
              explain: 'useParams() — URL da `:id`, `:slug` kabi dynamic parametrlarni obyekt sifatida qaytaradi.'
            }
          ]
        }
      },
      {
        id: 'm4t2',
        name: 'Zustand',
        desc: 'global state, minimal API, devtools, persist middleware',
        lesson: {
          title: 'Zustand — Global State',
          subtitle: 'Minimal va kuchli state management',
          theory: `
<div class="theory-block">
  <h3>Zustand — Eng oddiy global state</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">import</span> { create } <span class="kw">from</span> <span class="str">'zustand'</span>;

<span class="cmt">// Store yaratish — juda oddiy!</span>
<span class="kw">const</span> useCartStore = <span class="fn">create</span>((set, get) => ({
  items: [],
  total: <span class="num">0</span>,

  <span class="fn">addItem</span>: (item) =>
    <span class="fn">set</span>(state => ({
      items: [...state.items, item],
      total: state.total + item.price,
    })),

  <span class="fn">removeItem</span>: (id) =>
    <span class="fn">set</span>(state => ({
      items: state.items.<span class="fn">filter</span>(i => i.id !== id),
    })),

  <span class="fn">clearCart</span>: () => <span class="fn">set</span>({ items: [], total: <span class="num">0</span> }),
}));

<span class="cmt">// Istalgan komponentda ishlatish — Provider yo'q!</span>
<span class="kw">function</span> <span class="fn">CartButton</span>() {
  <span class="kw">const</span> items = <span class="fn">useCartStore</span>(state => state.items);
  <span class="kw">const</span> addItem = <span class="fn">useCartStore</span>(state => state.addItem);

  <span class="kw">return</span> &lt;<span class="fn">button</span>&gt;Savat ({items.length})&lt;/<span class="fn">button</span>&gt;;
}

<span class="cmt">// Persist (localStorage ga saqlash)</span>
<span class="kw">import</span> { persist } <span class="kw">from</span> <span class="str">'zustand/middleware'</span>;
<span class="kw">const</span> useStore = <span class="fn">create</span>(<span class="fn">persist</span>(
  (set) => ({ count: <span class="num">0</span> }),
  { name: <span class="str">'cart-storage'</span> } <span class="cmt">// localStorage key</span>
));</pre>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m4t2_1',
              num: 'Mashq 1',
              title: 'Zustand store yarating',
              desc: 'Counter store yarating: count, increment, decrement, reset funksiyalari bilan.',
              starter: `import { create } from 'zustand';

// Counter store:
const useCounterStore = create((set) => ({
  // Shu yerda yozing:
  // count: 0
  // increment, decrement, reset funksiyalari
}));

// Ishlatish:
function Counter() {
  const { count, increment, decrement, reset } = useCounterStore();
  return (
    <div>
      <button onClick={decrement}>-</button>
      <span>{count}</span>
      <button onClick={increment}>+</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}`,
              test: (code) => {
                const hasCount = code.includes('count:');
                const hasInc = code.includes('increment');
                const hasDec = code.includes('decrement');
                const hasReset = code.includes('reset');
                const hasSet = code.includes('set(');
                const count = [hasCount, hasInc, hasDec, hasReset, hasSet].filter(Boolean).length;
                if (count >= 4) return { ok: true, msg: '✅ Zustand store to\'g\'ri yaratildi!' };
                return { ok: false, msg: `❌ ${count}/5. count, increment, decrement, reset, set() kerak.` };
              },
              hint: 'count: 0,\nincrement: () => set(s => ({ count: s.count + 1 })),\ndecrement: () => set(s => ({ count: s.count - 1 })),\nreset: () => set({ count: 0 })'
            }
          ],
          quiz: [
            {
              q: 'Zustand ning Context API dan ustunligi?',
              options: [
                'Zustand tezroq',
                'Provider kerak emas, minimal re-render, oddiy API',
                'Zustand TypeScript bilan ishlaydi',
                'Zustand server da ishlaydi'
              ],
              correct: 1,
              explain: 'Zustand — Provider kerak emas, selector bilan faqat kerakli state o\'zgarsa render bo\'ladi, API juda oddiy.'
            }
          ]
        }
      },
      {
        id: 'm4t3',
        name: 'React Query (TanStack)',
        desc: 'server state, caching, refetch, optimistic updates',
        lesson: {
          title: 'React Query (TanStack Query)',
          subtitle: 'Server state boshqaruvi — caching, loading, error',
          theory: `
<div class="theory-block">
  <h3>React Query — Server State uchun</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">import</span> { useQuery, useMutation, useQueryClient } <span class="kw">from</span> <span class="str">'@tanstack/react-query'</span>;

<span class="cmt">// GET — ma'lumot olish</span>
<span class="kw">function</span> <span class="fn">PostList</span>() {
  <span class="kw">const</span> { data, isLoading, error, refetch } = <span class="fn">useQuery</span>({
    queryKey: [<span class="str">'posts'</span>],
    queryFn: () => <span class="fn">fetch</span>(<span class="str">'/api/posts'</span>).<span class="fn">then</span>(r => r.<span class="fn">json</span>()),
    staleTime: <span class="num">5</span> * <span class="num">60</span> * <span class="num">1000</span>, <span class="cmt">// 5 daqiqa cache</span>
  });

  <span class="kw">if</span> (isLoading) <span class="kw">return</span> &lt;<span class="fn">Spinner</span> /&gt;;
  <span class="kw">if</span> (error) <span class="kw">return</span> &lt;<span class="fn">p</span>&gt;Xato: {error.message}&lt;/<span class="fn">p</span>&gt;;

  <span class="kw">return</span> data.map(post => &lt;<span class="fn">PostCard</span> key={post.id} {...post} /&gt;);
}

<span class="cmt">// POST — ma'lumot yuborish</span>
<span class="kw">function</span> <span class="fn">CreatePost</span>() {
  <span class="kw">const</span> queryClient = <span class="fn">useQueryClient</span>();

  <span class="kw">const</span> mutation = <span class="fn">useMutation</span>({
    mutationFn: (newPost) =>
      <span class="fn">fetch</span>(<span class="str">'/api/posts'</span>, {
        method: <span class="str">'POST'</span>,
        body: <span class="fn">JSON</span>.<span class="fn">stringify</span>(newPost),
      }).<span class="fn">then</span>(r => r.<span class="fn">json</span>()),
    onSuccess: () => {
      <span class="cmt">// Cache ni yangilash — ro'yxat qayta yuklanadi</span>
      queryClient.<span class="fn">invalidateQueries</span>({ queryKey: [<span class="str">'posts'</span>] });
    },
  });

  <span class="kw">return</span> (
    &lt;<span class="fn">button</span> onClick={() => mutation.<span class="fn">mutate</span>({ title: <span class="str">'Yangi'</span> })}&gt;
      {mutation.isPending ? <span class="str">'Yuklanmoqda...'</span> : <span class="str">'Qo\'shish'</span>}
    &lt;/<span class="fn">button</span>&gt;
  );
}</pre>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m4t3_1',
              num: 'Mashq 1',
              title: 'useQuery yozing',
              desc: 'JSONPlaceholder API dan foydalanuvchilar ro\'yxatini oluvchi useQuery yozing.',
              starter: `import { useQuery } from '@tanstack/react-query';

function UserList() {
  // useQuery bilan users ni oling:
  // URL: 'https://jsonplaceholder.typicode.com/users'
  const { data, isLoading, error } = useQuery({
    // queryKey va queryFn qo'shing:
  });

  if (isLoading) return <p>Yuklanmoqda...</p>;
  if (error) return <p>Xato!</p>;

  return <ul>{data?.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}`,
              test: (code) => {
                const hasQueryKey = code.includes('queryKey');
                const hasQueryFn = code.includes('queryFn');
                const hasUrl = code.includes('jsonplaceholder') || code.includes('users');
                if (hasQueryKey && hasQueryFn) {
                  return { ok: true, msg: '✅ useQuery to\'g\'ri yaratildi!' };
                }
                return { ok: false, msg: '❌ queryKey va queryFn kerak.' };
              },
              hint: "queryKey: ['users'],\nqueryFn: () => fetch('https://jsonplaceholder.typicode.com/users').then(r => r.json())"
            }
          ],
          quiz: [
            {
              q: 'React Query ning useState + useEffect dan ustunligi?',
              options: [
                'Ustunligi yo\'q',
                'Avtomatik caching, loading/error state, background refetch, deduplication',
                'Faqat TypeScript bilan ishlaydi',
                'Faqat REST API bilan'
              ],
              correct: 1,
              explain: 'React Query: avtomatik cache, loading/error boshqaruvi, oyna fokusda refetch, bir xil so\'rovni bir marta yuborish (deduplication).'
            },
            {
              q: 'queryKey nima uchun kerak?',
              options: [
                'Faqat identifikator',
                'Cache kaliti — bir xil key = bir xil cache, dependency kabi ishlaydi',
                'URL yaratish uchun',
                'Auth uchun'
              ],
              correct: 1,
              explain: 'queryKey — cache kaliti. Bir xil key bo\'lsa, har ikkala komponent bir cache dan foydalanadi. Key o\'zgarsa — yangi so\'rov ketadi.'
            }
          ]
        }
      }
    ]
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // MODULE 5: Performance va Testing
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 'm5',
    num: '05',
    title: 'Performance va Testing',
    duration: '3-4 hafta',
    project: { icon: '📊', name: 'Katta Jadval Ilovasi', desc: '10 000+ qator, virtuallist, sort/filter, export CSV, to\'liq test coverage' },
    topics: [
      {
        id: 'm5t1',
        name: 'React Profiler',
        desc: 'render sabablari, flamegraph o\'qish, bottleneck topish',
        lesson: {
          title: 'React Profiler',
          subtitle: 'Performance muammolarini topish va hal qilish',
          theory: `
<div class="theory-block">
  <h3>React DevTools Profiler</h3>
  <p>Chrome/Firefox da React DevTools o'rnatib, Profiler tabiga o'ting. Record bosib ilovada amallar bajaring.</p>
  <ul>
    <li><strong>Flamegraph</strong> — qaysi komponent qancha vaqt oldi</li>
    <li><strong>Ranked chart</strong> — sekin komponentlar reytingi</li>
    <li><strong>Why did render?</strong> — render sababi</li>
  </ul>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">import</span> { Profiler } <span class="kw">from</span> <span class="str">'react'</span>;

<span class="cmt">// Kod ichida profiler</span>
<span class="kw">function</span> <span class="fn">onRender</span>(id, phase, actualDuration) {
  <span class="fn">console</span>.log(<span class="str">\`\${id} — \${phase}: \${actualDuration.toFixed(2)}ms\`</span>);
}

<span class="kw">function</span> <span class="fn">App</span>() {
  <span class="kw">return</span> (
    &lt;<span class="fn">Profiler</span> id=<span class="str">"ProductList"</span> onRender={onRender}&gt;
      &lt;<span class="fn">ProductList</span> /&gt;
    &lt;/<span class="fn">Profiler</span>&gt;
  );
}

<span class="cmt">// Umumiy optimallash qoidalari:</span>
<span class="cmt">// 1. React.memo — props o'zgarmasa render qilma</span>
<span class="cmt">// 2. useMemo — og'ir hisoblash</span>
<span class="cmt">// 3. useCallback — funksiya prop</span>
<span class="cmt">// 4. Code splitting — lazy loading</span>
<span class="cmt">// 5. Virtualization — katta ro'yxatlar</span></pre>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m5t1_1',
              num: 'Mashq 1',
              title: 'Performance muammoni aniqlang',
              desc: 'Quyidagi kodda nima sabab ortiqcha render bo\'lmoqda va qanday tuzatiladi?',
              starter: `function ParentComponent() {
  const [count, setCount] = useState(0);
  
  // Muammo shu yerda:
  const handleClick = () => {
    console.log('clicked');
  };

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>
      {/* Bu komponent har render da qayta render bo'ladi */}
      <HeavyChild onClick={handleClick} />
    </div>
  );
}

// To'g'rilang — HeavyChild keraksiz render bo'lmasin:`,
              test: (code) => {
                const hasMemo = code.includes('React.memo') || code.includes('memo(HeavyChild)') || code.includes('memo(');
                const hasCallback = code.includes('useCallback');
                if (hasMemo && hasCallback) {
                  return { ok: true, msg: '✅ React.memo + useCallback — to\'liq optimallash!' };
                }
                if (hasMemo || hasCallback) {
                  return { ok: false, msg: '⚠️ Yaxshi boshladingiz! Ikkisi ham kerak: React.memo + useCallback.' };
                }
                return { ok: false, msg: '❌ HeavyChild ni React.memo bilan o\'rang va handleClick ni useCallback bilan.' };
              },
              hint: '// 1: HeavyChild ni memo bilan o\'rang\nconst HeavyChild = memo(({ onClick }) => { ... });\n// 2: handleClick ni useCallback bilan\nconst handleClick = useCallback(() => { console.log(\'clicked\'); }, []);'
            }
          ],
          quiz: [
            {
              q: 'React.memo nima qiladi?',
              options: [
                'Komponentni cache qiladi',
                'Props o\'zgarmasa komponentni qayta render qilmaydi',
                'State ni memoize qiladi',
                'useEffect ni optimallaydi'
              ],
              correct: 1,
              explain: 'React.memo — Higher Order Component. Props o\'zgarmasa, komponent qayta render bo\'lmaydi (shallow comparison).'
            }
          ]
        }
      },
      {
        id: 'm5t2',
        name: 'Code Splitting',
        desc: 'React.lazy + Suspense, route-based splitting, bundle tahlil',
        lesson: {
          title: 'Code Splitting',
          subtitle: 'React.lazy + Suspense — bundle hajmini kamaytirish',
          theory: `
<div class="theory-block">
  <h3>React.lazy va Suspense</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">import</span> { lazy, Suspense } <span class="kw">from</span> <span class="str">'react'</span>;

<span class="cmt">// Lazy import — kerak bo'lganda yuklanadi</span>
<span class="kw">const</span> Dashboard = <span class="fn">lazy</span>(() => <span class="kw">import</span>(<span class="str">'./pages/Dashboard'</span>));
<span class="kw">const</span> Analytics = <span class="fn">lazy</span>(() => <span class="kw">import</span>(<span class="str">'./pages/Analytics'</span>));
<span class="kw">const</span> Settings  = <span class="fn">lazy</span>(() => <span class="kw">import</span>(<span class="str">'./pages/Settings'</span>));

<span class="kw">function</span> <span class="fn">App</span>() {
  <span class="kw">return</span> (
    <span class="cmt">// Suspense — yuklanish vaqtida fallback ko'rsatadi</span>
    &lt;<span class="fn">Suspense</span> fallback={&lt;<span class="fn">PageSpinner</span> /&gt;}&gt;
      &lt;<span class="fn">Routes</span>&gt;
        &lt;<span class="fn">Route</span> path=<span class="str">"/dashboard"</span> element={&lt;<span class="fn">Dashboard</span> /&gt;} /&gt;
        &lt;<span class="fn">Route</span> path=<span class="str">"/analytics"</span> element={&lt;<span class="fn">Analytics</span> /&gt;} /&gt;
        &lt;<span class="fn">Route</span> path=<span class="str">"/settings"</span>  element={&lt;<span class="fn">Settings</span> /&gt;} /&gt;
      &lt;/<span class="fn">Routes</span>&gt;
    &lt;/<span class="fn">Suspense</span>&gt;
  );
}
<span class="cmt">// ✅ Boshlang'ich bundle 3x kichikroq!</span>
<span class="cmt">// Foydalanuvchi Dashboard ga kirsa, uning kodi yuklanadi</span></pre>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m5t2_1',
              num: 'Mashq 1',
              title: 'lazy import qo\'shing',
              desc: 'AdminPanel komponentini lazy loading bilan import qiling va Suspense bilan o\'rang.',
              starter: `import React from 'react';
// AdminPanel ni lazy import qiling:
// import AdminPanel from './AdminPanel';  <- Buni o'zgartiring

function App() {
  return (
    // Suspense bilan o'rang, fallback='Yuklanmoqda...'
    <AdminPanel />
  );
}`,
              test: (code) => {
                const hasLazy = code.includes('lazy(');
                const hasSuspense = code.includes('Suspense');
                const hasFallback = code.includes('fallback');
                if (hasLazy && hasSuspense && hasFallback) {
                  return { ok: true, msg: '✅ lazy + Suspense to\'g\'ri ishlatildi!' };
                }
                return { ok: false, msg: `❌ lazy(${hasLazy ? '✅' : '❌'}) Suspense(${hasSuspense ? '✅' : '❌'}) fallback(${hasFallback ? '✅' : '❌'})` };
              },
              hint: "const AdminPanel = lazy(() => import('./AdminPanel'));\n<Suspense fallback={<p>Yuklanmoqda...</p>}>\n  <AdminPanel />\n</Suspense>"
            }
          ],
          quiz: [
            {
              q: 'Code splitting nima uchun kerak?',
              options: [
                'Kodni ko\'paytirish uchun',
                'Boshlang\'ich bundle hajmini kamaytirish, tezroq yuklash',
                'Testing uchun',
                'TypeScript uchun'
              ],
              correct: 1,
              explain: 'Code splitting — ilovani kichik chunks ga bo\'ladi. Faqat kerakli kodlar yuklanadi. FCP (First Contentful Paint) tezlashadi.'
            }
          ]
        }
      },
      {
        id: 'm5t3',
        name: 'Testing — Vitest + RTL',
        desc: 'unit test, integration test, user-centric test yozish',
        lesson: {
          title: 'Testing — Vitest + React Testing Library',
          subtitle: 'User-centric testlar yozish',
          theory: `
<div class="theory-block">
  <h3>React Testing Library falsafasi</h3>
  <p>"Test your components the way users use them" — UI ni emas, xulq-atvorni test qiling.</p>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="kw">import</span> { render, screen, fireEvent, waitFor } <span class="kw">from</span> <span class="str">'@testing-library/react'</span>;
<span class="kw">import</span> { describe, it, expect, vi } <span class="kw">from</span> <span class="str">'vitest'</span>;
<span class="kw">import</span> Counter <span class="kw">from</span> <span class="str">'./Counter'</span>;

<span class="fn">describe</span>(<span class="str">'Counter komponenti'</span>, () => {
  <span class="fn">it</span>(<span class="str">'boshlang\'ich qiymat 0 bo\'lishi kerak'</span>, () => {
    <span class="fn">render</span>(&lt;<span class="fn">Counter</span> /&gt;);
    <span class="fn">expect</span>(screen.<span class="fn">getByText</span>(<span class="str">'0'</span>)).<span class="fn">toBeInTheDocument</span>();
  });

  <span class="fn">it</span>(<span class="str">'+ tugma bosilganda oshishi kerak'</span>, () => {
    <span class="fn">render</span>(&lt;<span class="fn">Counter</span> /&gt;);
    fireEvent.<span class="fn">click</span>(screen.<span class="fn">getByRole</span>(<span class="str">'button'</span>, { name: <span class="str">'+'</span> }));
    <span class="fn">expect</span>(screen.<span class="fn">getByText</span>(<span class="str">'1'</span>)).<span class="fn">toBeInTheDocument</span>();
  });

  <span class="fn">it</span>(<span class="str">'API dan ma\'lumot yuklanishi'</span>, <span class="kw">async</span> () => {
    <span class="fn">render</span>(&lt;<span class="fn">UserList</span> /&gt;);
    <span class="fn">expect</span>(screen.<span class="fn">getByText</span>(<span class="str">'Yuklanmoqda...'</span>)).<span class="fn">toBeInTheDocument</span>();
    <span class="kw">await</span> waitFor(() => {
      <span class="fn">expect</span>(screen.<span class="fn">getByText</span>(<span class="str">'Ali Valiyev'</span>)).<span class="fn">toBeInTheDocument</span>();
    });
  });
});</pre>
  </div>
  <div class="info-box tip">
    <span class="info-icon">🧪</span>
    <span class="info-text"><strong>Qoida:</strong> <code>getByRole</code>, <code>getByLabelText</code>, <code>getByPlaceholderText</code> — accessibility friendly query lar. <code>getByTestId</code> ni oxirgi chora sifatida ishlating.</span>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m5t3_1',
              num: 'Mashq 1',
              title: 'Test yozing',
              desc: 'Login forma uchun test yozing: email va parol kiritib submit bosilganda callback chaqirilishi.',
              starter: `// Login forma testi:
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';

describe('LoginForm', () => {
  it('submit bosilganda onLogin chaqirilishi kerak', () => {
    const onLogin = vi.fn(); // mock funksiya
    render(<LoginForm onLogin={onLogin} />);
    
    // Shu yerda:
    // 1. Email inputni toping va qiymat kiriting
    // 2. Parol inputni toping va qiymat kiriting
    // 3. Submit tugmasini bosing
    // 4. onLogin chaqirilganini tekshiring
  });
});`,
              test: (code) => {
                const hasGetBy = code.includes('getBy') || code.includes('queryBy') || code.includes('findBy');
                const hasFireEvent = code.includes('fireEvent') || code.includes('userEvent');
                const hasExpect = code.includes('expect') && code.includes('toHaveBeenCalled');
                if (hasGetBy && hasFireEvent && hasExpect) {
                  return { ok: true, msg: '✅ Test to\'g\'ri yozildi!' };
                }
                return { ok: false, msg: `❌ getBy(${hasGetBy ? '✅' : '❌'}) fireEvent(${hasFireEvent ? '✅' : '❌'}) expect.toHaveBeenCalled(${hasExpect ? '✅' : '❌'})` };
              },
              hint: "fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@test.com' } });\nfireEvent.change(screen.getByLabelText('Parol'), { target: { value: '12345' } });\nfireEvent.click(screen.getByRole('button', { name: 'Kirish' }));\nexpect(onLogin).toHaveBeenCalled();"
            }
          ],
          quiz: [
            {
              q: 'RTL da foydalanuvchi ismini qidirish uchun eng yaxshi metod?',
              options: ['getByTestId', 'getByClassName', 'getByRole yoki getByLabelText', 'getByIndex'],
              correct: 2,
              explain: 'getByRole va getByLabelText — accessibility ga mos, foydalanuvchi kabi test qiladi. getByTestId — oxirgi chora.'
            },
            {
              q: 'vi.fn() nima?',
              options: ['Vitest funksiyasi', 'Mock/spy funksiya yaratadi', 'Async funksiya', 'Timer funksiyasi'],
              correct: 1,
              explain: 'vi.fn() — Vitest mock funksiyasi. Chaqirilganini, argumentlarini tekshirish mumkin.'
            }
          ]
        }
      }
    ]
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // MODULE 6: Production
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 'm6',
    num: '06',
    title: 'Production — Real Loyiha',
    duration: '5-6 hafta',
    project: { icon: '🚀', name: 'To\'liq SaaS Ilovasi', desc: 'Next.js + TypeScript + Prisma + PostgreSQL + Auth + Stripe to\'lov' },
    topics: [
      {
        id: 'm6t1',
        name: 'Next.js App Router',
        desc: 'SSR, SSG, ISR, Server Components, streaming',
        lesson: {
          title: 'Next.js App Router',
          subtitle: 'Server Side Rendering, Static Generation, Server Components',
          theory: `
<div class="theory-block">
  <h3>Next.js rendering strategiyalari</h3>
  <ul>
    <li><strong>SSR</strong> — Server Side Rendering: har so'rovda server render qiladi</li>
    <li><strong>SSG</strong> — Static Site Generation: build vaqtida render</li>
    <li><strong>ISR</strong> — Incremental Static Regeneration: vaqtida qayta render</li>
    <li><strong>RSC</strong> — React Server Components: server da ishlaydi</li>
  </ul>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">JSX</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="cmt">// app/blog/[id]/page.tsx — Server Component (default)</span>
<span class="kw">async function</span> <span class="fn">BlogPost</span>({ params }: { params: { id: string } }) {
  <span class="cmt">// Server da to'g'ridan fetch — no useEffect, no useState!</span>
  <span class="kw">const</span> post = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">\`/api/posts/\${params.id}\`</span>, {
    next: { revalidate: <span class="num">3600</span> } <span class="cmt">// ISR: 1 soatda qayta render</span>
  }).<span class="fn">then</span>(r => r.<span class="fn">json</span>());

  <span class="kw">return</span> (
    &lt;<span class="fn">article</span>&gt;
      &lt;<span class="fn">h1</span>&gt;{post.title}&lt;/<span class="fn">h1</span>&gt;
      &lt;<span class="fn">p</span>&gt;{post.content}&lt;/<span class="fn">p</span>&gt;
    &lt;/<span class="fn">article</span>&gt;
  );
}

<span class="cmt">// Client Component — interaktiv qismlar</span>
<span class="str">'use client'</span>
<span class="kw">function</span> <span class="fn">LikeButton</span>({ postId }: { postId: number }) {
  <span class="kw">const</span> [liked, setLiked] = <span class="fn">useState</span>(<span class="kw">false</span>);
  <span class="kw">return</span> &lt;<span class="fn">button</span> onClick={() => <span class="fn">setLiked</span>(l => !l)}&gt;
    {liked ? <span class="str">'❤️'</span> : <span class="str">'🤍'</span>}
  &lt;/<span class="fn">button</span>&gt;;
}</pre>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m6t1_1',
              num: 'Mashq 1',
              title: 'Server vs Client Component',
              desc: 'Quyidagi komponentlar Server yoki Client bo\'lishi kerak? Sababini yozing.',
              starter: `// Qaysi komponent Server (SC) va qaysi Client (CC)?
// Sababini tushuntiring:

// 1. Ma'lumotlar bazasidan userlar oluvchi komponent
// SC yoki CC? ___

// 2. onClick bilan interaktiv tugma
// SC yoki CC? ___

// 3. SEO uchun blog post mazmuni
// SC yoki CC? ___

// 4. useState ishlatuvchi forma
// SC yoki CC? ___`,
              test: (code) => {
                const c1 = code.match(/1[\s\S]*?SC/i);
                const c2 = code.match(/2[\s\S]*?CC/i);
                const c3 = code.match(/3[\s\S]*?SC/i);
                const c4 = code.match(/4[\s\S]*?CC/i);
                const score = [c1, c2, c3, c4].filter(Boolean).length;
                if (score >= 3) return { ok: true, msg: `✅ ${score}/4 to'g'ri!` };
                return { ok: false, msg: '❌ 1→SC (DB fetch), 2→CC (onClick), 3→SC (SEO), 4→CC (useState).' };
              },
              hint: '1. SC — server da DB so\'rov qiladi\n2. CC — interaktivlik kerak\n3. SC — SEO uchun server render\n4. CC — useState faqat client da'
            }
          ],
          quiz: [
            {
              q: 'Next.js da \'use client\' qachon yoziladi?',
              options: [
                'Har doim',
                'Hech qachon',
                'useState, useEffect, event handler ishlatilganda',
                'Faqat API route larda'
              ],
              correct: 2,
              explain: '\'use client\' — interaktivlik (useState, useEffect, onClick) kerak bo\'lganda. Aks holda Server Component bo\'lgan yaxshiroq.'
            },
            {
              q: 'ISR (Incremental Static Regeneration) nima?',
              options: [
                'Har so\'rovda render',
                'Build da render, so\'ng belgilangan vaqtda qayta render',
                'Faqat client da render',
                'Hech qachon render qilmaydi'
              ],
              correct: 1,
              explain: 'ISR — statik sahifa, lekin `revalidate` vaqti o\'tgach so\'rov kelsa qayta render bo\'ladi. SSR tezligi + SSG yangiligi.'
            }
          ]
        }
      },
      {
        id: 'm6t2',
        name: 'TypeScript + React',
        desc: 'generic types, custom hooks tiplashtirish, strict mode',
        lesson: {
          title: 'TypeScript + React',
          subtitle: 'Xavfsiz kod — generic types, hooks tiplashtirish',
          theory: `
<div class="theory-block">
  <h3>React da TypeScript asoslari</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">TypeScript</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="cmt">// Props tiplashtirish</span>
<span class="kw">interface</span> UserCardProps {
  name: <span class="kw">string</span>;
  age: <span class="kw">number</span>;
  avatar?: <span class="kw">string</span>;          <span class="cmt">// optional</span>
  onFollow: (id: <span class="kw">number</span>) => <span class="kw">void</span>;
}

<span class="kw">function</span> <span class="fn">UserCard</span>({ name, age, avatar, onFollow }: UserCardProps) {
  <span class="kw">return</span> &lt;<span class="fn">div</span>&gt;{name} — {age}&lt;/<span class="fn">div</span>&gt;;
}

<span class="cmt">// useState tiplashtirish</span>
<span class="kw">const</span> [user, setUser] = useState&lt;User | <span class="kw">null</span>&gt;(<span class="kw">null</span>);
<span class="kw">const</span> [items, setItems] = useState&lt;Product[]&gt;([]);

<span class="cmt">// Generic Custom Hook</span>
<span class="kw">function</span> useFetch&lt;T&gt;(url: <span class="kw">string</span>) {
  <span class="kw">const</span> [data, setData] = useState&lt;T | <span class="kw">null</span>&gt;(<span class="kw">null</span>);
  <span class="kw">const</span> [loading, setLoading] = useState(<span class="kw">true</span>);
  <span class="cmt">// ...</span>
  <span class="kw">return</span> { data, loading };
}

<span class="cmt">// Ishlatish — T = User[] bo'ladi</span>
<span class="kw">const</span> { data } = useFetch&lt;User[]&gt;(<span class="str">'/api/users'</span>);
<span class="cmt">// data: User[] | null — type xavfsiz!</span></pre>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m6t2_1',
              num: 'Mashq 1',
              title: 'Interface yozing',
              desc: 'Blog post uchun TypeScript interface yozing: id, title, content, author (name, email), publishedAt, tags.',
              starter: `// BlogPost interface yozing:
interface Author {
  // author ma'lumotlari
}

interface BlogPost {
  // blog post ma'lumotlari
}

// Test:
const post: BlogPost = {
  id: 1,
  title: "TypeScript qo'llanma",
  content: "...",
  author: { name: "Ali", email: "ali@test.com" },
  publishedAt: new Date(),
  tags: ["react", "typescript"]
};`,
              test: (code) => {
                const hasInterface = code.includes('interface BlogPost');
                const hasId = code.includes('id:');
                const hasTitle = code.includes('title:');
                const hasAuthor = code.includes('author:') || code.includes('interface Author');
                const hasTags = code.includes('tags:');
                const count = [hasInterface, hasId, hasTitle, hasAuthor, hasTags].filter(Boolean).length;
                if (count >= 4) return { ok: true, msg: `✅ ${count}/5 field to'g'ri tiplab olindi!` };
                return { ok: false, msg: `❌ ${count}/5. id, title, content, author, publishedAt, tags kerak.` };
              },
              hint: 'interface BlogPost {\n  id: number;\n  title: string;\n  content: string;\n  author: Author;\n  publishedAt: Date;\n  tags: string[];\n}'
            }
          ],
          quiz: [
            {
              q: 'TypeScript ning JavaScript dan ustunligi?',
              options: [
                'Tezroq ishlaydi',
                'Kompilyatsiya xatolarini oldindan ushlab, IDE yordamini yaxshilaydi',
                'Kichikroq bundle',
                'Server da ishlaydi'
              ],
              correct: 1,
              explain: 'TypeScript — static type checking, IDEda autocompletion, refactoring xavfsizligi, xatolarni kompilyatsiyada topish.'
            }
          ]
        }
      },
      {
        id: 'm6t3',
        name: 'CI/CD va Deploy',
        desc: 'GitHub Actions, Vercel/Railway, environment variables, monitoring',
        lesson: {
          title: 'CI/CD va Deploy',
          subtitle: 'GitHub Actions, Vercel deploy, environment variables',
          theory: `
<div class="theory-block">
  <h3>GitHub Actions — CI/CD Pipeline</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">YAML</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="cmt"># .github/workflows/ci.yml</span>
name: CI/CD Pipeline

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run lint
      - run: npm run test
      - run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v4
      <span class="cmt"># Vercel avtomatik deploy qiladi main ga push bo'lganda</span></pre>
  </div>
</div>
<div class="theory-block">
  <h3>Environment Variables</h3>
  <div class="code-block">
    <div class="code-header"><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
    <pre><span class="cmt"># .env.local (gitga KIRMAYDI!)</span>
DATABASE_URL=postgresql://user:pass@localhost/mydb
NEXTAUTH_SECRET=supersecret
STRIPE_SECRET_KEY=sk_live_...

<span class="cmt"># .env.example (gitga kiradi — shablon)</span>
DATABASE_URL=
NEXTAUTH_SECRET=
STRIPE_SECRET_KEY=

<span class="cmt"># Next.js da client da ishlash uchun:</span>
NEXT_PUBLIC_API_URL=https://api.myapp.com  <span class="cmt"># prefix NEXT_PUBLIC_</span></pre>
  </div>
  <div class="info-box warning">
    <span class="info-icon">🔐</span>
    <span class="info-text"><strong>Xavfsizlik:</strong> <code>.env.local</code> ni hech qachon git ga commitmang! <code>.gitignore</code> ga qo'shing. API kalitlar, parollar hech qachon kod ichida bo'lmasligi kerak.</span>
  </div>
</div>`,
          exercises: [
            {
              id: 'ex_m6t3_1',
              num: 'Mashq 1',
              title: 'Deploy tekshiruvi',
              desc: 'Vercel ga deploy qilishdan oldin qanday tekshiruvlar o\'tkazish kerak? 5 ta muhim qadamni yozing.',
              starter: `// Deploy qilishdan oldin checklist:
// 1. ...
// 2. ...
// 3. ...
// 4. ...
// 5. ...

// Masalan: npm run build muvaffaqiyatli bo'lishi`,
              test: (code) => {
                const keywords = ['build', 'env', 'test', 'lint', 'git', '.env', 'secret', 'check', 'variable'];
                const found = keywords.filter(k => code.toLowerCase().includes(k)).length;
                if (found >= 3 && code.includes('//')) {
                  return { ok: true, msg: '✅ Yaxshi checklist! Deploy xavfsiz bo\'ladi.' };
                }
                return { ok: false, msg: '❌ Kamida 5 ta qadam yozing: build, env vars, test, lint, git clean...' };
              },
              hint: '1. npm run build — build muvaffaqiyatli\n2. npm run test — barcha testlar o\'tdi\n3. .env vars Vercel da sozlandi\n4. .env.local git ga kirmaganini tekshirish\n5. npm run lint — xatolar yo\'q'
            }
          ],
          quiz: [
            {
              q: 'NEXT_PUBLIC_ prefiksi nima uchun kerak?',
              options: [
                'Barcha env vars uchun kerak',
                'Faqat server da ishlaydigan vars uchun',
                'Client (browser) da ko\'rinadigan env vars uchun',
                'Database uchun'
              ],
              correct: 2,
              explain: 'NEXT_PUBLIC_ — bu prefix bilan boshlanadigan env vars client (browser) da ham ko\'rinadi. Boshqalar faqat server da.'
            }
          ]
        }
      }
    ]
  }
];

// ═══════════════════════════════════════════════
//   UTILITY FUNCTIONS
// ═══════════════════════════════════════════════
function getTotalTopics() {
  return ROADMAP.reduce((sum, m) => sum + m.topics.length, 0);
}

function getDoneCount() {
  return Object.values(STATE.done).filter(Boolean).length;
}

function isTopicDone(topicId) {
  return !!STATE.done[topicId];
}

function getModuleProgress(moduleId) {
  const mod = ROADMAP.find(m => m.id === moduleId);
  if (!mod) return 0;
  const done = mod.topics.filter(t => isTopicDone(t.id)).length;
  return mod.topics.length ? Math.round((done / mod.topics.length) * 100) : 0;
}

function updateOverallProgress() {
  const total = getTotalTopics();
  const done = getDoneCount();
  const pct = total ? Math.round((done / total) * 100) : 0;
  const fill = document.getElementById('overall-fill');
  const label = document.getElementById('progress-label');
  const topBar = document.getElementById('progress-bar-top');
  if (fill) fill.style.width = pct + '%';
  if (label) label.textContent = `${done} / ${total} mavzu bajarildi (${pct}%)`;
  if (topBar) topBar.style.width = pct + '%';
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function copyCode(btn) {
  const pre = btn.closest('.code-block').querySelector('pre');
  const text = pre.innerText || pre.textContent;
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = '✅ Nusxalandi!';
    setTimeout(() => btn.textContent = '📋 Nusxa', 1500);
  });
}

// ═══════════════════════════════════════════════
//   RENDER MODULES
// ═══════════════════════════════════════════════
function renderModules() {
  const grid = document.getElementById('modules-grid');
  if (!grid) return;
  grid.innerHTML = ROADMAP.map((mod, i) => {
    const c = MODULE_COLORS[i] || MODULE_COLORS[0];
    const pct = getModuleProgress(mod.id);
    const topicsHtml = mod.topics.map(topic => {
      const done = isTopicDone(topic.id);
      return `
        <li class="topic-item ${done ? 'done' : ''}" onclick="openLesson('${mod.id}','${topic.id}')">
          <div class="topic-check">${done ? '✓' : ''}</div>
          <span class="topic-name">${topic.name}</span>
          <span class="topic-btn-learn">O'qish →</span>
        </li>`;
    }).join('');

    return `
      <div class="module-card" style="--module-color:${c.color};--module-light-color:${c.light}">
        <div class="module-header">
          <div class="module-num" style="color:${c.light}">${mod.num}</div>
          <div class="module-meta">
            <div class="module-title">${mod.title}</div>
            <div class="module-duration">${mod.duration}</div>
          </div>
        </div>
        <div class="module-topics">
          <ul class="topic-list">${topicsHtml}</ul>
        </div>
        <div class="module-footer">
          <div class="module-progress-mini">
            <div class="module-progress-fill" style="width:${pct}%;background:${c.light}"></div>
          </div>
          <span class="module-progress-pct">${pct}%</span>
        </div>
        <div class="module-project">
          <div class="project-card">
            <span class="project-icon">${mod.project.icon}</span>
            <div class="project-info">
              <div class="project-label">Amaliy Loyiha</div>
              <div class="project-name">${mod.project.name}</div>
              <div class="project-desc">${mod.project.desc}</div>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
}

// ═══════════════════════════════════════════════
//   LESSON MODAL
// ═══════════════════════════════════════════════
let currentTopicId = null;

function openLesson(moduleId, topicId) {
  const mod = ROADMAP.find(m => m.id === moduleId);
  if (!mod) return;
  const topic = mod.topics.find(t => t.id === topicId);
  if (!topic || !topic.lesson) return;

  currentTopicId = topicId;
  const lesson = topic.lesson;
  const mIdx = ROADMAP.indexOf(mod);
  const c = MODULE_COLORS[mIdx] || MODULE_COLORS[0];
  const done = isTopicDone(topicId);

  const inner = document.getElementById('modal-inner');
  inner.innerHTML = `
    <div class="modal-tabs">
      <button class="modal-tab active" id="tab-theory" onclick="switchTab('theory')">📖 Nazariya</button>
      <button class="modal-tab" id="tab-exercise" onclick="switchTab('exercise')">💻 Mashqlar</button>
      <button class="modal-tab" id="tab-quiz" onclick="switchTab('quiz')">🧪 Test</button>
    </div>

    <!-- THEORY -->
    <div class="modal-panel active" id="panel-theory">
      <div class="modal-lesson-header">
        <div class="modal-lesson-num" style="color:${c.light}">Modul ${mod.num} — ${mod.title}</div>
        <div class="modal-lesson-title">${lesson.title}</div>
        <div class="modal-lesson-desc">${lesson.subtitle}</div>
      </div>
      ${lesson.theory}
      <button class="btn-mark-done ${done ? 'done' : ''}"
        id="mark-done-btn"
        onclick="markDone('${topicId}')"
        ${done ? 'disabled' : ''}
        style="background:${done ? '' : `linear-gradient(135deg,${c.color},${c.light})`}">
        ${done ? '✅ Bajarildi!' : '✅ Bajarildi deb belgilash'}
      </button>
    </div>

    <!-- EXERCISES -->
    <div class="modal-panel" id="panel-exercise">
      <div class="modal-lesson-header">
        <div class="modal-lesson-num" style="color:${c.light}">💻 Amaliy Mashqlar</div>
        <div class="modal-lesson-title">${lesson.title}</div>
      </div>
      ${renderExercises(lesson.exercises, c)}
    </div>

    <!-- QUIZ -->
    <div class="modal-panel" id="panel-quiz">
      <div class="modal-lesson-header">
        <div class="modal-lesson-num" style="color:${c.light}">🧪 Bilim Testi</div>
        <div class="modal-lesson-title">${lesson.title}</div>
      </div>
      ${renderQuiz(lesson.quiz, c)}
    </div>
  `;

  document.getElementById('modal-overlay').classList.add('active');
  document.getElementById('lesson-modal').classList.add('active');
  document.body.style.overflow = 'hidden';

  // Set CSS accent colors
  document.getElementById('lesson-modal').style.setProperty('--accent-color', c.color);
  document.getElementById('lesson-modal').style.setProperty('--accent-light-color', c.light);
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('active');
  document.getElementById('lesson-modal').classList.remove('active');
  document.body.style.overflow = '';
}

function switchTab(tab) {
  document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.modal-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  document.getElementById('panel-' + tab).classList.add('active');
}

// ═══════════════════════════════════════════════
//   EXERCISES RENDERER
// ═══════════════════════════════════════════════
function renderExercises(exercises, c) {
  if (!exercises || !exercises.length) {
    return '<p style="color:var(--text2);text-align:center;padding:40px 0">Bu mavzu uchun mashqlar tez orada qo\'shiladi...</p>';
  }
  return exercises.map((ex, i) => `
    <div class="exercise-block">
      <div class="exercise-num">${ex.num}</div>
      <div class="exercise-question">${ex.title}</div>
      <div class="exercise-desc">${ex.desc}</div>
      <textarea class="code-editor" id="editor-${ex.id}">${ex.starter}</textarea>
      <div class="exercise-actions">
        <button class="btn-run" style="background:linear-gradient(135deg,${c.color},${c.light})"
          onclick="runExercise('${ex.id}')">▶ Tekshirish</button>
        <button class="btn-hint" onclick="showHint('${ex.id}')">💡 Ko'rsatma</button>
      </div>
      <div class="exercise-output" id="output-${ex.id}"></div>
    </div>
  `).join('');
}

const EXERCISE_MAP = {};
ROADMAP.forEach(mod => {
  mod.topics.forEach(topic => {
    if (topic.lesson && topic.lesson.exercises) {
      topic.lesson.exercises.forEach(ex => {
        EXERCISE_MAP[ex.id] = ex;
      });
    }
  });
});

function runExercise(exId) {
  const ex = EXERCISE_MAP[exId];
  if (!ex) return;
  const code = document.getElementById('editor-' + exId).value;
  const output = document.getElementById('output-' + exId);
  output.classList.add('show');
  try {
    const result = ex.test(code);
    output.textContent = result.msg;
    output.className = 'exercise-output show ' + (result.ok ? 'success' : 'error');
    if (result.ok) showToast('🎉 Barakalla! Mashq bajarildi!');
  } catch (e) {
    output.textContent = '❌ Xato: ' + e.message;
    output.className = 'exercise-output show error';
  }
}

function showHint(exId) {
  const ex = EXERCISE_MAP[exId];
  if (!ex || !ex.hint) return;
  const output = document.getElementById('output-' + exId);
  output.textContent = '💡 Ko\'rsatma:\n' + ex.hint;
  output.className = 'exercise-output show';
  output.style.color = '#fbbf24';
  output.style.borderColor = 'rgba(251,191,36,0.3)';
}

// ═══════════════════════════════════════════════
//   QUIZ RENDERER
// ═══════════════════════════════════════════════
function renderQuiz(quiz, c) {
  if (!quiz || !quiz.length) {
    return '<p style="color:var(--text2);text-align:center;padding:40px 0">Test tez orada qo\'shiladi...</p>';
  }

  const letters = ['A', 'B', 'C', 'D'];
  const quizHtml = quiz.map((q, qi) => `
    <div class="quiz-block" id="quiz-${qi}">
      <div class="quiz-num">Savol ${qi + 1} / ${quiz.length}</div>
      <div class="quiz-question">${q.q}</div>
      <div class="quiz-options">
        ${q.options.map((opt, oi) => `
          <div class="quiz-option" id="opt-${qi}-${oi}"
            onclick="answerQuiz(${qi}, ${oi}, ${q.correct})">
            <div class="quiz-option-letter">${letters[oi]}</div>
            <div class="quiz-option-text">${opt}</div>
          </div>
        `).join('')}
      </div>
      <div class="quiz-explanation" id="exp-${qi}"></div>
    </div>
  `).join('');

  return `
    ${quizHtml}
    <div class="quiz-score-block" id="quiz-score">
      <div class="quiz-score-num" id="score-num"></div>
      <div class="quiz-score-label">to'g'ri javob</div>
      <div class="quiz-score-msg" id="score-msg"></div>
    </div>
  `;
}

const quizAnswers = {};
const quizTotal = {};

function answerQuiz(qi, selected, correct) {
  const opts = document.querySelectorAll(`[id^="opt-${qi}-"]`);
  if (opts[0] && opts[0].classList.contains('locked')) return; // already answered

  opts.forEach((opt, oi) => {
    opt.classList.add('locked');
    if (oi === correct) opt.classList.add('correct');
    else if (oi === selected && selected !== correct) opt.classList.add('wrong');
  });

  const exp = document.getElementById('exp-' + qi);
  if (exp) {
    // Find quiz in data
    let quizData = null;
    ROADMAP.forEach(mod => mod.topics.forEach(t => {
      if (t.lesson && t.lesson.quiz) {
        t.lesson.quiz.forEach((q, i) => { if (i === qi) quizData = q; });
      }
    }));

    const isCorrect = selected === correct;
    if (quizData) {
      exp.textContent = (isCorrect ? '✅ ' : '❌ ') + quizData.explain;
      exp.className = 'quiz-explanation show ' + (isCorrect ? 'correct-exp' : 'wrong-exp');
    }
    if (!quizAnswers[qi]) {
      quizAnswers[qi] = isCorrect ? 1 : 0;
    }
    // Check if all answered
    checkAllAnswered();
  }
}

function checkAllAnswered() {
  const allBlocks = document.querySelectorAll('[id^="quiz-"]');
  const blocks = Array.from(allBlocks).filter(el => el.id !== 'quiz-score');
  const answered = Object.keys(quizAnswers).length;
  if (answered >= blocks.length && blocks.length > 0) {
    const score = Object.values(quizAnswers).reduce((a, b) => a + b, 0);
    const total = blocks.length;
    const pct = Math.round((score / total) * 100);
    const scoreBlock = document.getElementById('quiz-score');
    const scoreNum = document.getElementById('score-num');
    const scoreMsg = document.getElementById('score-msg');
    if (scoreBlock) {
      scoreNum.textContent = `${score} / ${total}`;
      scoreMsg.textContent = pct >= 80 ? '🎉 Ajoyib! Mavzuni juda yaxshi o\'zlashtirdingiz!' :
        pct >= 60 ? '👍 Yaxshi! Bir oz takrorlang.' :
          '📚 Ko\'proq o\'qing va qayta urinib ko\'ring.';
      scoreBlock.classList.add('show');
      scoreBlock.style.background = pct >= 80 ?
        'linear-gradient(135deg,rgba(16,185,129,0.12),rgba(52,211,153,0.08))' :
        pct >= 60 ? 'linear-gradient(135deg,rgba(245,158,11,0.12),rgba(251,191,36,0.08))' :
          'linear-gradient(135deg,rgba(239,68,68,0.12),rgba(248,113,113,0.08))';
      scoreBlock.style.borderColor = pct >= 80 ? 'rgba(16,185,129,0.3)' :
        pct >= 60 ? 'rgba(245,158,11,0.3)' : 'rgba(239,68,68,0.3)';
    }
  }
}

// ═══════════════════════════════════════════════
//   MARK DONE
// ═══════════════════════════════════════════════
function markDone(topicId) {
  if (isTopicDone(topicId)) return;
  STATE.done[topicId] = true;
  STATE.save();

  const btn = document.getElementById('mark-done-btn');
  if (btn) {
    btn.textContent = '✅ Bajarildi!';
    btn.classList.add('done');
    btn.disabled = true;
    btn.style.background = '';
  }

  renderModules();
  updateOverallProgress();
  showToast('🎊 Mavzu bajarildi! Ajoyib ish!');

  // Confetti effect
  launchConfetti();
}

// ═══════════════════════════════════════════════
//   CONFETTI
// ═══════════════════════════════════════════════
function launchConfetti() {
  const colors = ['#a855f7', '#38bdf8', '#34d399', '#fbbf24', '#f472b6'];
  for (let i = 0; i < 60; i++) {
    const el = document.createElement('div');
    el.style.cssText = `
      position:fixed;
      top:-10px;
      left:${Math.random() * 100}vw;
      width:${6 + Math.random() * 6}px;
      height:${6 + Math.random() * 6}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
      pointer-events:none;
      z-index:9999;
      animation: confettiFall ${1.5 + Math.random() * 1.5}s ease forwards;
      animation-delay:${Math.random() * 0.5}s;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }
}

// Confetti animation
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
  @keyframes confettiFall {
    0%   { transform: translateY(0) rotate(0deg); opacity:1; }
    100% { transform: translateY(100vh) rotate(720deg); opacity:0; }
  }
`;
document.head.appendChild(confettiStyle);

// ═══════════════════════════════════════════════
//   SCROLL PROGRESS
// ═══════════════════════════════════════════════
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight ? Math.round((scrollTop / docHeight) * 100) : 0;
  const bar = document.getElementById('progress-bar-top');
  if (bar) bar.style.width = pct + '%';
}, { passive: true });

// ═══════════════════════════════════════════════
//   KEYBOARD SHORTCUT
// ═══════════════════════════════════════════════
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ═══════════════════════════════════════════════
//   INIT
// ═══════════════════════════════════════════════
function init() {
  renderModules();
  updateOverallProgress();

  // Simple stagger animation via CSS class
  setTimeout(() => {
    document.querySelectorAll('.module-card').forEach((card, i) => {
      card.style.animationDelay = `${i * 0.08}s`;
      card.classList.add('card-animate-in');
    });
  }, 50);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
