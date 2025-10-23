// Lokasi: app/products/page.tsx (Versi Clean Code)
"use client";

import { useAuth } from "@/app/context/AuthContext";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import axios from "axios";
import { Table, Spin, Alert, Input, Pagination, Button, Space } from "antd";
import { ProductModal } from "@/app/components/ProductModal";

/**
 * Mendefinisikan struktur data untuk sebuah produk.
 * Sebaiknya diletakkan di file terpisah (misal: `types/index.ts`) pada proyek yang lebih besar.
 */
interface Product {
  product_id: string;
  product_title: string;
  product_price: number;
  product_category?: string;
  product_description?: string;
}

/**
 * Custom hook untuk menunda pembaruan nilai (debounce).
 * Berguna untuk fitur pencarian agar tidak memanggil API pada setiap ketikan.
 * @param {string} value Nilai input saat ini.
 * @param {number} delay Waktu tunda dalam milidetik.
 * @returns {string} Nilai yang sudah di-debounce.
 */
function useDebounce(value: string, delay: number): string {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    // Membersihkan timeout pada setiap render ulang untuk me-reset timer.
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

/**
 * Komponen Halaman Utama Dashboard Produk.
 * Bertanggung jawab untuk menampilkan daftar produk, menangani pencarian,
 * pagination, dan membuka modal untuk fungsionalitas create/edit.
 */
export default function ProductsPage() {
  // --- Hooks untuk Autentikasi & Navigasi ---
  const { user, getToken } = useAuth();
  const router = useRouter();

  // --- States untuk Data & UI ---
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0); // Pemicu untuk refresh data

  // --- States untuk Fungsionalitas Tabel ---
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });
  const [inputValue, setInputValue] = useState("");
  const debouncedSearchTerm = useDebounce(inputValue, 300);

  // --- States untuk Modal ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Effect untuk proteksi halaman: Arahkan ke /login jika pengguna tidak terautentikasi.
  useEffect(() => {
    if (!user) router.push("/login");
  }, [user, router]);

  // Effect untuk pengambilan data: Berjalan saat halaman, pencarian, atau refreshKey berubah.
  useEffect(() => {
    if (!user) return; // Mencegah fetch data jika user tidak ada

    const fetchProducts = async () => {
      setLoading(true);
      try {
        const token = await getToken();
        const response = await axios.get("/api/products", {
          params: {
            page: pagination.page,
            limit: pagination.limit,
            search: debouncedSearchTerm,
          },
          headers: { Authorization: token },
        });
        if (response.data?.is_success) {
          setProducts(response.data.data);
          setPagination((prev) => ({
            ...prev,
            total: response.data.pagination?.total || 0,
          }));
          setError(null);
        } else {
          throw new Error(response.data?.data || "Gagal memuat data.");
        }
      } catch (err: any) {
        setError(err.message || "Terjadi kesalahan.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [pagination.page, debouncedSearchTerm, refreshKey, user, getToken]);

  // --- Handlers untuk Aksi Pengguna ---
  const handleCreate = () => {
    setEditingProduct(null); // Set ke null untuk menandakan mode 'create'
    setIsModalOpen(true);
  };

  const handleEdit = (record: Product) => {
    setEditingProduct(record); // Set dengan data produk untuk mode 'edit'
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (values: any) => {
    setIsSubmitting(true);
    try {
      const token = await getToken();
      if (editingProduct) {
        await axios.put(
          `/api/product?product_id=${editingProduct.product_id}`,
          values,
          { headers: { Authorization: token } }
        );
      } else {
        await axios.post("/api/product", values, {
          headers: { Authorization: token },
        });
      }
      setIsModalOpen(false);
      setRefreshKey((k) => k + 1); // Memicu `useEffect` untuk mengambil data ulang
    } catch (error) {
      console.error("Gagal menyimpan produk:", error);
      setError("Gagal menyimpan produk. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Konfigurasi kolom untuk komponen Ant Design Table.
  const columns = [
    { title: "Nama Produk", dataIndex: "product_title", key: "product_title" },
    {
      title: "Harga",
      dataIndex: "product_price",
      key: "product_price",
      render: (price: number) => `Rp ${price.toLocaleString("id-ID")}`,
    },
    {
      title: "Kategori",
      dataIndex: "product_category",
      key: "product_category",
    },
    {
      title: "Deskripsi",
      dataIndex: "product_description",
      key: "product_description",
      render: (text: string) =>
        text && text.length > 50 ? `${text.substring(0, 50)}...` : text,
    },
    {
      title: "Aksi",
      key: "action",
      render: (_: any, record: Product) => (
        <Space size="middle">
          <Button onClick={() => handleEdit(record)}>Edit</Button>
          <Button danger>Delete</Button>
        </Space>
      ),
    },
  ];

  // --- Render Logic ---
  if (!user) return <Spin tip="Mengarahkan..." fullscreen />;
  if (error && !loading)
    return <Alert message="Error" description={error} type="error" showIcon />;

  return (
    <div style={{ padding: "24px" }}>
      <header
        style={{
          marginBottom: "16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Manajemen Produk</h1>
        <Button type-="primary" onClick={handleCreate}>
          Buat Produk
        </Button>
      </header>

      <Input
        placeholder="Cari produk berdasarkan nama, kategori, atau deskripsi..."
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
          setPagination((prev) => ({ ...prev, page: 1 })); // Reset ke halaman 1 saat mencari
        }}
        style={{ marginBottom: "16px" }}
      />

      <Table
        columns={columns}
        dataSource={products}
        rowKey="product_id"
        loading={loading}
        pagination={false} // Pagination dikontrol secara manual di bawah tabel
      />

      <Pagination
        current={pagination.page}
        pageSize={pagination.limit}
        total={pagination.total}
        onChange={(page) => setPagination((prev) => ({ ...prev, page }))}
        style={{ marginTop: "16px", textAlign: "right" }}
        showSizeChanger={false}
      />

      {/* Komponen Modal yang sudah dipisah. Logikanya dikontrol oleh state di halaman ini. */}
      <ProductModal
        open={isModalOpen}
        loading={isSubmitting}
        initialValues={editingProduct}
        onCancel={() => setIsModalOpen(false)}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
}
