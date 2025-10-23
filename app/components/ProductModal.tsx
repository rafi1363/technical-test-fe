// Lokasi: app/components/ProductModal.tsx
"use client";

import { Modal, Form, Input, InputNumber } from "antd";
import { useEffect } from "react";

/**
 * Mendefinisikan properti (props) yang diterima oleh komponen ProductModal.
 */
interface ProductModalProps {
  /** Mengontrol apakah modal sedang terbuka atau tertutup. */
  open: boolean;
  /** Menampilkan status loading pada tombol konfirmasi (OK), biasanya saat proses submit. */
  loading: boolean;
  /** Data awal untuk mengisi form. Jika ada, modal akan berada dalam mode 'edit'. Jika null, mode 'create'. */
  initialValues: any | null;
  /** Fungsi callback yang akan dipanggil saat pengguna menutup modal (klik tombol Batal atau ikon 'x'). */
  onCancel: () => void;
  /** Fungsi callback yang akan dipanggil saat form berhasil di-submit, membawa data dari form sebagai argumen. */
  onSubmit: (values: any) => void;
}

/**
 * Komponen modal reusable yang berisi form untuk membuat atau mengedit data produk.
 * Komponen ini bersifat 'controlled', artinya semua state dan aksi utamanya dikelola oleh komponen induk.
 * @param {ProductModalProps} props Properti untuk mengonfigurasi dan mengontrol modal.
 */
export const ProductModal = ({
  open,
  loading,
  initialValues,
  onCancel,
  onSubmit,
}: ProductModalProps) => {
  // Hook dari Ant Design untuk mendapatkan instance kontrol form.
  const [form] = Form.useForm();

  // Effect ini berjalan setiap kali `initialValues` berubah.
  // Tujuannya adalah untuk mengisi form secara otomatis saat mode 'edit',
  // atau mengosongkan form saat mode 'create'.
  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues);
    } else {
      form.resetFields();
    }
  }, [initialValues, form]);

  // Menentukan apakah modal sedang dalam mode 'edit' berdasarkan keberadaan `initialValues`.
  const isEditing = !!initialValues;

  return (
    <Modal
      title={isEditing ? "Edit Produk" : "Buat Produk Baru"}
      open={open}
      onCancel={onCancel}
      onOk={() => form.submit()} // Memicu `onFinish` pada Form saat tombol "OK" diklik.
      confirmLoading={loading}
      destroyOnClose // Properti ini memastikan semua state di dalam form (seperti validasi) di-reset saat modal ditutup.
    >
      {/* Form Ant Design. `onFinish` akan dipicu oleh `form.submit()` 
        dan akan menjalankan fungsi `onSubmit` yang diterima dari props.
      */}
      <Form form={form} layout="vertical" onFinish={onSubmit}>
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
  );
};
