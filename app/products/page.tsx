// Lokasi: app/products/page.tsx
"use client"; // Wajib ada untuk menggunakan hooks seperti useState dan useEffect

import { useAuth } from "@/app/context/AuthContext"; // <-- 1. Import useAuth
import { useRouter } from "next/navigation"; // <-- 2. Import useRouter
import { useState, useEffect } from "react";
import axios from "axios";
import {
  Table,
  Spin,
  Alert,
  Input,
  Pagination,
  Button,
  Modal,
  Form,
  InputNumber,
  Space,
} from "antd"; // Import komponen yang kita butuhkan

// Mendefinisikan struktur data produk sesuai PDF [cite: 35-43]
interface Product {
  product_id: string;
  product_title: string;
  product_price: number;
  product_category?: string;
  product_description?: string;
}

// Ini adalah komponen halaman utama kita
export default function ProductsPage() {
  const { user, getToken } = useAuth(); // <-- 3. Ambil user dan fungsi getToken
  const router = useRouter(); // <-- 4. Inisialisasi router

  // State untuk menyimpan daftar produk dari API
  const [products, setProducts] = useState<Product[]>([]);
  // State untuk menampilkan loading saat data diambil
  const [loading, setLoading] = useState(true);
  // State untuk menyimpan pesan error jika terjadi kesalahan
  const [error, setError] = useState<string | null>(null);

  const [form] = Form.useForm(); // Hook dari Antd untuk mengontrol form
  const [isModalOpen, setIsModalOpen] = useState(false); // Untuk buka/tutup modal
  const [editingProduct, setEditingProduct] = useState<Product | null>(null); // Untuk tahu kita sedang edit atau buat baru
  const [isSubmitting, setIsSubmitting] = useState(false); // State loading untuk tombol di modal
  const [refreshKey, setRefreshKey] = useState(0);

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });
  const [inputValue, setInputValue] = useState(""); // Untuk input langsung
  const debouncedSearchTerm = useDebounce(inputValue, 300); // Nilai yang di-debounce

  function useDebounce(value: string, delay: number) {
    const [debouncedValue, setDebouncedValue] = useState(value);
    useEffect(() => {
      const handler = setTimeout(() => {
        setDebouncedValue(value);
      }, delay);
      return () => {
        clearTimeout(handler);
      };
    }, [value, delay]);
    return debouncedValue;
  }

  const handleCreate = () => {
    setEditingProduct(null); // Tidak ada produk yang diedit (mode create)
    form.resetFields(); // Kosongkan form
    setIsModalOpen(true); // Buka modal
  };

  const handleEdit = (record: Product) => {
    setEditingProduct(record); // Simpan data produk yang akan diedit
    form.setFieldsValue(record); // Isi form dengan data produk
    setIsModalOpen(true); // Buka modal
  };

  const handleCancel = () => {
    setIsModalOpen(false); // Tutup modal
  };

  const handleFormSubmit = async (values: any) => {
    setIsSubmitting(true);
    const token = await getToken();
    try {
      if (editingProduct) {
        // Mode Edit: Panggil API PUT
        await axios.put(
          `/api/product?product_id=${editingProduct.product_id}`,
          values,
          { headers: { Authorization: token } }
        );
      } else {
        // Mode Create: Panggil API POST
        await axios.post("/api/product", values, {
          headers: { Authorization: token },
        });
      }

      setIsModalOpen(false); // Tutup modal

      setRefreshKey((oldKey) => oldKey + 1);
    } catch (error) {
      console.error("Gagal menyimpan produk:", error);
      // Di sini Anda bisa menampilkan notifikasi error dengan Antd
    } finally {
      setIsSubmitting(false);
    }
  };

  // useEffect akan berjalan otomatis saat komponen pertama kali ditampilkan
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const token = await getToken();

        // Kirim parameter page dan search ke API proxy kita
        const response = await axios.get("/api/products", {
          params: {
            page: pagination.page,
            limit: pagination.limit,
            search: debouncedSearchTerm,
          },
          headers: { Authorization: token },
        });

        if (response.data && response.data.is_success) {
          setProducts(response.data.data);
          setPagination((prev) => ({
            ...prev,
            // Pastikan pagination tidak null sebelum diakses
            total: response.data.pagination
              ? response.data.pagination.total
              : 0,
          }));
          setError(null);
        } else {
          // Jika API call tidak sukses (misal: token tidak valid atau error lainnya)
          throw new Error(response.data.data || "Gagal memuat data produk.");
        }
      } catch (err) {
        console.error("Gagal mengambil data:", err);
        setError("Gagal memuat data. Silakan coba lagi nanti.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [pagination.page, debouncedSearchTerm, refreshKey]);

  useEffect(() => {
    // Jika loading user sudah selesai dan ternyata user tidak ada (belum login)
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);
  if (!user) {
    return <Spin tip="Mengarahkan..." fullscreen />;
  }

  // Mendefinisikan kolom-kolom untuk tabel Antd [cite: 57]
  const columns = [
    {
      title: "Nama Produk",
      dataIndex: "product_title",
      key: "product_title",
    },
    {
      title: "Harga",
      dataIndex: "product_price",
      key: "product_price",
      render: (price: number) => `Rp ${price.toLocaleString("id-ID")}`, // Format harga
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

  // Tampilan
  if (loading) {
    return <Spin tip="Memuat data..." size="large" fullscreen />;
  }

  if (error) {
    return <Alert message="Error" description={error} type="error" showIcon />;
  }

  return (
    <div style={{ padding: "24px" }}>
      <div
        style={{
          marginBottom: "16px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <h1>Manajemen Produk</h1>
        <div
          style={{
            marginBottom: "16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Button type="primary" onClick={handleCreate}>
            Buat Produk
          </Button>
        </div>
      </div>

      {/* Search Box BARU */}
      <Input
        placeholder="Cari produk..."
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
          setPagination((prev) => ({ ...prev, page: 1 }));
        }}
        style={{ marginBottom: "16px" }}
      />

      {/* Tabel masih sama */}
      <Table
        columns={columns}
        dataSource={products}
        rowKey="product_id"
        loading={loading}
        pagination={false} // <-- Kita akan pakai pagination custom kita sendiri
      />

      {/* Pagination BARU */}
      <Pagination
        current={pagination.page}
        pageSize={pagination.limit}
        total={pagination.total}
        onChange={(page) => {
          setPagination((prev) => ({ ...prev, page }));
        }}
        style={{ marginTop: "16px", textAlign: "right" }}
        showSizeChanger={false}
      />
      <Modal
        title={editingProduct ? "Edit Produk" : "Buat Produk Baru"}
        open={isModalOpen}
        onCancel={handleCancel}
        onOk={() => form.submit()} // Panggil submit form saat OK diklik
        confirmLoading={isSubmitting} // Tampilkan loading di tombol OK
      >
        <Form form={form} layout="vertical" onFinish={handleFormSubmit}>
          <Form.Item
            name="product_title"
            label="Nama Produk"
            rules={[
              { required: true, message: "Nama produk tidak boleh kosong!" },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="product_price"
            label="Harga"
            rules={[{ required: true, message: "Harga tidak boleh kosong!" }]}
          >
            <InputNumber style={{ width: "100%" }} prefix="Rp" />
          </Form.Item>
          <Form.Item name="product_category" label="Kategori">
            <Input />
          </Form.Item>
          <Form.Item name="product_description" label="Deskripsi">
            <Input.TextArea rows={4} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
