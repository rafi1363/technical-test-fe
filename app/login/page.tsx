// Lokasi: app/login/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";
import { Form, Input, Button, Card, Alert, Typography } from "antd";

const { Title } = Typography;

/**
 * Komponen Halaman Login.
 * Merender sebuah form yang memungkinkan pengguna untuk melakukan autentikasi
 * menggunakan email dan password. Menggunakan AuthContext untuk logika login
 * dan useRouter untuk navigasi setelah login berhasil.
 */
export default function LoginPage() {
  // Mengambil fungsi `login` dari AuthContext yang telah kita buat.
  const { login } = useAuth();
  // Hook dari Next.js untuk melakukan navigasi/redirect antar halaman secara programatik.
  const router = useRouter();
  // State untuk menyimpan dan menampilkan pesan error jika login gagal.
  const [error, setError] = useState("");
  // State untuk mengontrol status loading pada tombol submit.
  const [loading, setLoading] = useState(false);

  /**
   * Handler yang dieksekusi ketika form login berhasil di-submit (setelah validasi Antd).
   * @param {object} values - Objek yang berisi nilai dari field form, contoh: { email: "...", password: "..." }.
   */
  const onFinish = async (values: any) => {
    setLoading(true);
    setError(""); // Bersihkan error sebelumnya setiap kali mencoba login lagi
    try {
      // Panggil fungsi login dari context dengan data dari form.
      await login(values.email, values.password);
      // Jika berhasil, arahkan pengguna ke halaman utama dashboard.
      router.push("/products");
    } catch (err) {
      // Jika `login` gagal (promise reject), tangkap errornya.
      setError("Login gagal. Pastikan email dan password benar.");
      setLoading(false); // Matikan loading agar pengguna bisa mencoba lagi.
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#f0f2f5",
      }}
    >
      <Card style={{ width: 400, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <Title level={2}>Dashboard Login</Title>
        </div>

        {/* Tampilkan komponen Alert hanya jika state 'error' memiliki isi. */}
        {error && (
          <Alert
            message={error}
            type="error"
            showIcon
            style={{ marginBottom: 24 }}
          />
        )}

        {/* `onFinish` akan dipanggil secara otomatis oleh Ant Design Form 
            saat tombol dengan `htmlType="submit"` di dalam form ini diklik.
        */}
        <Form
          name="login"
          onFinish={onFinish}
          layout="vertical"
          requiredMark={false}
        >
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Silakan masukkan email Anda!" },
              { type: "email", message: "Format email tidak valid!" },
            ]}
          >
            <Input placeholder="contoh: test@example.com" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[
              { required: true, message: "Silakan masukkan password Anda!" },
            ]}
          >
            <Input.Password placeholder="******" />
          </Form.Item>

          <Form.Item>
            {/* Tombol akan menampilkan loading spinner saat `loading` bernilai true */}
            <Button type="primary" htmlType="submit" block loading={loading}>
              Login
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
