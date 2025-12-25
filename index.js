const express = require('express');
const app = express();
app.use(express.json());

let data = { boy_money: 0, boy_count: 0, girl_money: 0, girl_count: 0 };

// 页面主要 HTML
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>性别派对</title>
      <script src="https://cdn.tailwindcss.com"></script>
      <style>.boy { background: #89CFF0; } .girl { background: #F4C2C2; }</style>
    </head>
    <body class="bg-gray-50 flex flex-col min-h-screen font-sans">
      <div class="p-6 text-center bg-white shadow-sm">
        <h1 class="text-3xl font-bold text-gray-800">👶 性别揭晓大猜想</h1>
        <div class="mt-4 max-w-xs mx-auto space-y-2">
          <input id="n" type="text" placeholder="你的名字" class="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-300 outline-none">
          <input id="a" type="number" placeholder="筹码金额(100-1000)" class="w-full border p-3 rounded-xl outline-none">
        </div>
      </div>
      <div class="flex flex-1 text-white font-black">
        <div class="flex-1 boy p-8 flex flex-col justify-center items-center">
          <div class="text-4xl mb-2">BOY</div>
          <div class="text-2xl" id="bm">¥0</div>
          <div class="text-sm opacity-80" id="bc">0人</div>
          <button onclick="bet('boy')" class="mt-6 bg-white text-blue-400 px-8 py-3 rounded-full shadow-xl active:scale-95 transition">押男生</button>
        </div>
        <div class="flex-1 girl p-8 flex flex-col justify-center items-center">
          <div class="text-4xl mb-2">GIRL</div>
          <div class="text-2xl" id="gm">¥0</div>
          <div class="text-sm opacity-80" id="gc">0人</div>
          <button onclick="bet('girl')" class="mt-6 bg-white text-pink-400 px-8 py-3 rounded-full shadow-xl active:scale-95 transition">押女生</button>
        </div>
      </div>
      <script>
        async function up() {
          const r = await fetch('/status');
          const d = await r.json();
          document.getElementById('bm').innerText = '¥' + d.boy_money;
          document.getElementById('bc').innerText = d.boy_count + '人支持';
          document.getElementById('gm').innerText = '¥' + d.girl_money;
          document.getElementById('gc').innerText = d.girl_count + '人支持';
        }
        async function bet(s) {
          const n = document.getElementById('n').value;
          const a = document.getElementById('a').value;
          if(!n || a < 100 || a > 1000) return alert('请填好名字并下注100-1000');
          const res = await fetch('/bet', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({s, a: parseInt(a), n})
          });
          if(res.ok) { alert('下注成功！'); up(); }
        }
        setInterval(up, 3000); up();
      </script>
    </body>
    </html>
  `);
});

app.get('/status', (req, res) => res.json(data));
app.post('/bet', (req, res) => {
  const { s, a } = req.body;
  if (s === 'boy') { data.boy_money += a; data.boy_count++; }
  else { data.girl_money += a; data.girl_count++; }
  res.sendStatus(200);
});
app.listen(process.env.PORT || 3000);
