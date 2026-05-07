<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button color="primary"></ion-menu-button>
        </ion-buttons>
        <ion-title>📈 Técnico</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true" class="ion-padding">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">🚀 Técnico</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="dash">

        <!-- FILA 1 -->
        <div class="row row-1">

          <!-- GRÁFICO 1: Propio — Radar hexagonal -->
          <div class="card col-4">
            <div class="card-inner">
              <div class="chart-title">⬡ Salud de la Plataforma</div>
              <div class="radar-wrap">
                <svg viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg">
                  <g opacity="0.15">
                    <polygon :points="hexPoints(150,130,90)" fill="none" stroke="#10B981" stroke-width="1"/>
                    <polygon :points="hexPoints(150,130,67)" fill="none" stroke="#10B981" stroke-width="1"/>
                    <polygon :points="hexPoints(150,130,45)" fill="none" stroke="#10B981" stroke-width="1"/>
                    <polygon :points="hexPoints(150,130,22)" fill="none" stroke="#10B981" stroke-width="1"/>
                  </g>
                  <g stroke="#10B981" stroke-width="0.5" opacity="0.3">
                    <line v-for="(axis, i) in hexAxes" :key="'ax'+i"
                      x1="150" y1="130"
                      :x2="150 + 90 * Math.cos(axis)"
                      :y2="130 + 90 * Math.sin(axis)"/>
                  </g>
                  <polygon :points="radarDataPoints" fill="#10B981" fill-opacity="0.25" stroke="#10B981" stroke-width="2"/>
                  <circle v-for="(pt, i) in radarDots" :key="'dot'+i"
                    :cx="pt.x" :cy="pt.y" r="4" fill="#10B981" stroke="#0a0a0a" stroke-width="1.5"/>
                  <text v-for="(label, i) in hexLabels" :key="'lbl'+i"
                    :x="150 + 112 * Math.cos(hexAxes[i])"
                    :y="130 + 112 * Math.sin(hexAxes[i])"
                    text-anchor="middle" dominant-baseline="middle"
                    fill="#aaa" font-size="11" font-family="monospace">{{ label }}</text>
                </svg>
              </div>
              <div class="hex-legend">
                <span v-for="(label, i) in hexLabels" :key="i" class="hex-badge">
                  {{ label }}: <strong>{{ hexValues[i] }}%</strong>
                </span>
              </div>
            </div>
          </div>

          <!-- GRÁFICO 2: Chart.js — Latencia -->
          <div class="card col-8">
            <div class="card-inner">
              <div class="chart-title">📉 Latencia del Servidor (ms) — Últimas 24h</div>
              <div class="canvas-wrap">
                <canvas ref="latencyCanvas"></canvas>
              </div>
            </div>
          </div>

        </div>

        <!-- FILA 2 -->
        <div class="row row-2">

          <!-- GRÁFICO 3: ApexCharts — Heatmap -->
          <div class="card col-6">
            <div class="card-inner">
              <div class="chart-title">🗓️ Actividad de Usuarios — Heatmap Semanal</div>
              <div ref="apexHeatmap" class="lib-wrap"></div>
            </div>
          </div>

          <!-- GRÁFICO 4: ECharts — Sankey -->
          <div class="card col-6">
            <div class="card-inner">
              <div class="chart-title">🔀 Flujo de Contenido (Sankey)</div>
              <div ref="echartsRef" class="lib-wrap"></div>
            </div>
          </div>

        </div>

        <!-- FILA 3 -->
        <div class="row row-3">

          <!-- GRÁFICO 5: Tiempo Real -->
          <div class="card col-9">
            <div class="card-inner">
              <div class="rt-header">
                <div class="chart-title" style="margin-bottom:0">⚡ Vistas en Tiempo Real</div>
                <div class="live-badge"><span class="live-dot"></span> LIVE</div>
              </div>
              <div class="realtime-meta">
                <span class="rt-big">{{ currentViews.toLocaleString() }}</span>
                <span class="rt-label">vistas/seg</span>
                <span class="rt-trend" :class="rtTrend > 0 ? 'up' : 'down'">
                  {{ rtTrend > 0 ? '▲' : '▼' }} {{ Math.abs(rtTrend) }}%
                </span>
              </div>
              <div class="canvas-wrap">
                <canvas ref="realtimeCanvas"></canvas>
              </div>
            </div>
          </div>

          <!-- KPIs -->
          <div class="card col-3">
            <div class="card-inner kpi-inner">
              <div class="kpi-list">
                <div class="kpi-item" v-for="kpi in technicalKPIs" :key="kpi.label">
                  <div class="kpi-icon">{{ kpi.icon }}</div>
                  <div class="kpi-data">
                    <div class="kpi-val">{{ kpi.value }}</div>
                    <div class="kpi-lbl">{{ kpi.label }}</div>
                  </div>
                  <div class="kpi-dot" :class="kpi.status"></div>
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
  Chart, LineController, LineElement, PointElement,
  LinearScale, CategoryScale, Filler, Tooltip
} from 'chart.js';

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip);

// ─── Radar ─────────────────────────────────────────────────────────
const hexLabels = ['Uptime', 'CDN', 'API', 'DB', 'Cache', 'Edge'];
const hexValues = [98, 91, 87, 95, 82, 89];
const hexAxes   = hexLabels.map((_, i) => (i * Math.PI * 2) / 6 - Math.PI / 2);

function hexPoints(cx: number, cy: number, r: number) {
  return hexLabels.map((_, i) => {
    const a = (i * Math.PI * 2) / 6 - Math.PI / 2;
    return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
  }).join(' ');
}

const radarDots = computed(() =>
  hexValues.map((v, i) => ({
    x: 150 + (v / 100) * 90 * Math.cos(hexAxes[i]),
    y: 130 + (v / 100) * 90 * Math.sin(hexAxes[i]),
  }))
);
const radarDataPoints = computed(() =>
  radarDots.value.map(p => `${p.x},${p.y}`).join(' ')
);

// ─── Chart.js ──────────────────────────────────────────────────────
const latencyCanvas = ref<HTMLCanvasElement | null>(null);
let chartjsInstance: Chart | null = null;

// ─── ApexCharts ────────────────────────────────────────────────────
const apexHeatmap = ref<HTMLElement | null>(null);
function generateHeatmapSeries() {
  const days = ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
  return days.map(day => ({
    name: day,
    data: Array.from({ length: 24 }, (_, h) => ({
      x: `${h}h`, y: Math.floor(Math.random() * 90) + 10
    }))
  }));
}

// ─── ECharts Sankey ────────────────────────────────────────────────
const echartsRef = ref<HTMLElement | null>(null);
const sankeyData = {
  nodes: [
    { name: 'Feed' }, { name: 'Explore' }, { name: 'Búsqueda' },
    { name: 'Videos Cortos' }, { name: 'Videos Largos' }, { name: 'Lives' },
    { name: 'Interacción' }, { name: 'Compartido' }, { name: 'Abandono' }
  ],
  links: [
    { source: 'Feed',          target: 'Videos Cortos', value: 420 },
    { source: 'Feed',          target: 'Videos Largos', value: 180 },
    { source: 'Feed',          target: 'Abandono',      value: 60  },
    { source: 'Explore',       target: 'Videos Cortos', value: 310 },
    { source: 'Explore',       target: 'Lives',         value: 140 },
    { source: 'Búsqueda',      target: 'Videos Largos', value: 200 },
    { source: 'Búsqueda',      target: 'Videos Cortos', value: 90  },
    { source: 'Videos Cortos', target: 'Interacción',   value: 380 },
    { source: 'Videos Cortos', target: 'Compartido',    value: 220 },
    { source: 'Videos Cortos', target: 'Abandono',      value: 110 },
    { source: 'Videos Largos', target: 'Interacción',   value: 290 },
    { source: 'Videos Largos', target: 'Compartido',    value: 80  },
    { source: 'Lives',         target: 'Interacción',   value: 130 },
    { source: 'Lives',         target: 'Compartido',    value: 50  },
  ]
};

// ─── Tiempo real ───────────────────────────────────────────────────
const realtimeCanvas = ref<HTMLCanvasElement | null>(null);
const currentViews   = ref(42830);
const rtTrend        = ref(3.2);
const rtHistory: number[] = Array.from({ length: 60 }, () =>
  Math.floor(Math.random() * 20000) + 35000
);
let rtInterval: ReturnType<typeof setInterval> | null = null;
let rtAnimFrame: number | null = null;

const technicalKPIs = [
  { icon: '🖥️', label: 'Servidores',    value: '128',      status: 'ok'   },
  { icon: '📦', label: 'Req/s',          value: '18.4K',   status: 'ok'   },
  { icon: '🔥', label: 'CPU',            value: '34%',     status: 'warn' },
  { icon: '💾', label: 'RAM',            value: '71%',     status: 'warn' },
  { icon: '🌐', label: 'Bandwidth',      value: '2.1TB/h', status: 'ok'   },
  { icon: '🚨', label: 'Errores 5xx',    value: '0.02%',   status: 'ok'   },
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

function drawRealtime() {
  const c = realtimeCanvas.value;
  if (!c) return;
  const ctx = c.getContext('2d');
  if (!ctx) return;
  const W = c.width, H = c.height;
  if (!W || !H) return;
  ctx.clearRect(0, 0, W, H);
  const max = Math.max(...rtHistory) * 1.1;
  const min = Math.min(...rtHistory) * 0.9;
  const rng = max - min || 1;
  const pts = rtHistory.map((v, i) => ({
    x: (i / (rtHistory.length - 1)) * W,
    y: H - ((v - min) / rng) * H * 0.85 - H * 0.07,
  }));
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(16,185,129,0.35)');
  g.addColorStop(1, 'rgba(16,185,129,0)');
  ctx.beginPath();
  ctx.moveTo(pts[0].x, H);
  pts.forEach(p => ctx.lineTo(p.x, p.y));
  ctx.lineTo(pts[pts.length-1].x, H);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill();
  ctx.beginPath();
  pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.strokeStyle = '#10B981'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.stroke();
  const last = pts[pts.length-1];
  ctx.beginPath(); ctx.arc(last.x, last.y, 5, 0, Math.PI*2);
  ctx.fillStyle = '#10B981'; ctx.fill();
  ctx.strokeStyle = '#0a0a0a'; ctx.lineWidth = 2; ctx.stroke();
  ctx.setLineDash([4,4]); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  for (let i = 1; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(0,(H/5)*i); ctx.lineTo(W,(H/5)*i); ctx.stroke();
  }
  ctx.setLineDash([]);
}

onMounted(async () => {
  await new Promise(r => setTimeout(r, 80));

  // Chart.js
  if (latencyCanvas.value) {
    syncCanvas(latencyCanvas.value);
    const hours = Array.from({length:24},(_,i)=>`${String(i).padStart(2,'0')}:00`);
    const data  = [42,38,35,33,36,40,65,95,88,72,68,75,80,78,71,69,85,110,125,108,90,75,60,48];
    chartjsInstance = new Chart(latencyCanvas.value, {
      type: 'line',
      data: { labels: hours, datasets: [{
        data, borderColor: '#10B981', backgroundColor: 'rgba(16,185,129,0.12)',
        borderWidth: 2, pointRadius: 3, pointBackgroundColor: '#10B981', fill: true, tension: 0.4,
      }]},
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { tooltip: { mode: 'index', intersect: false }, legend: { display: false } },
        scales: {
          x: { ticks: { color: '#666', font: { size: 9 }, maxTicksLimit: 8 }, grid: { color: 'rgba(255,255,255,0.05)' } },
          y: { ticks: { color: '#666', font: { size: 9 } }, grid: { color: 'rgba(255,255,255,0.05)' } }
        }
      }
    });
  }

  // ApexCharts
  if (apexHeatmap.value) {
    const ApexCharts = (await import('apexcharts')).default;
    new ApexCharts(apexHeatmap.value, {
      series: generateHeatmapSeries(),
      chart: { type: 'heatmap', height: '100%', background: 'transparent', toolbar: { show: false }, animations: { enabled: true, speed: 800 } },
      theme: { mode: 'dark' }, dataLabels: { enabled: false }, colors: ['#10B981'],
      plotOptions: {
        heatmap: { shadeIntensity: 0.7, colorScale: { ranges: [
          { from: 0,  to: 30,  color: '#0d2f22', name: 'Bajo'  },
          { from: 31, to: 60,  color: '#065f46', name: 'Medio' },
          { from: 61, to: 80,  color: '#059669', name: 'Alto'  },
          { from: 81, to: 100, color: '#10B981', name: 'Pico'  },
        ]}}
      },
      xaxis: { labels: { style: { colors: '#555', fontSize: '8px' } } },
      yaxis: { labels: { style: { colors: '#555', fontSize: '9px' } } },
      grid: { borderColor: '#1a1a1a' }, tooltip: { theme: 'dark' },
    }).render();
  }

  // ECharts
  if (echartsRef.value) {
    const echarts = await import('echarts');
    const chart = echarts.init(echartsRef.value, 'dark');
    chart.setOption({
      backgroundColor: 'transparent',
      tooltip: { trigger: 'item', triggerOn: 'mousemove' },
      series: [{ type: 'sankey', layout: 'none', emphasis: { focus: 'adjacency' },
        data: sankeyData.nodes, links: sankeyData.links,
        nodeWidth: 18, nodeGap: 12,
        label: { color: '#aaa', fontSize: 10, fontFamily: 'monospace' },
        lineStyle: { color: 'gradient', opacity: 0.4, curveness: 0.6 },
        itemStyle: { borderRadius: 4 },
        color: ['#10B981','#059669','#34D399','#6EE7B7','#047857','#065f46','#0d2f22','#a7f3d0','#d1fae5']
      }]
    });
    setTimeout(() => chart.resize(), 150);
    new ResizeObserver(() => chart.resize()).observe(echartsRef.value);
  }

  // Tiempo real
  if (realtimeCanvas.value) {
    syncCanvas(realtimeCanvas.value);
    drawRealtime();
    rtInterval = setInterval(() => {
      const nv = Math.max(20000, currentViews.value + (Math.random()-0.48)*3000);
      rtHistory.push(Math.floor(nv));
      if (rtHistory.length > 60) rtHistory.shift();
      const prev = currentViews.value;
      currentViews.value = Math.floor(nv);
      rtTrend.value = parseFloat((((nv-prev)/prev)*100).toFixed(1));
      if (rtAnimFrame) cancelAnimationFrame(rtAnimFrame);
      syncCanvas(realtimeCanvas.value!);
      rtAnimFrame = requestAnimationFrame(drawRealtime);
    }, 1000);
  }
});

onUnmounted(() => {
  if (rtInterval)      clearInterval(rtInterval);
  if (rtAnimFrame)     cancelAnimationFrame(rtAnimFrame);
  if (chartjsInstance) chartjsInstance.destroy();
});
</script>

<style scoped>
/* ── Layout principal: div puro, sin ion-grid ────────────────────── */
.dash {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: calc(100vh - 120px); /* alto viewport menos header */
  padding: 4px 0;
}

.row {
  display: flex;
  gap: 8px;
  overflow: hidden;
}

/* Alturas fijas de cada fila */
.row-1 { height: 28%; min-height: 180px; }
.row-2 { height: 38%; min-height: 220px; }
.row-3 { height: 30%; min-height: 180px; }

/* Anchos de columna por fracción de 12 */
.col-3  { flex: 0 0 calc(25% - 6px); }
.col-4  { flex: 0 0 calc(33.33% - 6px); }
.col-6  { flex: 0 0 calc(50% - 4px); }
.col-8  { flex: 0 0 calc(66.66% - 6px); }
.col-9  { flex: 0 0 calc(75% - 6px); }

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

.kpi-inner { justify-content: center; }

.chart-title {
  font-size: 10px;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 6px;
  font-family: monospace;
  flex-shrink: 0;
}

/* ── Gráfico 1: Radar ─────────────────────────────────────────────── */
.radar-wrap {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.radar-wrap svg {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
}

.hex-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
  flex-shrink: 0;
  margin-top: 4px;
}
.hex-badge {
  font-size: 8px;
  color: #666;
  background: #1a1a1a;
  border-radius: 3px;
  padding: 2px 5px;
  font-family: monospace;
}
.hex-badge strong { color: #10B981; }

/* ── Canvas wrap (Chart.js + Tiempo real) ─────────────────────────── */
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

/* ── Lib wrap (ApexCharts + ECharts) ─────────────────────────────── */
.lib-wrap {
  flex: 1;
  min-height: 0;
  width: 100%;
  overflow: hidden;
}

/* ── Tiempo real ──────────────────────────────────────────────────── */
.rt-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  margin-bottom: 2px;
}
.live-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 9px;
  color: #EF4444;
  font-weight: 700;
  letter-spacing: 0.1em;
  font-family: monospace;
}
.live-dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  background: #EF4444;
  animation: pulse 1s infinite;
}
@keyframes pulse {
  0%,100% { opacity:1; transform:scale(1); }
  50%      { opacity:0.4; transform:scale(0.8); }
}
.realtime-meta {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-shrink: 0;
  margin-bottom: 4px;
}
.rt-big   { font-size: 1.6rem; font-weight: 800; color: #fff; font-family: monospace; }
.rt-label { font-size: 10px; color: #555; }
.rt-trend { font-size: 10px; font-weight: 700; font-family: monospace; }
.rt-trend.up   { color: #10B981; }
.rt-trend.down { color: #EF4444; }

/* ── KPI Panel ───────────────────────────────────────────────────── */
.kpi-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}
.kpi-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 8px;
  background: #1a1a1a;
  border-radius: 5px;
  border-left: 3px solid #1e1e1e;
}
.kpi-item:has(.ok)   { border-left-color: #10B981; }
.kpi-item:has(.warn) { border-left-color: #F59E0B; }
.kpi-icon { font-size: 13px; flex-shrink: 0; }
.kpi-data { flex: 1; min-width: 0; }
.kpi-val  { font-size: 12px; font-weight: 800; color: #fff; font-family: monospace; }
.kpi-lbl  { font-size: 8px; color: #555; text-transform: uppercase; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.kpi-dot  { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
.kpi-dot.ok   { background: #10B981; }
.kpi-dot.warn { background: #F59E0B; }
</style>
