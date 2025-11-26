# 🔐 Sistema de Autenticación Segura con MFA (Spring Boot + React)

Este proyecto implementa un sistema de autenticación robusto que incluye **Autenticación Multifactor (MFA)**. Utiliza una arquitectura separada (Backend y Frontend) para validar credenciales de usuario y enviar códigos de un solo uso (OTP) por correo electrónico para verificar la identidad.

El desarrollo sigue la especificación de **Conventional Commits** para el control de versiones.

## 🛠️ Stack Tecnológico

**Backend:**
* Java 17
* Spring Boot 3 (Security, JPA, Web, Mail)
* PostgreSQL (Persistencia de datos)
* Maven (Gestor de dependencias)

**Frontend:**
* React (Librería de UI)
* Node.js 18+
* Axios (Consumo de API)
* CSS/Bootstrap (Estilizado)

---

## 📋 Prerrequisitos

Antes de ejecutar el proyecto, asegúrate de tener instalado:
1.  **Java 17** o superior.
2.  **Node.js** v18 o superior.
3.  **PostgreSQL** ejecutándose localmente.

---

## ⚙️ Configuración del Entorno

### 1. Base de Datos
Crea una base de datos en tu PostgreSQL local (puedes usar pgAdmin o terminal):

```sql
CREATE DATABASE db_mfa_app;
