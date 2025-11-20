import { NextResponse } from "next/server"

// API pour la gestion des utilisateurs (accessible uniquement à l'admin)
export async function GET(request: Request) {
  try {
    // En production, récupérer les utilisateurs depuis la base de données
    const users = [
      {
        id: "admin-001",
        email: "admin@logisticpro.com",
        nom: "Administrateur",
        prenom: "Système",
        role: "admin",
        actif: true,
        dateCreation: "2024-01-01",
      },
    ]

    return NextResponse.json({ users, success: true })
  } catch (error) {
    return NextResponse.json(
      { error: "Erreur lors de la récupération des utilisateurs", success: false },
      { status: 500 },
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, nom, prenom, role, password } = body

    // Validation
    if (!email || !nom || !prenom || !role || !password) {
      return NextResponse.json({ error: "Tous les champs sont requis", success: false }, { status: 400 })
    }

    // En production, créer l'utilisateur dans la base de données
    const newUser = {
      id: `user-${Date.now()}`,
      email,
      nom,
      prenom,
      role,
      actif: true,
      dateCreation: new Date().toISOString(),
    }

    return NextResponse.json({ user: newUser, success: true })
  } catch (error) {
    return NextResponse.json({ error: "Erreur lors de la création de l'utilisateur", success: false }, { status: 500 })
  }
}
