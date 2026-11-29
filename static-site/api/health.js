module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(200).end(
    JSON.stringify({ ok: true, service: "procoach", version: "1.0.0" })
  );
};
