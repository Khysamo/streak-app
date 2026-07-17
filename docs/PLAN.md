# Streak — Plan de desarrollo

Este documento es el mapa completo del proyecto: qué vamos a construir, cómo va a verse, cómo funciona la gamificación y en qué orden lo hacemos. El [README](../README.md) es la vitrina; esto es el taller.

## 1. Principios de diseño

**Minimalismo con momentos de fiesta.** La app es tranquila el 95% del tiempo y celebra intensamente el 5% que importa.

### Reglas

1. **Una pantalla principal, un propósito:** al abrir la app ves tus hábitos de hoy y tu llama. Nada de dashboards con 12 métricas.
2. **Un solo color de acento:** naranja fuego (`#FF6B35` como punto de partida) reservado para la racha y las acciones principales. El resto: neutros (fondo blanco/negro, grises).
3. **Una tipografía:** una sans-serif redondeada y amigable (candidatas: Nunito, DM Sans). Jerarquía por peso y tamaño, no por fuentes distintas.
4. **La recompensa vive en el check-in:** al marcar un hábito → animación breve (300–500ms), vibración háptica, la llama reacciona. No hay confeti permanente ni popups de "¡nivel 7 desbloqueado!".
5. **Espacio en blanco generoso:** el descanso visual ES el diseño anti-sobreestímulo.
6. **Dark mode desde el día 1:** una app que se usa en la noche (último check del día) no puede quemarte los ojos.

### Qué tomamos de Duolingo (y qué no)

| Tomamos | Descartamos |
|---------|-------------|
| La racha como métrica central y visible | Ligas y tablas de posiciones globales |
| Aversión a la pérdida (notificación de racha en peligro) | Vidas/corazones que bloquean el uso |
| Protector de racha (streak freeze) | Moneda virtual y tienda |
| Celebración al completar (breve e intensa) | Animaciones largas que interrumpen |
| Notificaciones con personalidad y humor | Notificaciones spam multi-diarias |
| Rachas con amigos | Feed social infinito |

## 2. Mecánicas de gamificación

### La racha
- Cada hábito tiene su racha individual: días consecutivos cumplidos según su frecuencia.
- Hay una **racha global** (la llama grande): días consecutivos en los que completaste *todos* tus hábitos del día.
- Hitos: 7, 30, 100, 365 días → pantalla de celebración especial + compartible como imagen.

### El protector de racha
- Se gana 1 protector cada 7 días de racha global (máximo acumulable: 2).
- Si fallas un día y tienes protector, se consume automáticamente y la racha sobrevive.
- Al día siguiente la app te lo dice: "Ayer te salvó el protector. Hoy no hay red. 😬"

### Rachas compartidas (el diferenciador)
- Invitas a un amigo a un hábito compartido (ej: "Gym 💪").
- La racha compartida solo avanza si **ambos** cumplen ese día.
- Si tu amigo ya cumplió y tú no → te llega: "Marisol ya hizo su parte. La racha de ambos depende de ti. Sin presión."
- Cuando uno cumple, puede mandarle al otro un **mensaje burlón** de una lista curada (estilo Apple Watch):
  - "Vi que completaste tu hábito. Hasta yo estoy sorprendido."
  - "Día 15. ¿Quién eres y qué hiciste con mi amigo?"
  - "Completaste 'Leer 20 min'. Tu teléfono reporta 3 horas de TikTok. Interesante."
  - "Yo ya terminé lo mío. Tú sabrás. 🔥"

### Notificaciones con personalidad
- **1 recordatorio configurable por hábito** (no spam).
- **Alerta de racha en peligro** (~20:00 si faltan hábitos): "Tu racha de 23 días muere en 4 horas. Solo un dato."
- Tono: burlón pero nunca cruel. El usuario elige entre modo "amable" y modo "sin filtro" en onboarding.

## 3. Hábitos estándar

Catálogo inicial (activables en un tap, con icono y color ya definidos):

Ejercicio 💪 · Leer 📖 · Meditar 🧘 · Tomar agua 💧 · Dormir antes de las 11 🌙 · Caminar 🚶 · Escribir/journal ✍️ · Estudiar 📚 · Sin azúcar 🚫🍩 · Estirar 🤸

Hábitos personalizados: nombre + emoji/icono + color (de una paleta curada de 8, no un color picker infinito) + frecuencia (diario, X veces por semana, días específicos).

## 4. Modelo de datos (borrador)

```
users            (id, username, avatar_emoji, streak_freezes, created_at)
habit_templates  (id, name, icon, color, default_frequency)      ← los estándar
habits           (id, user_id, template_id?, name, icon, color,
                  frequency, reminder_time, is_shared, created_at)
check_ins        (id, habit_id, user_id, date, completed_at)
friendships      (user_id, friend_id, status: pending|accepted)
shared_habits    (id, habit_name, icon, created_by, invited_user, status)
nudges           (id, from_user, to_user, shared_habit_id, template_key, sent_at)
```

Las rachas se **calculan** a partir de `check_ins` (no se almacenan), para que nunca haya inconsistencias. Si el cálculo se vuelve lento con historiales largos, ahí optimizamos (cache/columna materializada) — no antes.

En las fases 2–3 todo esto vive **localmente** (AsyncStorage). En la fase 4 migra a Supabase con el mismo esquema.

## 5. Fases

> Cada fase = una rama (`fase-N-nombre`) + un PR a `main`. Objetivo doble: construir la app y construir un historial de GitHub que cuente una historia.

### Fase 0 — Fundaciones
Scaffold con `create-expo-app` (TypeScript), Expo Router, NativeWind, ESLint + Prettier, estructura de carpetas (`app/`, `components/`, `lib/`, `constants/`). **Aprendes:** anatomía de un proyecto Expo, en qué se parece y en qué no a Next.js.

### Fase 1 — Sistema de diseño
Tokens (colores, espaciado, tipografía) en código, componentes base (Button, Card, HabitRow, FlameIcon, Screen), pantallas estáticas con datos falsos: Hoy, Detalle de hábito, Perfil. **Aprendes:** componentes en React Native (View/Text/Pressable vs div/span/button), NativeWind.

### Fase 2 — Core de hábitos
Catálogo de estándar + creación de personalizados, check-in diario, persistencia con Zustand + AsyncStorage, editar/archivar hábitos. **Aprendes:** estado global, persistencia local, formularios en RN.

### Fase 3 — Rachas y gamificación
Cálculo de rachas (con tests — es el corazón de la app y tiene esquinas: zonas horarias, frecuencias semanales), protector de racha, hitos, animación de check-in con Reanimated + haptics. **Aprendes:** lógica de fechas bien testeada, animaciones nativas.

### Fase 4 — Backend y cuentas
Proyecto en Supabase, auth (Apple/Google + email), migración del esquema, sincronización local ↔ remoto. **Aprendes:** Postgres, Row Level Security, estrategias de sync.

### Fase 5 — Social
Búsqueda/invitación de amigos, rachas compartidas, mensajes burlones, vista de amigos. **Aprendes:** modelado de relaciones sociales, realtime, deep links para invitaciones.

### Fase 6 — Notificaciones
Recordatorios locales por hábito, alerta de racha en peligro, push remoto para nudges de amigos. **Aprendes:** notificaciones locales vs push, permisos en iOS/Android.

### Fase 7 — Pulido y release
Onboarding (3 pantallas máximo), revisión de dark mode, estados vacíos, íconos y splash, build con EAS → TestFlight. **Aprendes:** el proceso completo de publicar una app.

## 6. Definición de éxito

1. **Para la app:** tú y al menos un amigo la usan a diario por 30 días sin que se sienta una obligación.
2. **Para tu carrera:** un repo público con 8 PRs bien documentados, commits limpios y un README que cualquier reclutador entiende en 60 segundos.
