// Lokasi: app/api/products/route.ts
import axios from "axios";
import { NextResponse, NextRequest } from "next/server";
import { headers } from "next/headers";

/**
 * Menangani permintaan GET untuk mengambil daftar produk dengan fitur pencarian dan pagination.
 * Bertindak sebagai proxy antara frontend dan API backend.
 * @param {NextRequest} request - Objek request masuk dari Next.js, berisi URL dan query params.
 * @returns {Promise<NextResponse>} - Promise yang me-resolve menjadi daftar produk atau respons error.
 */
export async function GET(request: NextRequest) {
  try {
    // Ekstrak query parameter dari URL (misal: ?page=1&limit=10&search=kursi).
    const searchParams = request.nextUrl.searchParams;

    // Ambil daftar header dari permintaan masuk.
    const headersList = headers();
    // Ambil token otorisasi dari header.
    const authToken = headersList.get("Authorization");

    // Teruskan permintaan ke API backend, sertakan query params dan token otorisasi.
    const response = await axios.get(
      "http://localhost:8001/api/web/v1/products",
      {
        params: searchParams,
        headers: {
          Authorization: authToken,
        },
      }
    );

    // Kembalikan data yang berhasil didapat dari backend ke frontend.
    return NextResponse.json(response.data);
  } catch (error) {
    // Jika terjadi error, catat di server dan kirim respons error ke frontend.
    console.error("API Proxy GET (Products) Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
