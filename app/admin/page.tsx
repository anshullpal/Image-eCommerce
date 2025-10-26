"use client";

import Link from "next/link";
import AdminProductForm from "../components/AdminProductForm";

export default function AdminPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>

        {/* New Navigation Links */}
        <div className="flex gap-4 mb-8">
          <Link href="/admin" className="btn btn-primary">
            Add New Product
          </Link>
          <Link href="/admin/products" className="btn btn-secondary">
            Manage Products
          </Link>
        </div>
        {/* End New Navigation Links */}

        <div className="card bg-base-200 shadow-xl p-6">
          <h2 className="text-2xl font-semibold mb-6">Create New Product</h2>
          <AdminProductForm />
        </div>
      </div>
    </div>
  );
}