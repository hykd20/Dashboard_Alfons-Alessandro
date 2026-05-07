<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button color="primary"></ion-menu-button>
        </ion-buttons>
        <ion-title>🚀 Negocio</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true" class="ion-padding">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">🚀 Negocio</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="dash">

        <!-- FILA 1 -->
        <div class="row row-1">

          <!-- GRÁFICO 1: Propio — Gauge semicircular -->
          <div class="card col-4">
            <div class="card-inner">
              <div class="chart-title">💡 Engagement Rate</div>
              <div class="gauge-area">
                <svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-height:130px;display:block;flex-shrink:0">
                  <path d="M 25 115 A 85 85 0 0 1 195 115"
                        fill="none" stroke="#1e1e1e" stroke-width="16" stroke-linecap="round"/>
                  <path d="M 25 115 A 85 85 0 0 1 195 115"
                        fill="none" stroke="url(#gaugeGrad)" stroke-width="16" stroke-linecap="round"
                        :stroke-dasharray="gaugeArc"/>
                  <g v-for="n in 11" :key="n">
                    <line
                      :x1="110 + 75 * Math.cos(Math.PI + ((n-1)/10) * Math.PI)"
                      :y1="115 + 75 * Math.sin(Math.PI + ((n-1)/10) * Math.PI)"
                      :x2="110 + 85 * Math.cos(Math.PI + ((n-1)/10) * Math.PI)"
                      :y2="115 + 85 * Math.sin(Math.PI + ((n-1)/10) * Math.PI)"
                      stroke="#333" stroke-width="1.5"/>
                  </g>
                  <line x1="110" y1="115"
                    :x2="110 + 62 * Math.cos(Math.PI + engagementRate / 100 * Math.PI)"
                    :y2="115 + 62 * Math.sin(Math.PI + engagementRate / 100 * Math.PI)"
                    stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"/>
                  <circle cx="110" cy="115" r="5" fill="#F59E0B"/>
                  <defs>
                    <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%"   stop-color="#EF4444"/>
                      <stop offset="50%"  stop-color="#F59E0B"/>
                      <stop offset="100%" stop-color="#10B981"/>
                    </linearGradient>
                  </defs>
                  <text x="110" y="98"  text-anchor="middle" fill="#fff" font-size="24" font-weight="800" font-family="monospace">{{ engagementRate }}%</text>
                  <text x="110" y="130" text-anchor="middle" fill="#555" font-size="8" font-family="monospace">ENGAGEMENT</text>
                  <text x="28"  y="133" text-anchor="middle" fill="#555" font-size="8" font-family="monospace">0%</text>
                  <text x="192" y="133" text-anchor="middle" fill="#555" font-size="8" font-family="monospace">100%</text>
                </svg>
                <div class="gauge-stats">
                  <div class="gauge-stat" v-for="g in gaugeBreakdown" :key="g.label">
                    <div class="g-dot" :style="{ background: g.color }"></div>
                    <span class="g-lbl">{{ g.label }}</span>
                    <span class="g-val">{{ g.value }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- GRÁFICO 2: Chart.js — Barras apiladas -->
          <div class="card col-8">
            <div class="card-inner">
              <div class="chart-title">💰 Ingresos por Formato — Últimos 6 meses</div>
              <div class="canvas-wrap">
                <canvas ref="revenueCanvas"></canvas>
              </div>
            </div>
          </div>

        </div>

        <!-- FILA 2 -->
        <div class="row row-2">

          <!-- GRÁFICO 3: ApexCharts — Área seguidores -->
          <div class="card col-7">
            <div class="card-inner">
              <div class="chart-title">👥 Crecimiento de Seguidores — 12 meses</div>
              <div ref="apexFollowers" class="lib-wrap"></div>
            </div>
          </div>

          <!-- GRÁFICO 4: ECharts — Treemap -->
          <div class="card col-5">
            <div class="card-inner">
              <div class="chart-title">🗂️ Categorías de Contenido (Treemap)</div>
              <div ref="echartsTreemap" class="lib-wrap"></div>
            </div>
          </div>

        </div>

        <!-- FILA 3 -->
        <div class="row row-3">

          <!-- GRÁFICO 5: Tiempo Real — Seguidores en vivo -->
          <div class="card col-8">
            <div class="card-inner">
              <div class="rt-header">
                <div>
                  <div class="chart-title" style="margin-bottom:2px">👥 Nuevos Seguidores — En Vivo</div>
                  <div class="rt-meta">
                    <span class="rt-number">{{ liveFollowers.toLocaleString() }}</span>
                    <span class="rt-sublabel">hoy</span>
                    <span class="rt-delta" :class="followerDelta >= 0 ? 'pos' : 'neg'">
                      {{ followerDelta >= 0 ? '▲' : '▼' }} {{ Math.abs(followerDelta) }}/min
                    </span>
                  </div>
                </div>
                <div class="live-pill"><span class="live-dot"></span> EN VIVO</div>
              </div>
              <div class="canvas-wrap">
                <canvas ref="liveCanvas"></canvas>
              </div>
            </div>
          </div>

          <!-- Mini KPIs -->
          <div class="card col-4">
            <div class="card-inner">
              <div class="mini-kpis">
                <div class="mkpi" v-for="k in bizKPIs" :key="k.label">
                  <div class="mkpi-top">
                    <span class="mkpi-icon">{{ k.icon }}</span>
                    <span class="mkpi-trend" :class="k.up ? 'pos' : 'neg'">
                      {{ k.up ? '↑' : '↓' }} {{ k.change }}
                    </span>
                  </div>
                  <div class="mkpi-value">{{ k.value }}</div>
                  <div class="mkpi-label">{{ k.label }}</div>
                  <div class="mkpi-bar-track">
                    <div class="mkpi-bar-fill" :style="{ width: k.pct + '%', background: k.up ? '#10B981' : '#EF4444' }"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import {
  IonButtons, IonContent, IonHeader, IonMenuButton,
  IonPage, IonTitle, IonToolbar
} from '@ionic/vue';
import {
  Chart, BarController, BarElement,
  LinearScale, CategoryScale, Tooltip, Legend
} from 'chart.js';

Chart.register(BarController, BarElement, LinearScale, CategoryScale, Tooltip, Legend);

// ─── Gauge ─────────────────────────────────────────────────────────
const engagementRate = ref(73);
const gaugeArc = computed(() => {
  const total  = Math.PI * 85;
  const filled = (engagementRate.value / 100) * total;
  return `${filled} ${total - filled}`;
});
const gaugeBreakdown = [
  { label: 'Likes',       value: '8.2M', color: '#10B981' },
  { label: 'Comentarios', value: '1.4M', color: '#F59E0B' },
  { label: 'Shares',      value: '2.1M', color: '#6366F1' },
  { label: 'Guardados',   value: '980K', color: '#EC4899' },
];

// ─── Chart.js ──────────────────────────────────────────────────────
const revenueCanvas = ref<HTMLCanvasElement | null>(null);
let chartjsBar: Chart | null = null;
const months = ['Nov','Dic','Ene','Feb','Mar','Abr'];
const revenueDatasets = [
  { label: 'Videos Cortos', data: [42,55,61,58,70,78], backgroundColor: '#10B981' },
  { label: 'Lives',         data: [18,22,25,30,28,35], backgroundColor: '#6366F1' },
  { label: 'Branded',       data: [30,35,40,38,45,52], backgroundColor: '#F59E0B' },
  { label: 'Suscripciones', data: [12,18,20,24,22,28], backgroundColor: '#EC4899' },
];

// ─── ApexCharts ────────────────────────────────────────────────────
const apexFollowers = ref<HTMLElement | null>(null);

// ─── ECharts Treemap ───────────────────────────────────────────────
const echartsTreemap = ref<HTMLElement | null>(null);
const treemapData = [
  { name: 'Baile & Música', value: 3200, itemStyle: { color: '#10B981' } },
  { name: 'Humor & Memes',  value: 2400, itemStyle: { color: '#059669' } },
  { name: 'Lifestyle',      value: 1900, itemStyle: { color: '#6366F1' } },
  { name: 'Fitness',        value: 1600, itemStyle: { color: '#F59E0B' } },
  { name: 'Cocina',         value: 1300, itemStyle: { color: '#EC4899' } },
  { name: 'Gaming',         value: 1100, itemStyle: { color: '#8B5CF6' } },
  { name: 'Moda',           value: 950,  itemStyle: { color: '#14B8A6' } },
  { name: 'Mascotas',       value: 820,  itemStyle: { color: '#F97316' } },
  { name: 'Educación',      value: 740,  itemStyle: { color: '#84CC16' } },
  { name: 'Viajes',         value: 600,  itemStyle: { color: '#EF4444' } },
];

// ─── Tiempo real ───────────────────────────────────────────────────
const liveCanvas     = ref<HTMLCanvasElement | null>(null);
const liveFollowers  = ref(148320);
const followerDelta  = ref(24);
const liveHistory: number[] = Array.from({ length: 60 }, (_, i) =>
  Math.floor(146000 + i * 40 + Math.random() * 500)
);
let liveInterval: ReturnType<typeof setInterval> | null = null;
let liveFrame: number | null = null;

const bizKPIs = [
  { icon: '🎬', label: 'Videos publicados', value: '3.2K',  change: '+18%', up: true,  pct: 72 },
  { icon: '💸', label: 'RPM promedio',       value: '$4.80', change: '+9%',  up: true,  pct: 65 },
  { icon: '⏱️', label: 'Tiempo visto',       value: '38s',   change: '-4%',  up: false, pct: 38 },
  { icon: '🔁', label: 'Tasa repost',        value: '12.4%', change: '+3%',  up: true,  pct: 55 },
];

function syncCanvas(canvas: HTMLCanvasElement) {
  const p = canvas.parentElement;
  if (!p) return;
  const r = p.getBoundingClientRect();
  if (r.width > 0 && r.height > 0) {
    canvas.width  = Math.floor(r.width);
    canvas.height = Math.floor(r.height);
  }
}

function drawLive() {
  const c = liveCanvas.value;
  if (!c) return;
  const ctx = c.getContext('2d');
  if (!ctx) return;
  const W = c.width, H = c.height;
  if (!W || !H) return;
  ctx.clearRect(0, 0, W, H);
  const max = Math.max(...liveHistory) * 1.02;
  const min = Math.min(...liveHistory) * 0.98;
  const rng = max - min || 1;
  const pts = liveHistory.map((v, i) => ({
    x: (i / (liveHistory.length - 1)) * W,
    y: H - ((v - min) / rng) * H * 0.82 - H * 0.08,
  }));
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(99,102,241,0.4)');
  g.addColorStop(1, 'rgba(99,102,241,0)');
  ctx.beginPath();
  ctx.moveTo(pts[0].x, H);
  pts.forEach(p => ctx.lineTo(p.x, p.y));
  ctx.lineTo(pts[pts.length-1].x, H);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill();
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i].x + pts[i+1].x) / 2;
    const my = (pts[i].y + pts[i+1].y) / 2;
    ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
  }
  ctx.lineTo(pts[pts.length-1].x, pts[pts.length-1].y);
  ctx.strokeStyle = '#6366F1'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.setLineDash([3,5]); ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
  for (let i = 1; i <= 3; i++) {
    ctx.beginPath(); ctx.moveTo(0, H*(i/4)); ctx.lineTo(W, H*(i/4)); ctx.stroke();
  }
  ctx.setLineDash([]);
  const last = pts[pts.length-1];
  ctx.beginPath(); ctx.arc(last.x, last.y, 5, 0, Math.PI*2);
  ctx.fillStyle = '#6366F1'; ctx.fill();
  ctx.strokeStyle = '#0a0a0a'; ctx.lineWidth = 2; ctx.stroke();
}

onMounted(async () => {
  await new Promise(r => setTimeout(r, 80));

  // Chart.js barras apiladas
  if (revenueCanvas.value) {
    syncCanvas(revenueCanvas.value);
    chartjsBar = new Chart(revenueCanvas.value, {
      type: 'bar',
      data: { labels: months, datasets: revenueDatasets.map(d => ({ ...d, borderRadius: 3, borderSkipped: false })) },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { display: true, labels: { color: '#666', font: { size: 9 }, boxWidth: 10, padding: 8 } },
          tooltip: { mode: 'index', intersect: false }
        },
        scales: {
          x: { stacked: true, ticks: { color: '#555', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
          y: { stacked: true, ticks: { color: '#555', font: { size: 9 }, callback: (v) => `$${v}K` }, grid: { color: 'rgba(255,255,255,0.04)' } }
        }
      }
    });
  }

  // ApexCharts área
  if (apexFollowers.value) {
    const ApexCharts = (await import('apexcharts')).default;
    new ApexCharts(apexFollowers.value, {
      series: [{ name: 'Seguidores', data: [820000,940000,1050000,1180000,1340000,1490000,1620000,1780000,1920000,2100000,2280000,2430000] }],
      chart: { type: 'area', height: '100%', background: 'transparent', toolbar: { show: false }, animations: { enabled: true, speed: 1000 } },
      theme: { mode: 'dark' },
      stroke: { curve: 'smooth', width: 2.5, colors: ['#10B981'] },
      fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.45, opacityTo: 0.02, stops: [0,95], colorStops: [{ offset: 0, color: '#10B981', opacity: 0.45 }, { offset: 95, color: '#10B981', opacity: 0 }] } },
      dataLabels: { enabled: false }, markers: { size: 0 },
      xaxis: { categories: ['May','Jun','Jul','Ago','Sep','Oct','Nov','Dic','Ene','Feb','Mar','Abr'], labels: { style: { colors: '#555', fontSize: '9px' } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { colors: '#555', fontSize: '9px' }, formatter: (v: number) => v >= 1000000 ? `${(v/1000000).toFixed(1)}M` : `${(v/1000).toFixed(0)}K` } },
      grid: { borderColor: '#1a1a1a', strokeDashArray: 4 },
      tooltip: { theme: 'dark', y: { formatter: (v: number) => `${(v/1000000).toFixed(2)}M` } }
    }).render();
  }

  // ECharts treemap
  if (echartsTreemap.value) {
    const echarts = await import('echarts');
    const chart = echarts.init(echartsTreemap.value, 'dark');
    chart.setOption({
      backgroundColor: 'transparent',
      tooltip: { formatter: (info: { name: string; value: number }) => `<strong>${info.name}</strong><br/>${info.value.toLocaleString()} videos` },
      series: [{
        type: 'treemap', width: '100%', height: '100%',
        roam: false, nodeClick: false, breadcrumb: { show: false },
        label: { show: true, fontSize: 10, fontFamily: 'monospace', color: '#fff', formatter: '{b}\n{c}' },
        data: treemapData,
        itemStyle: { borderColor: '#0a0a0a', borderWidth: 2, gapWidth: 2 },
        levels: [{ itemStyle: { borderWidth: 2, borderColor: '#0a0a0a', gapWidth: 2 } }]
      }]
    });
    setTimeout(() => chart.resize(), 100);
    setTimeout(() => chart.resize(), 400);
    new ResizeObserver(() => chart.resize()).observe(echartsTreemap.value);
  }

  // Tiempo real
  if (liveCanvas.value) {
    syncCanvas(liveCanvas.value);
    drawLive();
    liveInterval = setInterval(() => {
      const delta = Math.floor(Math.random() * 80) - 10;
      followerDelta.value = Math.max(-20, Math.min(80, delta));
      liveFollowers.value += Math.max(0, delta);
      liveHistory.push(liveFollowers.value);
      if (liveHistory.length > 60) liveHistory.shift();
      if (liveFrame) cancelAnimationFrame(liveFrame);
      syncCanvas(liveCanvas.value!);
      liveFrame = requestAnimationFrame(drawLive);
    }, 1000);
  }
});

onUnmounted(() => {
  if (liveInterval) clearInterval(liveInterval);
  if (liveFrame)    cancelAnimationFrame(liveFrame);
  if (chartjsBar)   chartjsBar.destroy();
});
</script>

<style scoped>
/* ── Layout: div puro, sin ion-grid ─────────────────────────────── */
.dash {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: calc(100vh - 120px);
  padding: 4px 0;
}

.row {
  display: flex;
  gap: 8px;
  overflow: hidden;
}

.row-1 { height: 28%; min-height: 180px; }
.row-2 { height: 38%; min-height: 220px; }
.row-3 { height: 30%; min-height: 180px; }

.col-4  { flex: 0 0 calc(33.33% - 6px); }
.col-5  { flex: 0 0 calc(41.66% - 6px); }
.col-7  { flex: 0 0 calc(58.33% - 6px); }
.col-8  { flex: 0 0 calc(66.66% - 6px); }

/* ── Card ─────────────────────────────────────────────────────────── */
.card {
  background: #111;
  border: 1px solid #1e1e1e;
  border-radius: 8px;
  overflow: hidden;
  height: 100%;
}
.card-inner {
  width: 100%;
  height: 100%;
  padding: 10px 12px 8px;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}
.chart-title {
  font-size: 10px;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 6px;
  font-family: monospace;
  flex-shrink: 0;
}

/* ── Gráfico 1: Gauge ─────────────────────────────────────────────── */
.gauge-area {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  gap: 6px;
}
.gauge-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 10px;
  justify-content: center;
  flex-shrink: 0;
}
.gauge-stat { display: flex; align-items: center; gap: 4px; }
.g-dot  { width: 6px; height: 6px; border-radius: 50%; }
.g-lbl  { font-size: 9px; color: #666; font-family: monospace; }
.g-val  { font-size: 9px; font-weight: 700; color: #ccc; font-family: monospace; }

/* ── Canvas wrap ──────────────────────────────────────────────────── */
.canvas-wrap {
  flex: 1;
  min-height: 0;
  position: relative;
  overflow: hidden;
}
.canvas-wrap canvas {
  position: absolute !important;
  inset: 0 !important;
  width: 100% !important;
  height: 100% !important;
}

/* ── Lib wrap ─────────────────────────────────────────────────────── */
.lib-wrap {
  flex: 1;
  min-height: 0;
  width: 100%;
  overflow: hidden;
  height: 100%;
}

/* ── Tiempo real ──────────────────────────────────────────────────── */
.rt-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-shrink: 0;
  margin-bottom: 2px;
}
.rt-meta { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
.rt-number   { font-size: 1.6rem; font-weight: 800; color: #fff; font-family: monospace; }
.rt-sublabel { font-size: 10px; color: #555; }
.rt-delta    { font-size: 10px; font-weight: 700; font-family: monospace; }
.rt-delta.pos { color: #10B981; }
.rt-delta.neg { color: #EF4444; }

.live-pill {
  display: flex; align-items: center; gap: 4px;
  font-size: 9px; color: #6366F1; font-weight: 700;
  letter-spacing: 0.1em; font-family: monospace;
  background: rgba(99,102,241,0.1);
  padding: 3px 8px; border-radius: 20px;
  border: 1px solid rgba(99,102,241,0.25);
  flex-shrink: 0;
}
.live-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: #6366F1; animation: blink 1s infinite;
}
@keyframes blink {
  0%,100% { opacity: 1; }
  50%      { opacity: 0.2; }
}

/* ── Mini KPIs ───────────────────────────────────────────────────── */
.mini-kpis {
  width: 100%; height: 100%;
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 6px; align-content: center;
}
.mkpi {
  background: #1a1a1a; border-radius: 7px;
  padding: 8px 10px; display: flex; flex-direction: column; gap: 2px;
}
.mkpi-top { display: flex; justify-content: space-between; align-items: center; }
.mkpi-icon  { font-size: 13px; }
.mkpi-trend { font-size: 9px; font-weight: 700; font-family: monospace; }
.mkpi-trend.pos { color: #10B981; }
.mkpi-trend.neg { color: #EF4444; }
.mkpi-value { font-size: 1rem; font-weight: 800; color: #fff; font-family: monospace; line-height: 1.2; }
.mkpi-label { font-size: 8px; color: #555; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 4px; }
.mkpi-bar-track { height: 3px; background: #2a2a2a; border-radius: 2px; overflow: hidden; }
.mkpi-bar-fill  { height: 100%; border-radius: 2px; transition: width 0.8s ease; }
</style>
