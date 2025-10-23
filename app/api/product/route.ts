// Lokasi: app/api/product/route.ts
import axios from "axios";
import { NextResponse, NextRequest } from "next/server";
import { headers } from "next/headers";

const BASE_URL = "http://localhost:8001/api/web/v1/product";

// --- Fungsi untuk GET (Mengambil detail satu produk) ---
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const authToken = headers().get("Authorization");
  try {
    const response = await axios.get(BASE_URL, {
      params: searchParams,
      headers: { Authorization: authToken },
    });
    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.json(
      { message: "Gagal mengambil detail produk" },
      { status: 500 }
    );
  }
}

// --- Fungsi untuk POST (Membuat produk baru) ---
export async function POST(request: NextRequest) {
  const authToken = headers().get("Authorization");
  try {
    const body = await request.json(); // Mengambil data dari body request
    const response = await axios.post(BASE_URL, body, {
      headers: { Authorization: authToken },
    });
    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.json(
      { message: "Gagal membuat produk" },
      { status: 500 }
    );
  }
}

// --- Fungsi untuk PUT (Mengedit produk) ---
export async function PUT(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const authToken = headers().get("Authorization");
  try {
    const body = await request.json();
    const response = await axios.put(BASE_URL, body, {
      params: searchParams,
      headers: { Authorization: authToken },
    });
    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.json(
      { message: "Gagal mengedit produk" },
      { status: 500 }
    );
  }
}
