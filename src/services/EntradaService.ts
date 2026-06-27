const API_URL = "http://10.0.2.2/api_bodega/entradas";

export interface Entrada {
  producto_id: number;
  cantidad: number;
  proveedor: string;
  observacion: string;
  usuario: string;
}

export async function guardarEntrada(entrada: Entrada) {
  try {
    const response = await fetch(`${API_URL}/guardar.php`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(entrada),
    });

    return await response.json();
  } catch (error) {
    console.error(error);
  }
}

export async function listarEntradas() {
  try {
    const response = await fetch(`${API_URL}/listar.php`);

    const json = await response.json();

    return json.data;
  } catch (error) {
    console.error(error);
    return [];
  }
}