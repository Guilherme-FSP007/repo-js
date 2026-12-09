* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f2f4f7;
  color: #202124;
}

.container {
  width: min(90%, 560px);
  margin: 50px auto;
  padding: 28px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.08);
}

h1 {
  margin-top: 0;
}

.subtitulo {
  color: #5f6368;
}

label {
  display: block;
  margin: 24px 0 8px;
  font-weight: bold;
}

.formulario {
  display: flex;
  gap: 8px;
}

input {
  flex: 1;
  padding: 12px;
  border: 1px solid #c8cdd3;
  border-radius: 6px;
  font-size: 16px;
}

button {
  padding: 12px 16px;
  border: 0;
  border-radius: 6px;
  background: #1769e0;
  color: #ffffff;
  font-weight: bold;
  cursor: pointer;
}

button:hover {
  background: #0d55bc;
}

.mensagem {
  min-height: 24px;
  color: #1769e0;
  font-weight: bold;
}
