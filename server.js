const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ GET
app.get("/posts", async (req, res) => {
  try {
    const info = await pool.query(
      "SELECT current_database() as db, current_schema() as schema"
    );
    console.log("DB desde Node:", info.rows[0]);

    const result = await pool.query(
      "SELECT * FROM public.posts ORDER BY id DESC;"
    );
    res.json(result.rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({
      error: "Error al obtener posts",
      message: e.message,
      code: e.code,
    });
  }
});

// ✅ POST
app.post("/posts", async (req, res) => {
  try {
    const { titulo, url, descripcion } = req.body || {}; // evita crash si body viene vacío

    if (!titulo || !url || !descripcion) {
      return res.status(400).json({
        error: "Faltan campos: titulo, url, descripcion",
        bodyRecibido: req.body ?? null,
      });
    }

    const result = await pool.query(
      "INSERT INTO public.posts (titulo, img, descripcion, likes) VALUES ($1,$2,$3,$4) RETURNING *;",
      [titulo, url, descripcion, 0]
    );

    res.json(result.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({
      error: "Error al crear post",
      message: e.message,
      code: e.code,
    });
  }
});

// ✅ PUT (likes)
app.put("/posts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { likes } = req.body || {};

    const idNum = Number(id);
    const likesNum = Number(likes);

    if (!Number.isInteger(idNum) || Number.isNaN(likesNum)) {
      return res.status(400).json({ error: "id o likes inválidos" });
    }

    const result = await pool.query(
      "UPDATE public.posts SET likes = $1 WHERE id = $2 RETURNING *;",
      [likesNum, idNum]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Post no encontrado" });
    }

    res.json(result.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({
      error: "Error al actualizar likes",
      message: e.message,
      code: e.code,
    });
  }
});

// ✅ DELETE
app.delete("/posts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const idNum = Number(id);

    if (!Number.isInteger(idNum)) {
      return res.status(400).json({ error: "id inválido" });
    }

    const result = await pool.query(
      "DELETE FROM public.posts WHERE id = $1 RETURNING *;",
      [idNum]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Post no encontrado" });
    }

    res.json(result.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({
      error: "Error al eliminar post",
      message: e.message,
      code: e.code,
    });
  }
});

app.listen(3000, () => console.log("✅ Backend listo en http://localhost:3000"));
