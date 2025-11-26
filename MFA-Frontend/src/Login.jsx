import React, { useState } from "react";

// --- Componente de Registro ---
// Lo moví a este archivo para evitar errores de importación.

const registerStyles = {
  container: {
    maxWidth: 600,
    margin: "50px auto",
    padding: 30,
    backgroundColor: "rgba(255, 250, 223, 0.95)",
    border: "1px solid #e1d8b9",
    borderRadius: 8,
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#4a4a4a",
  },
  title: {
    textAlign: "center",
    marginBottom: 25,
    color: "#7a6600",
    fontSize: 28,
    fontWeight: 700,
  },
  label: {
    display: "block",
    marginBottom: 8,
    color: "#555",
    fontWeight: 600,
    fontSize: 14,
  },
  input: {
    width: "100%",
    padding: 12,
    marginTop: 4,
    marginBottom: 16,
    borderRadius: 6,
    border: "1.5px solid #d1c48f",
    fontSize: 16,
    backgroundColor: "#fffef7",
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    padding: 14,
    backgroundColor: "#e0b542",
    color: "#fff",
    fontWeight: 700,
    fontSize: 18,
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
  buttonHover: { backgroundColor: "#c79a32" },
  switchPanel: {
    marginTop: 20,
    color: "#7a6600",
    cursor: "pointer",
    fontWeight: 600,
    textDecoration: "underline",
    background: "none",
    border: "none",
    fontSize: 16,
  },
};

// Quité 'export default' porque ahora es un componente local
function Register({ onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    nombre: "",
    apellidos: "",
    email: "",
    password: "",
    passwordconfirm: "",
  });
  const [hoverRegister, setHoverRegister] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameRegex.test(formData.nombre) || !nameRegex.test(formData.apellidos)) {
      alert("El nombre y apellidos solo deben contener letras y espacios.");
      return;
    }

    if (!emailRegex.test(formData.email)) {
      alert("Ingresa un correo electrónico válido (ejemplo@dominio.com).");
      return;
    }

    if (formData.password !== formData.passwordconfirm) {
      alert("Las contraseñas no coinciden.");
      return;
    }

    try {
      const checkResponse = await fetch(
        `http://localhost:8080/api/auth/check-email?email=${encodeURIComponent(
          formData.email
        )}`
      );

      if (!checkResponse.ok) {
        const errorText = await checkResponse.text();
        alert(errorText || "El correo ya está registrado.");
        return;
      }
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.nombre,
          lastname: formData.apellidos,
          email: formData.email,
          password: formData.password,
        }),
      });

      if (response.ok) {
        alert("Usuario registrado correctamente. Ahora puedes iniciar sesión.");
        setFormData({
          nombre: "",
          apellidos: "",
          email: "",
          password: "",
          passwordconfirm: "",
        });
        // Llevamos al usuario al login
        onSwitchToLogin();
      } else {
        const errorText = await response.text();
        alert("Error al registrar: " + errorText);
      }
    } catch (error) {
      console.error("Error en el registro:", error);
      alert("No se pudo conectar con el servidor.");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={registerStyles.container}>
      <h2 style={registerStyles.title}>Registro</h2>

      {[
        { id: "nombre", label: "Nombre", type: "text", placeholder: "Tu nombre" },
        {
          id: "apellidos",
          label: "Apellidos",
          type: "text",
          placeholder: "Tus apellidos",
        },
        {
          id: "email",
          label: "Email",
          type: "email",
          placeholder: "ejemplo@correo.com",
        },
      ].map((field) => (
        <label key={field.id} style={registerStyles.label} htmlFor={field.id}>
          {field.label}:
          <input
            id={field.id}
            name={field.id}
            type={field.type}
            value={formData[field.id]}
            onChange={handleChange}
            required
            placeholder={field.placeholder}
            style={{
              ...registerStyles.input,
              ...(focusedField === field.id ? { borderColor: "#e0b542" } : {}),
            }}
            onFocus={() => setFocusedField(field.id)}
            onBlur={() => setFocusedField(null)}
          />
        </label>
      ))}

      <label style={registerStyles.label} htmlFor="password">
        Contraseña:
        <input
          id="password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          required
          style={{
            ...registerStyles.input,
            ...(focusedField === "password" ? { borderColor: "#e0b542" } : {}),
          }}
          onFocus={() => setFocusedField("password")}
          onBlur={() => setFocusedField(null)}
        />
      </label>

      <label style={registerStyles.label} htmlFor="passwordconfirm">
        Confirmar Contraseña:
        <input
          id="passwordconfirm"
          name="passwordconfirm"
          type="password"
          value={formData.passwordconfirm}
          onChange={handleChange}
          required
          style={{
            ...registerStyles.input,
            ...(focusedField === "passwordconfirm"
              ? { borderColor: "#e0b542" }
              : {}),
          }}
          onFocus={() => setFocusedField("passwordconfirm")}
          onBlur={() => setFocusedField(null)}
        />
      </label>

      <button
        type="submit"
        style={
          hoverRegister
            ? { ...registerStyles.button, ...registerStyles.buttonHover }
            : registerStyles.button
        }
        onMouseEnter={() => setHoverRegister(true)}
        onMouseLeave={() => setHoverRegister(false)}
      >
        Registrarse
      </button>

      <button
        type="button"
        style={registerStyles.switchPanel}
        onClick={onSwitchToLogin}
      >
        ¿Ya tienes cuenta? Inicia sesión aquí
      </button>
    </form>
  );
}

// --- Componente Principal de Login ---

export default function LoginConOTP({ onSuccess }) {
  const [step, setStep] = useState("credentials"); // credentials | otp | register
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Renombré 'styles' a 'loginStyles' para evitar conflictos con 'registerStyles'
  const loginStyles = {
    container: {
      maxWidth: 400,
      width: "92%",
      margin: "48px auto",
      padding: 16,
      border: "1px solid #ddd",
      borderRadius: 6,
      fontFamily: "system-ui, sans-serif",
    },
    title: { margin: 0, marginBottom: 16, fontSize: 20 },
    label: { display: "block", marginBottom: 6, fontSize: 14 },
    input: {
      width: "100%",
      padding: 10,
      border: "1px solid #ccc",
      borderRadius: 4,
      marginBottom: 12,
      boxSizing: "border-box",
    },
    button: {
      width: "100%",
      padding: 12,
      border: "none",
      borderRadius: 4,
      background: "#222",
      color: "#fff",
      fontWeight: 600,
      cursor: "pointer",
    },
    row: { display: "flex", gap: 8 },
    secondaryBtn: {
      flex: 1,
      padding: 12,
      border: "1px solid #ccc",
      borderRadius: 4,
      background: "#f6f6f6",
      cursor: "pointer",
    },
    linkBtn: {
      background: "none",
      border: "none",
      color: "#0a66c2",
      padding: 0,
      marginTop: 8,
      textDecoration: "underline",
      cursor: "pointer",
      fontSize: 14,
    },
    msg: { marginTop: 10, fontSize: 14 },
  };

  async function handleLogin(e) {
    e.preventDefault();
    if (!email || !password) {
      setMessage("Completa email y contraseña.");
      return;
    }
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const text = await res.text();
        setMessage(text || "Credenciales inválidas.");
        setLoading(false); // Detener carga en error
        return;
      }

      const send = await fetch("http://localhost:8080/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!send.ok) {
        setMessage(
          send.status === 404
            ? "El correo no está registrado."
            : "No se pudo enviar el código."
        );
        setLoading(false); // Detener carga en error
        return;
      }

      setMessage("Código enviado a tu correo. Revisa tu bandeja.");
      setStep("otp");
      setPassword("");
    } catch (e) {
      setMessage("Error de conexión.");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerify(e) {
    e.preventDefault();
    if (code.length !== 6) {
      setMessage("Escribe los 6 dígitos del código.");
      return;
    }
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("http://localhost:8080/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });

      if (!res.ok) {
        setMessage(
          res.status === 400
            ? "Código incorrecto o expirado."
            : res.status === 404
            ? "El correo no está registrado."
            : "No se pudo verificar."
        );
        setLoading(false); // Detener carga en error
        return;
      }

      const data = await res.json();
      setMessage(`✅ Bienvenido ${data.fullName || ""} (${data.email || email})`);
      setCode("");
      if (onSuccess) onSuccess(data);
    } catch (e) {
      setMessage("Error de conexión.");
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (!email) return;
    setLoading(true);
    setMessage("");
    try {
      const send = await fetch("http://localhost:8080/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!send.ok) {
        setMessage("No se pudo reenviar el código.");
      } else {
        setMessage("Nuevo código enviado.");
      }
    } catch (e) {
      setMessage("Error de conexión.");
    } finally {
      setLoading(false);
    }
  }

  if (step === "register") {
    // Ahora 'Register' está definido en este mismo archivo
    return <Register onSwitchToLogin={() => setStep("credentials")} />;
  }

  if (step === "credentials") {
    return (
      <form onSubmit={handleLogin} style={loginStyles.container}>
        <h2 style={loginStyles.title}>Iniciar sesión</h2>

        <label style={loginStyles.label} htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={loginStyles.input}
          placeholder="tucorreo@ejemplo.com"
          autoComplete="email"
          required
        />

        <label style={loginStyles.label} htmlFor="password">
          Contraseña
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={loginStyles.input}
          placeholder="•••••••"
          autoComplete="current-password"
          required
        />

        <button type="submit" style={loginStyles.button} disabled={loading}>
          {loading ? "Validando..." : "Continuar"}
        </button>

        <button
          type="button"
          style={loginStyles.linkBtn}
          onClick={() => setStep("register")}
        >
          Crear cuenta
        </button>

        {message && <div style={loginStyles.msg}>{message}</div>}
      </form>
    );
  }

  return (
    <form onSubmit={handleVerify} style={loginStyles.container}>
      <h2 style={loginStyles.title}>Verificación OTP</h2>

      <label style={loginStyles.label} htmlFor="otp">
        Código (6 dígitos)
      </label>
      <input
        id="otp"
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        maxLength={6}
        value={code}
        onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
        style={loginStyles.input}
        placeholder="000000"
        required
      />

      <button type="submit" style={loginStyles.button} disabled={loading}>
        {loading ? "Verificando..." : "Verificar"}
      </button>

      <div style={{ ...loginStyles.row, marginTop: 8 }}>
        <button
          type="button"
          style={loginStyles.secondaryBtn}
          onClick={handleResend}
          disabled={loading}
        >
          Reenviar código
        </button>
        <button
          type="button"
          style={loginStyles.secondaryBtn}
          onClick={() => {
            setStep("credentials");
            setMessage("");
            setCode("");
          }}
          disabled={loading}
        >
          Cambiar email
        </button>
      </div>

      {message && <div style={loginStyles.msg}>{message}</div>}
    </form>
  );
}