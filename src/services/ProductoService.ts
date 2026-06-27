const API_URL = "http://10.0.2.2/api_bodega/productos";

export interface Producto {
  id?: number;
  codigo: string;
  nombre: string;
  descripcion: string;
  cantidad: number;
  ubicacion: string;
}

export async function listarProductos(): Promise<Producto[]> {
  try {
    const response = await fetch(`${API_URL}/listar.php`);

    const json = await response.json();

    return json.data;
  } catch (error) {
    console.error("Error al listar productos:", error);
    return [];
  }
}

export async function guardarProducto(producto: Producto) {
  try {
    const response = await fetch(`${API_URL}/guardar.php`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(producto),
    });

    return await response.json();
  } catch (error) {
    console.error(error);
  }
}
  export async function editarProducto(producto: Producto & { id: number }) {
  try {
    const response = await fetch(`${API_URL}/editar.php`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(producto),
    });

    return await response.json();
  } catch (error) {
    console.error("Error al editar producto:", error);
  }
}

export async function eliminarProducto(id: number) {
  try {
    const response = await fetch(`${API_URL}/eliminar.php`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    return await response.json();
  } catch (error) {
    console.error("Error al eliminar producto:", error);
  }
}