# Like Me – Parte II

La aplicación permite crear, listar, actualizar y eliminar posts utilizando una API REST.



## 📁 Estructura del proyecto

prueba_m16/
│── server.js
│── db.js
│── package.json
│── README.md


---

## ⚙️ Configuración de la base de datos

En PostgreSQL se utiliza la base de datos **likeme** con la siguiente tabla:

```sql
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(25),
  img VARCHAR(1000),
  descripcion VARCHAR(255),
  likes INT
);
🔧 Instalación y ejecución
Clonar el repositorio:

git clone https://github.com/sebazuniga1981/M_16_Like-Me-Parte-I-.git
Entrar al proyecto:

cd prueba_m16
Instalar dependencias:

npm install
Configurar conexión a PostgreSQL en db.js:

const pool = new Pool({
  host: "127.0.0.1",
  user: "postgres",
  password: "123456",
  database: "likeme",
  port: 5433
});
Levantar el servidor:

node server.js
Servidor disponible en:

http://localhost:3000
🔗 Endpoints disponibles
▶️ Obtener posts
GET /posts

➕ Crear post
POST /posts

{
  "titulo": "Post de prueba",
  "url": "https://picsum.photos/200",
  "descripcion": "Descripción del post"
}
❤️ Actualizar likes
PUT /posts/:id

{
  "likes": 10
}
❌ Eliminar post
DELETE /posts/:id

🛡️ Manejo de errores
La aplicación implementa manejo de errores mediante bloques try/catch, retornando códigos HTTP adecuados y mensajes claros en caso de error.