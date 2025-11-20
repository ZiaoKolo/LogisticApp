import { NextResponse } from "next/server"

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { role, actif } = body

    // En production, mettre à jour l'utilisateur dans la base de données
    const updatedUser = {
      id: params.id,
      role,
      actif,
      dateModification: new Date().toISOString(),
    }

    return NextResponse.json({ user: updatedUser, success: true })
  } catch (error) {
    return NextResponse.json(
      { error: "Erreur lors de la mise à jour de l'utilisateur", success: false },
      { status: 500 },
    )
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    // Empêcher la suppression de l'admin principal
    if (params.id === "admin-001") {
      return NextResponse.json(
        { error: "Impossible de supprimer le compte administrateur principal", success: false },
        { status: 403 },
      )
    }

    // En production, supprimer l'utilisateur de la base de données
    return NextResponse.json({
      message: "Utilisateur supprimé avec succès",
      success: true,
    })
  } catch (error) {
    return NextResponse.json(
      { error: "Erreur lors de la suppression de l'utilisateur", success: false },
      { status: 500 },
    )
  }
}
