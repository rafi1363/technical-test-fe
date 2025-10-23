// Lokasi: app/api/product/route.ts
import axios from "axios";
import { NextResponse, NextRequest } from "next/server";
import { headers } from "next/headers";

// Definisikan URL dasar untuk API backend agar mudah dikelola.
const BASE_URL = "http://localhost:8001/api/web/v1/product";

/**
 * Menangani permintaan GET untuk mengambil detail satu produk.
 * Bertindak sebagai proxy antara frontend dan API backend.
 * @param {NextRequest} request - Objek request masuk dari Next.js, berisi URL dan query params.
 * @returns {Promise<NextResponse>} - Promise yang me-resolve menjadi data produk atau respons error.
 */
export async function GET(request: NextRequest) {
  // Ekstrak query parameter dari URL (misal: ?product_id=...).
  const searchParams = request.nextUrl.searchParams;
  // Ambil token otorisasi dari header permintaan.
  const authToken = headers().get("Authorization");

  try {
    // Teruskan permintaan ke API backend, sertakan query params dan token otorisasi.
    const response = await axios.get(BASE_URL, {
      params: searchParams,
      headers: { Authorization: authToken },
    });
    // Kembalikan data yang berhasil didapat dari backend ke frontend.
    return NextResponse.json(response.data);
  } catch (error) {
    // Jika terjadi error, catat di server dan kirim respons error ke frontend.
    console.error("API Proxy GET Error:", error);
    return NextResponse.json(
      { message: "Gagal mengambil detail produk" },
      { status: 500 }
    );
  }
}

/**
 * Menangani permintaan POST untuk membuat produk baru.
 * Bertindak sebagai proxy yang meneruskan data produk dari frontend ke API backend.
 * @param {NextRequest} request - Objek request masuk, berisi data produk di dalam body.
 * @returns {Promise<NextResponse>} - Promise yang me-resolve menjadi data produk yang baru dibuat atau respons error.
 */
export async function POST(request: NextRequest) {
  // Ambil token otorisasi dari header permintaan.
  const authToken = headers().get("Authorization");

  try {
    // Ekstrak body dari permintaan frontend.
    const body = await request.json();
    // Teruskan permintaan POST ke backend dengan body dan token otorisasi.
    const response = await axios.post(BASE_URL, body, {
      headers: { Authorization: authToken },
    });
    // Kembalikan data produk yang baru dibuat ke frontend.
    return NextResponse.json(response.data);
  } catch (error) {
    // Jika terjadi error, catat di server dan kirim respons error ke frontend.
    console.error("API Proxy POST Error:", error);
    return NextResponse.json(
      { message: "Gagal membuat produk" },
      { status: 500 }
    );
  }
}

/**
 * Menangani permintaan PUT untuk memperbarui produk yang sudah ada.
 * Bertindak sebagai proxy yang meneruskan data pembaruan dari frontend ke API backend.
 * @param {NextRequest} request - Objek request masuk, berisi ID produk di query params dan data pembaruan di body.
 * @returns {Promise<NextResponse>} - Promise yang me-resolve menjadi data produk yang telah diperbarui atau respons error.
 */
export async function PUT(request: NextRequest) {
  // Ekstrak query parameter dari URL (untuk mendapatkan product_id).
  const searchParams = request.nextUrl.searchParams;
  // Ambil token otorisasi dari header.
  const authToken = headers().get("Authorization");

  try {
    // Ekstrak body dari permintaan.
    const body = await request.json();
    // Teruskan permintaan PUT ke backend dengan body, query params, dan token.
    const response = await axios.put(BASE_URL, body, {
      params: searchParams,
      headers: { Authorization: authToken },
    });
    // Kembalikan data produk yang sudah diperbarui ke frontend.
    return NextResponse.json(response.data);
  } catch (error) {
    // Jika terjadi error, catat di server dan kirim respons error ke frontend.
    console.error("API Proxy PUT Error:", error);
    return NextResponse.json(
      { message: "Gagal mengedit produk" },
      { status: 500 }
    );
  }
}
