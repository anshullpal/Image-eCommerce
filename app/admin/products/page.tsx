"use client";

import { useEffect, useState } from "react";
import { IProduct } from "@/models/Product";
import { apiClient } from "@/lib/api-client";
import { Loader2, Trash2 } from "lucide-react";
import { useNotification } from "@/app/components/Notification";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const { showNotification } = useNotification();

  // Function to fetch products
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const data = await apiClient.getProducts();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
      showNotification("Failed to load products.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Function to handle deletion
  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete the product: ${name}?`)) {
      return;
    }

    setDeletingId(id);
    try {
      await apiClient.deleteProduct(id);
      showNotification(`Product "${name}" deleted successfully.`, "success");
      // Remove the deleted product from the local state
      setProducts((prev) => prev.filter((p) => p._id?.toString() !== id));
    } catch (error) {
      console.error("Error deleting product:", error);
      showNotification("Failed to delete product.", "error");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex justify-center items-center">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Manage Products</h1>

      {products.length === 0 ? (
        <div className="text-center py-12 text-base-content/70">
          No products found. Add one via the Admin Dashboard link.
        </div>
      ) : (
        <div className="space-y-4">
          {products.map((product) => (
            <div
              key={product._id?.toString()}
              className="flex items-center justify-between bg-base-100 p-4 rounded-lg shadow-md"
            >
              <span className="text-lg font-semibold">{product.name}</span>
              <button
                className="btn btn-error btn-sm gap-2"
                onClick={() =>
                  product._id && handleDelete(product._id.toString(), product.name)
                }
                disabled={deletingId === product._id?.toString()}
              >
                {deletingId === product._id?.toString() ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}