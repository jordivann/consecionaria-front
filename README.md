<h1>📘 DOCUMENTACIÓN — CONCESIONARIA AUTOS </h1>

Estado actual: Home (Frontend) + lineamientos Backend

1️⃣ Stack y decisiones base
Frontend

React + TypeScript

Vite

CSS puro (sin Tailwind ni frameworks)

Arquitectura por componentes

Variables CSS centralizadas (variables.css)

Animaciones con IntersectionObserver (hook propio)

UX orientada a producto real, no demo

Backend (futuro)

Node.js

API REST

Base de datos aún a definir

El frontend ya está preparado para consumir datos reales

2️⃣ Estructura general del Home

El Home está compuesto por las siguientes secciones, en este orden:

Header (Navbar)

Hero Section

Nuestros Destacados

Vendé tu Auto (CTA)

Visitános

Footer (pendiente de refinamiento)

Cada sección es un componente independiente.

3️⃣ Header / Navbar
Funcionalidad

Navbar fijo

Desktop: links + CTA teléfono

Mobile: menú hamburguesa animado

Menú mobile con overlay y CTA integrado

Notas para backend

Links aún son placeholders

A futuro:

/vehiculos

/vender

/contacto

Teléfono debería venir desde configuración global (no hardcodeado)

4️⃣ Hero Section
Componentes

Fondo con imagen + overlay degradado

Título principal + subtítulo

CTA “Ver catálogo”

QuickSearch integrado

CTA “Ver catálogo”

Actualmente no redirige

Hace scroll a la sección Nuestros Destacados

Más adelante redireccionará a /vehiculos

5️⃣ QuickSearch (Buscador rápido)
Comportamiento actual

Formulario con:

Marca

Año mínimo

Precio máximo

Al enviar:

Redirige a una URL con query params

Ejemplo:

/vehiculos?brand=toyota&yearMin=2015&priceMax=5000000

Decisión técnica

✔ Uso de query params es correcto y deseable
✔ Permite:

compartir enlaces

refrescar página sin perder búsqueda

SEO futuro

Notas para backend

Endpoint recomendado:

GET /vehicles?brand=&yearMin=&priceMax=


El backend debe:

aceptar filtros opcionales

ignorar valores “todas” / null

validar rangos

El frontend no depende del backend para renderizar el Home

6️⃣ Nuestros Destacados (Sección clave)
🎯 Criterio de destacados (definido)

“Destacados por oportunidad”

Un vehículo es destacado si cumple al menos uno:

Precio competitivo

Financiación disponible

Alta demanda / alta rotación

Este criterio es conceptual, no se expone al usuario como regla.

Cantidad de vehículos (UX definida)
Dispositivo	Cantidad
Desktop	8
Tablet	6
Mobile	4

Esto se maneja en frontend con un hook responsive.

CTA de la sección

Botón: “Ver catálogo completo →”

Actualmente no redirecciona

Su función es cerrar visualmente la sección

En el futuro llevará a /vehiculos

7️⃣ Modelo de datos: Vehicle
TypeScript (frontend)
export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  year: number;
  km: number;
  fuel: "Nafta" | "Diesel" | "Hybrid" | "Electric";
  transmission: "Manual" | "Auto" | "CVT";
  price: number;
  image: string;
  category: "SUV" | "Truck" | "Sedan";

  /* flags de oportunidad */
  isFinanced?: boolean;
  isHotDeal?: boolean;
  isHighDemand?: boolean;
}

Notas para backend

Estos flags deberían venir del backend

No son excluyentes

Permiten:

curado manual

reglas automáticas

A futuro:

isFeatured puede ser calculado o persistido

8️⃣ Dataset actual (mock)

Se cargaron 16 vehículos

Los primeros 8 tienen flags de oportunidad

Los demás simulan catálogo general

Esto permite probar:

filtrado

destacados

UX realista

9️⃣ VehicleGrid (Grid de autos)
Comportamiento

Renderiza solo el límite según dispositivo

Usa IntersectionObserver para animar entrada

Skeleton loader consistente con la cantidad visible

Notas backend

A futuro:

endpoint /featured

o /vehicles?featured=true

El frontend ya está preparado para recibir arrays grandes

🔟 Cards de vehículos
Estado actual

Diseño sólido

Hover suave

Skeleton implementado

Animación de entrada con scroll

Pendiente (última etapa del Home)

Badges de oportunidad:

Financiación

Oportunidad

Alta demanda

Microcopy debajo del precio

Ajuste fino de jerarquía visual

1️⃣1️⃣ Vendé tu Auto (SellCarCTA)
Estado actual

CTA visual correcta

Mensaje claro

Comportamiento futuro

El botón abrirá un modal

Formulario esperado:

Marca

Modelo

Año

KM

Estado general

Email

Teléfono

Notas backend

Endpoint sugerido:

POST /sell-request


No requiere auth

Guardar lead + notificar agente

1️⃣2️⃣ Visitános
Estado

Correcto por ahora

Incluye:

Dirección

Teléfono

Email

Horarios

Mapa embebido (Google Maps)

Notas backend

Ideal mover estos datos a:

configuración general

tabla settings o similar

1️⃣3️⃣ Footer
Estado

Funcional pero pendiente de refinamiento

Falta:

alinearlo al mock

más contenido

jerarquía visual

Notas backend

Datos ideales:

redes

contacto

textos legales

copyright

1️⃣4️⃣ UX & Animaciones
Implementado

Scroll suave

Entrada progresiva de secciones

Nada “salta”

Skeleton consistente

Decisión clave

👉 Se priorizó performance perceptiva, no efectos exagerados.

1️⃣5️⃣ Qué NO se hizo a propósito

❌ No routing aún

❌ No lógica de negocio en frontend

❌ No dependencias pesadas

❌ No overengineering

Esto deja el proyecto listo para escalar sin reescribir.

🧭 Roadmap inmediato sugerido

Afinar badges en cards

Refinar footer

Crear página /vehiculos

Conectar backend

Modal de “Vender tu auto”

🧠 Nota final para backend

El frontend:

ya define criterios

ya define límites

ya define UX

ya define tipos

👉 El backend solo tiene que:

respetar el modelo

devolver datos limpios

aplicar filtros simples

No hay deuda técnica fuerte.