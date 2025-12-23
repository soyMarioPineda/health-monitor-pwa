---
# ❤️ ALEMA — Sistema de Monitoreo para Adultos Mayores

### Monitoreo continuo de Frecuencia Cardíaca y Saturación de Oxígeno con ESP32 + MAX30100

ALEMA es una aplicación web diseñada para monitorear en tiempo real la **frecuencia cardiaca (FC)** y la **oxigenación en sangre (SpO₂)** utilizando una pulsera inteligente basada en un **ESP32** y el sensor biométrico **MAX30100**.

El sistema está orientado al cuidado de adultos mayores, ofreciendo alertas automáticas, registro histórico y envío de notificaciones a contactos de emergencia.

---

## 📌 Características principales

### 🩺 **Monitoreo en tiempo real**

* Lecturas de **Frecuencia Cardíaca (bpm)**.
* Lecturas de **Saturación de Oxígeno (%SpO₂)**.
* Actualización instantánea desde la pulsera ESP32 vía WiFi/Firebase.

### 🚨 **Estados automáticos de salud**

La app clasifica automáticamente las lecturas en:

* **Normal**
* **Vigilancia**
* **Crítico**

Los rangos están basados en parámetros clínicos:

* FC normal: **60–100 bpm**
* SpO₂ normal: **≥95%**

### 📧 **Alertas a contactos de emergencia**

Cuando se detecta una condición anormal:

* FC < 50 o > 140 bpm
* SpO₂ < 90%

La aplicación envía automáticamente una **alerta por correo** a los contactos registrados.

### 📊 **Historial de 24 horas**

Incluye:

* Gráfica detallada de las últimas 24 h.
* Máximo, mínimo y promedio de FC.
* Registro detallado con fecha, FC y SpO₂.

### 👤 **Gestión de contactos de emergencia**

* Agregar contactos.
* Eliminar contactos.
* Visualizar correo y datos guardados.

---

## 🖥️ Capturas de la Interfaz

### 🔹 **Monitor en Tiempo Real**

Incluye estado, última actualización y lecturas actuales.

 <img width="334" height="727" alt="image" src="https://github.com/user-attachments/assets/42641ab8-a3a0-4e86-8924-687c8c02a379" />

---

### 🔹 **Contactos de Emergencia**

Permite añadir contactos que recibirán alertas automáticas.

 <img width="333" height="726" alt="image" src="https://github.com/user-attachments/assets/24c350c3-1f02-4966-b178-db1c39b6c013" />

---

### 🔹 **Historial de Lecturas (24h)**

Gráfica interactiva con zonas Normal, Vigilancia y Crítico.

<img width="332" height="725" alt="image" src="https://github.com/user-attachments/assets/04816e09-2c6c-4dbf-b411-7ac98199b878" />

---

## 🧩 Arquitectura del Proyecto

```
Pulsera ESP32 + MAX30100  →  Firebase Realtime Database →  PWA ALEMA  →  Alertas por Correo
```

* El **ESP32** envía lecturas usando WiFi.
* **Firebase** actúa como backend en tiempo real.
* La **PWA (React/Vite)** muestra los datos y gestiona estados.
* **Cloud Functions / backend serverless** envía alertas por email.

---

## 🔧 Tecnologías utilizadas

### Hardware

* ESP32 DevKit
* Sensor MAX30100 (FC + SpO₂)
* Batería LiPo y pulsera impresa

### Software / Frontend

* React + Vite
* TailwindCSS
* Chart.js / Recharts
* Firebase Hosting

### Backend

* Firebase Realtime Database
* Firebase Cloud Functions (notificaciones por correo)

---

## 📦 Instalación y uso (Frontend)

```bash
# Clonar repositorio
git clone https://github.com/tu-usuario/alema.git

cd alema

# Instalar dependencias
npm install

# Iniciar entorno de desarrollo
npm run dev
```

Configura tu archivo `.env` con tus credenciales de Firebase.

---

## 🤖 Firmware del ESP32 (Resumen)

El microcontrolador:

* Lee FC y SpO₂ desde el MAX30100
* Filtra ruido con algoritmos básicos
* Envía lecturas a Firebase cada X segundos

---

## 📄 Licencia

Este proyecto se distribuye bajo la licencia **MIT**.
Puedes usarlo, modificarlo y adaptarlo libremente.




