module.exports = async function handler(request, response) {
  const supabaseUrl = process.env.SUPABASE_URL?.trim().replace(/\/+$/, "");
  const supabaseKey = process.env.SUPABASE_ANON_KEY?.trim();

  if (!supabaseUrl || !supabaseKey) {
    response.status(500).json({ error: "Supabase environment variables are not configured." });
    return;
  }

  const headers = {
    apikey: supabaseKey,
    Authorization: `Bearer ${supabaseKey}`,
    "Content-Type": "application/json"
  };

  if (request.method === "GET") {
    const result = await fetch(
      `${supabaseUrl}/rest/v1/cueframe_projects?select=id,name,data,updated_at&order=updated_at.desc`,
      { headers }
    );
    const body = await result.json();
    if (!result.ok) {
      response.status(result.status).json({ error: body.message || "Could not load projects from Supabase." });
      return;
    }
    response.status(200).json(body);
    return;
  }

  if (request.method === "POST") {
    const project = request.body?.project;
    if (!project || typeof project !== "object" || typeof project.id !== "string" || !project.id) {
      response.status(400).json({ error: "A valid project is required." });
      return;
    }

    const row = {
      id: project.id,
      name: typeof project.name === "string" ? project.name : "Untitled project",
      data: project,
      updated_at: new Date().toISOString()
    };
    const result = await fetch(
      `${supabaseUrl}/rest/v1/cueframe_projects?on_conflict=id`,
      {
        method: "POST",
        headers: { ...headers, Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify([row])
      }
    );
    if (!result.ok) {
      const body = await result.json().catch(() => ({}));
      response.status(result.status).json({ error: body.message || "Could not save the project to Supabase." });
      return;
    }
    response.status(200).json({ ok: true });
    return;
  }

  response.setHeader("Allow", "GET, POST");
  response.status(405).json({ error: "Method not allowed." });
};
