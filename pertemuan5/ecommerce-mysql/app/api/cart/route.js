import { query } from "@/app/api/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
    const { product_id, quantity } = await req.json();

    await query(
        "INSERT INTO cart (product_id, quantity) VALUES (?, ?)",
        [product_id, quantity]
    );  

    return NextResponse.json({ message: "added to cart" });
}

export async function GET() {
    const rows = await query(
        "SELECT c.*, p.name, p.price FROM cart c JOIN products p ON c.product_id = p.id"
    );

    return NextResponse.json(rows);
}
