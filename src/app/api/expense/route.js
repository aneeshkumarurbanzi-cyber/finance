import db from "../../../lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT * FROM expense ORDER BY id DESC"
    );

    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    const body = await req.json();

    const {
      description,
      category,
      payment,
      amount,
      date,
    } = body;

    await db.query(
      `
      INSERT INTO expense
      (description,category,payment,amount,date)
      VALUES (?,?,?,?,?)
      `,
      [
        description,
        category,
        payment,
        amount,
        date,
      ]
    );

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}