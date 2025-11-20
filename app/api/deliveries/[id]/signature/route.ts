import { NextResponse } from "next/server"

// POST /api/deliveries/:id/signature - Save electronic signature
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()

    const { signature_data, signed_by } = body

    if (!signature_data || !signed_by) {
      return NextResponse.json({ success: false, message: "Missing signature data or signer name" }, { status: 400 })
    }

    // TODO: Save signature image to storage (e.g., Vercel Blob)
    // const signatureUrl = await uploadToBlob(signature_data)

    // TODO: Update delivery record with signature
    // await db.update('deliveries', id, {
    //   signature_url: signatureUrl,
    //   signed_by,
    //   signed_at: new Date(),
    //   status: 'delivered',
    //   completed_at: new Date()
    // })

    return NextResponse.json({
      success: true,
      data: {
        id,
        signed_by,
        signed_at: new Date().toISOString(),
      },
      message: "Signature saved successfully",
    })
  } catch (error) {
    console.error("[v0] Error saving signature:", error)
    return NextResponse.json({ success: false, message: "Failed to save signature" }, { status: 500 })
  }
}
