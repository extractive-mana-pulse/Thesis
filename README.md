# Development of a Mobile Application for Monitoring and Control of Vehicle Systems

**A Master of Science Thesis · Faculty of Information and Communication Engineering · 2025**

**Live site: [extractive-mana-pulse.github.io/Thesis](https://extractive-mana-pulse.github.io/Thesis/)**

---

Every passenger vehicle built after 1996 carries a legally mandated diagnostic port that exposes live engine data — RPM, speed, coolant temperature, fuel level, and more. Consumer-grade Bluetooth adapters based on the ELM327 microcontroller can read from this port for under $5. And yet most software built on top of them is slow and unreliable, not because the hardware demands it, but because the ELM327 ships with factory defaults optimized for compatibility, not speed.

This thesis is an engineering study of that gap.

---

## What the research found

The ELM327 stores its configuration in a Programmable Parameter (PP) table — a set of one-byte values in on-chip EEPROM. Four of those bytes govern behavior that has a direct, measurable impact on how quickly the adapter can poll vehicle sensor data. Changing them correctly, on the same $5 adapter, produces the following results on a Chevrolet Nexia 3 with a Delphi MT80 ECM running ISO 15765-4 CAN at 500 kbps:

| Metric | Factory defaults | After configuration | Change |
|---|---|---|---|
| UART overhead per sensor query | ~14.6 ms | ~3.7 ms | **−75%** |
| "No data" timeout | 800 ms | 200 ms | **−75%** |
| Connection setup time | 2–4 seconds | < 1 second | **> 50%** |
| CAN frame filtering | Software (300–400 frames/s evaluated) | Hardware (only ECM responses admitted) | **~100%** |
| Practical RPM update rate | ~1 Hz | ~3 Hz | **3×** |

These are not estimates — they follow from the baud rate ratio and the EEPROM values applied. The configuration is reproducible on any ISO 15765-4 CAN passenger vehicle.

---

## What was built

**A hardware adapter** — ELM327 v2.2 on a custom PCB with an MCP2551 CAN transceiver, L7805CV voltage regulator, resistive level-shifter, and HC-05 Bluetooth Classic module. The adapter plugs into the vehicle's SAE J1962 OBD-II port and presents as a standard serial device to the Android phone.

**A production-quality Android application** in Kotlin, built on MVVM architecture with Jetpack Compose for the UI and Kotlin Coroutines for the concurrent communication loop. Key design decisions:

- **Three-tier polling** — RPM, speed, and throttle at ~3 Hz; coolant temperature, engine load, and intake pressure at ~1 Hz; fuel level, intake air temperature, and oil temperature at ~0.3 Hz. Update rates reflect the actual rate of change of each parameter in normal driving, rather than polling everything at the same pace and wasting the shared time budget.
- **Sealed-class error model** — the OBD-II parser returns a Kotlin sealed class. Every call site is forced at compile time to handle `NO DATA`, `ERROR`, `UNABLE TO CONNECT`, and timeout explicitly. No silent failures.
- **MVI-inspired state** — a single immutable `VehicleData` state object flows through the ViewModel's `StateFlow`. Jetpack Compose re-renders only the composable functions that read a changed value, delivering smooth animation at the ~3 Hz high-tier update rate.

---

## Explore the thesis

The research is presented in four chapters:

- **Chapter I — Introduction:** why the OBD-II port is under-used, the research question, and the test platform.
- **Chapter II — Theoretical Background:** a unified treatment of CAN bus physics, the OBD-II standard, ELM327 architecture, Bluetooth Classic SPP, and Android MVVM — material usually scattered across half a dozen specialisms.
- **Chapter III — Implementation:** the hardware wiring, the four EEPROM changes and their measured effects, the Android architecture in detail, and a head-to-head comparison with the STN1110 replacement chip.
- **Chapter IV — Conclusion & Future Work:** evaluation against the research objectives, system limitations, and a structured roadmap for the five highest-value extensions (STN1110 hardware upgrade, cloud telemetry, AI-assisted fault diagnosis, predictive maintenance, fleet management).

---

## Test platform

All measurements were taken on a **Chevrolet Nexia 3** (Uz Auto Motors, Asaka), one of the most common passenger vehicles in Uzbekistan. The Delphi MT80 ECM responds in 80–120 ms per PID under normal load. The findings — the PP configuration, the AT command sequence, the parser formulas — apply identically to any vehicle using ISO 15765-4 CAN at 500 kbps, which covers the majority of modern passenger cars worldwide.

---

## Key references

- ELM Electronics. *ELM327 OBD to RS-232 Interpreter v2.2 Datasheet*, 2019.
- ISO 15765-4:2016 — *Diagnostic communication over CAN (DoCAN), Part 4: Emissions-related systems.*
- ISO 11898-2:2016 — *Controller Area Network (CAN), Part 2: High-speed medium access unit.*
- SAE J1979:2014 — *E/E Diagnostic Test Modes.*
- Google LLC. *Guide to app architecture.* Android Developers, 2024.

Full bibliography in [Chapter IV](chapter-4.html#references).

---

*Set in Cormorant Garamond and Source Serif 4. Built without frameworks — plain HTML, CSS, and JavaScript.*
