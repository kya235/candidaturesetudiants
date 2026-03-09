let candidats = [];

export async function GET() {
  return Response.json(candidats);
}

export async function POST(req) {
  const data = await req.json();
  candidats.push(data);
  return Response.json({ message: "Candidat ajouté" });
}

export async function DELETE(req) {
  const { index } = await req.json();
  candidats.splice(index, 1);
  return Response.json({ message: "Candidat supprimé" });
}