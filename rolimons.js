export default async function handler(req, res) {
  const { userid } = req.query;

  if (!userid) {
    return res.status(400).json({
      success: false,
      error: "Missing userid"
    });
  }

  try {
    const r = await fetch(`https://api.rolimons.com/players/v1/playerinfo/${userid}`, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Accept": "application/json"
      }
    });

    const text = await r.text();

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Content-Type", "application/json");
    return res.status(r.status).send(text);
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: String(err)
    });
  }
}
