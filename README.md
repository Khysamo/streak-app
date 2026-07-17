# Streak 🔥

**Construye hábitos que duran. Compite con tus amigos. No rompas la racha.**

Streak es una app móvil de hábitos que combina un diseño minimalista (menos ruido, menos sobreestímulo) con la fórmula de gamificación que hace que Duolingo sea tan difícil de abandonar: rachas, aversión a la pérdida y presión social amistosa.

> 📍 **Estado:** en desarrollo — Fase 3 (rachas y gamificación)

## La idea

Las apps de hábitos fallan por dos razones opuestas: o son aburridas (una lista de checkboxes) o son un carnaval de badges, niveles y confeti que abruma. Streak apuesta por un punto medio:

- **Minimalista por defecto:** una pantalla limpia, tus hábitos del día, nada más.
- **Recompensa concentrada:** toda la dopamina se entrega en un solo momento — cuando marcas el hábito. Animación breve, vibración, la llama crece. Y ya.
- **Social con humor:** invita a un amigo a una racha compartida. Si él cumple y tú no, se entera. Y te lo va a recordar con los mensajes burlones que la app le sugiere (sí, como los del Apple Watch).

## Features

### MVP
- ✅ Hábitos estándar listos para activar (ejercicio, lectura, meditación, agua...)
- ✅ Hábitos personalizados con icono, color y frecuencia
- ✅ Check-in diario con celebración (animación + haptics)
- ✅ Rachas por hábito: racha actual, récord histórico e hitos (7, 30, 100, 365 días)
- ✅ Protector de racha: se gana con constancia, te salva un día fallado
- ✅ Recordatorios con personalidad ("Tu racha de 23 días está en peligro. Solo decimos.")

### Social
- 👥 Rachas compartidas: invita a un amigo, la racha solo avanza si ambos cumplen
- 😏 Felicitaciones burlonas: mensajes predefinidos para picar (con cariño) a tus amigos
- 🏆 Vista de amigos: quién viene cumpliendo y quién anda flojo

## Stack

| Capa | Tecnología | Por qué |
|------|-----------|---------|
| App | [Expo](https://expo.dev) (React Native + TypeScript) | Experiencia nativa iOS/Android con conocimientos de React |
| Navegación | Expo Router | Rutas basadas en archivos, como Next.js |
| Estilos | NativeWind | Tailwind para React Native |
| Estado local | Zustand + AsyncStorage | Simple, sin boilerplate |
| Backend | Supabase | Auth, Postgres y realtime para la parte social |
| Notificaciones | expo-notifications | Recordatorios y alertas de racha |

## Roadmap

Cada fase se desarrolla en su propia rama y se integra a `main` mediante un Pull Request.

- [x] **Fase 0 — Fundaciones:** scaffold de Expo, TypeScript, linting, estructura de carpetas
- [x] **Fase 1 — Sistema de diseño:** colores, tipografía, componentes base, pantallas estáticas
- [x] **Fase 2 — Core de hábitos:** CRUD de hábitos (estándar + personalizados), check-in diario, persistencia local
- [ ] **Fase 3 — Rachas y gamificación:** lógica de rachas, protector, hitos, animaciones de recompensa
- [ ] **Fase 4 — Backend y cuentas:** Supabase, auth, sincronización
- [ ] **Fase 5 — Social:** amigos, rachas compartidas, mensajes burlones
- [ ] **Fase 6 — Notificaciones:** recordatorios y alertas de racha en peligro
- [ ] **Fase 7 — Pulido y release:** onboarding, dark mode final, build con EAS

El plan detallado (diseño, modelo de datos, mecánicas) vive en [docs/PLAN.md](docs/PLAN.md).

## Desarrollo

```bash
# Próximamente, cuando exista el scaffold de Expo (Fase 0):
npm install
npx expo start
```

### Flujo de trabajo

1. Cada fase nace de una rama: `fase-N-nombre-corto`
2. Commits pequeños y descriptivos (`feat:`, `fix:`, `docs:`, `chore:`)
3. Al completar la fase → Pull Request a `main` con resumen de lo logrado
4. `main` siempre queda en estado funcional

---

Hecho con constancia por [Samuel](https://github.com/Khysamo) — que la racha nos acompañe 🔥
