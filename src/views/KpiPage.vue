<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button color="primary"></ion-menu-button>
        </ion-buttons>
        <ion-title>🎯 KPIs</ion-title>
      </ion-toolbar>
    </ion-header>


    <ion-content :fullscreen="true" class="ion-padding">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">🎯 KPIs</ion-title>
        </ion-toolbar>
      </ion-header>


      <h1 class="ion-padding">🚀 KPIs de Negocio</h1>
      <ion-accordion-group expand="inset" :multiple="true">
        <ion-accordion v-for="item in smartGoals" :key="item.id" :value="item.id.toString()">
          <ion-item slot="header">
            <ion-label>{{ item.id }}. {{ item.title }}</ion-label>
          </ion-item>
          <div class="ion-padding" slot="content">
            <p>{{ item.description }}</p>
            <ion-list :inset="true">
              <ion-item v-for="(element, index) in item.smart" :key="index">
                <ion-label><b>{{ element.letter }}</b> → {{ element.content }}</ion-label>
              </ion-item>
            </ion-list>
          </div>
        </ion-accordion>
      </ion-accordion-group>
      <br>
      <h1 class="ion-padding">📈 KPIs Técnicos</h1>
      <ion-accordion-group expand="inset" :multiple="true">
        <ion-accordion v-for="item in techGoals" :key="item.id" :value="item.id.toString()">
          <ion-item slot="header">
            <ion-label>{{ item.id }}. {{ item.title }}</ion-label>
          </ion-item>
          <div class="ion-padding" slot="content">
            <p>{{ item.description }}</p>
            <ion-list :inset="true">
              <ion-item v-for="(element, index) in item.smart" :key="index">
                <ion-label><b>{{ element.letter }}</b> → {{ element.content }}</ion-label>
              </ion-item>
            </ion-list>
          </div>
        </ion-accordion>
      </ion-accordion-group>
    </ion-content>
  </ion-page>
</template>


<script setup lang="ts">
import { IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar, IonAccordionGroup, IonAccordion, IonItem, IonLabel, IonList } from '@ionic/vue';
import { ref } from 'vue';


// Definición de la estructura de datos para un objetivo SMART
interface SmartElement {
  letter: string;
  content: string;
}


interface SmartGoal {
  id: number;
  title: string;
  description: string;
  smart: SmartElement[];
}


// Array de objetivos SMART
const smartGoals = ref<SmartGoal[]>([
  {
    id: 1,
    title: "Crecimiento de usuarios activos",
    description: "Aumentar los usuarios activos mensuales (MAU) en un 50% (de 2,000 a 3,000) en los próximos 3 meses mediante campañas de captación en comunidades agrícolas y referidos.",
    smart: [
      { letter: "S", content: "Aumentar los usuarios activos mensuales en un 50%" },
      { letter: "M", content: "50% (de 2,000 a 3,000)" },
      { letter: "A", content: "mediante campañas de captación y referidos" },
      { letter: "R", content: "crecer la base de usuarios de la plataforma." },
      { letter: "T", content: "en 3 meses" }
    ]
  },
  {
    id: 2,
    title: "Incremento de ingresos por suscripciones premium",
    description: "Aumentar los ingresos en un 25% (de 10,000€ a 12,500€) en 6 meses ofreciendo funciones premium (analytics de cultivos, visibilidad destacada).",
    smart: [
      { letter: "S", content: "Aumentar ingresos por suscripción en un 25%" },
      { letter: "M", content: "de 10,000€ a 12,500€" },
      { letter: "A", content: "lanzando funciones premium para agricultores" },
      { letter: "R", content: "monetización de la plataforma" },
      { letter: "T", content: "en 6 meses" }
    ]
  },
  {
    id: 3,
    title: "Aumento de publicaciones de usuarios",
    description: "Incrementar el número de publicaciones diarias en un 40% (de 500 a 700) en 2 meses incentivando contenido con retos agrícolas y recompensas.",
    smart: [
      { letter: "S", content: "Aumentar publicaciones diarias en un 40%" },
      { letter: "M", content: "de 500 a 700 publicaciones" },
      { letter: "A", content: "mediante retos y recompensas" },
      { letter: "R", content: "mejorar la actividad dentro de la red" },
      { letter: "T", content: "en 2 meses" }
    ]
  },
  {
    id: 4,
    title: "Generación de alianzas estratégicas",
    description: "Crear 8 alianzas con cooperativas agrícolas y marcas del sector en 12 meses para aumentar la visibilidad y adquisición de usuarios.",
    smart: [
      { letter: "S", content: "Crear alianzas estratégicas" },
      { letter: "M", content: "8 alianzas" },
      { letter: "A", content: "colaborando con cooperativas y marcas agrícolas" },
      { letter: "R", content: "aumentar visibilidad y captación" },
      { letter: "T", content: "en 12 meses" }
    ]
  },
  {
    id: 5,
    title: "Incremento de leads comerciales",
    description: "Aumentar los leads cualificados (agricultores interesados en productos/servicios) de 200 a 1,500 en 4 meses mediante contenido educativo y marketplace.",
    smart: [
      { letter: "S", content: "Aumentar leads cualificados" },
      { letter: "M", content: "de 200 a 1,500" },
      { letter: "A", content: "con contenido educativo y funcionalidades de marketplace" },
      { letter: "R", content: "impulsar oportunidades de negocio" },
      { letter: "T", content: "en 4 meses" }
    ]
  }
]);

const techGoals = ref<SmartGoal[]>([
  {
    id: 1,
    title: "Mejora del engagement (interacción)",
    description: "Aumentar la tasa de engagement (likes, comentarios, compartidos) en un 30% en 3 meses mejorando el algoritmo de recomendación.",
    smart: [
      { letter: "S", content: "Aumentar engagement en un 30%" },
      { letter: "M", content: "+30% en interacciones" },
      { letter: "A", content: "optimizando el algoritmo de contenido" },
      { letter: "R", content: "mejorar la retención de usuarios" },
      { letter: "T", content: "en 3 meses" }
    ]
  },
  {
    id: 2,
    title: "Reducción del churn (abandono)",
    description: "Reducir la tasa de abandono de usuarios en un 20% en 6 meses mediante mejoras en onboarding y notificaciones personalizadas.",
    smart: [
      { letter: "S", content: "Reducir churn en un 20%" },
      { letter: "M", content: "-20% tasa de abandono" },
      { letter: "A", content: "mejorando onboarding y notificaciones" },
      { letter: "R", content: "aumentar la retención de usuarios" },
      { letter: "T", content: "en 6 meses" }
    ]
  },
  {
    id: 3,
    title: "Mejora del tiempo de carga",
    description: "Reducir el tiempo de carga de la app en un 40% (de 5s a 3s) en 2 meses optimizando backend y contenido multimedia.",
    smart: [
      { letter: "S", content: "Reducir tiempo de carga en un 40%" },
      { letter: "M", content: "de 5s a 3s" },
      { letter: "A", content: "optimizando backend y multimedia" },
      { letter: "R", content: "mejorar la experiencia de usuario" },
      { letter: "T", content: "en 2 meses" }
    ]
  },
  {
    id: 4,
    title: "Incremento de retención diaria (DAU/MAU)",
    description: "Aumentar el ratio DAU/MAU del 20% al 35% en 4 meses mediante nuevas funcionalidades como stories de cultivos.",
    smart: [
      { letter: "S", content: "Aumentar ratio DAU/MAU" },
      { letter: "M", content: "de 20% a 35%" },
      { letter: "A", content: "añadiendo funcionalidades como stories" },
      { letter: "R", content: "incrementar el uso recurrente" },
      { letter: "T", content: "en 4 meses" }
    ]
  },
  {
    id: 5,
    title: "Optimización del sistema de recomendaciones",
    description: "Aumentar el CTR del contenido recomendado en un 25% en 3 meses mediante un sistema basado en IA.",
    smart: [
      { letter: "S", content: "Aumentar CTR en un 25%" },
      { letter: "M", content: "+25% en clics" },
      { letter: "A", content: "mejorando el sistema de recomendaciones con IA" },
      { letter: "R", content: "aumentar el consumo de contenido" },
      { letter: "T", content: "en 3 meses" }
    ]
  }
]);

</script>


<style scoped>


ion-accordion.accordion-collapsing ion-item[slot='header'],
ion-accordion.accordion-collapsed ion-item[slot='header'] {
  --background: var(--ion-color-light);
  --color: var(--ion-color-light-contrast);
}


ion-accordion.accordion-expanding ion-item[slot='header'],
ion-accordion.accordion-expanded ion-item[slot='header'] {
  --background: rgba(var(--ion-color-primary-rgb), 0.14);
  color: var(--ion-color-primary);
}


</style>
