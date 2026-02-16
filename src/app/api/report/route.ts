import { NextResponse } from "next/server";

interface ReportData {
  title: string;
  details: string;
}

export async function POST(request: Request) {
  const data: ReportData = await request.json();
  console.log("📝 Report received:", data);

  // TODO: Save to a database (e.g., MongoDB, Prisma, etc.)
  // Example placeholder:
  // await db.report.create({ data });

  return NextResponse.json({
    success: true,
    message: "Report successfully received!",
  });
}
