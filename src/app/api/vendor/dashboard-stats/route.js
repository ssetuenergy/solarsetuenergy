import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { QueryList } from "@/lib/model/queryList";
import { User } from "@/lib/model/user";

export async function GET() {
  try {
    await connectDB();
    const [queries, total, pending, accepted, rejected] = await Promise.all([
      QueryList.find().sort({ _id: -1 }).lean(),
      QueryList.countDocuments(),
      QueryList.countDocuments({ status: { $in: ["pending", null] } }),
      QueryList.countDocuments({ status: "accepted" }),
      QueryList.countDocuments({ status: "rejected" }),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        queries,
        stats: {
          total,
          pending,
          accepted,
          rejected,
        },
      },
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
