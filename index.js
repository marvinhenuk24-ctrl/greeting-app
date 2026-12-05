
export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/api/salam" && request.method === "POST") {
      const data = await request.json();
      const nama = String(data.nama || "").trim();

      if (!nama) {
        return Response.json(
          { pesan: "Nama tidak boleh kosong!" },
          { status: 400 }
        );
      }

      return Response.json({
        pesan: `Halo, ${nama}! Selamat datang di aplikasi saya!.`
      });
    }

    return new Response(`
      <!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Greeting App</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: #eef2ff;
            text-align: center;
            padding: 60px 15px;
          }
          .box {
            background: white;
            padding: 30px;
            border-radius: 12px;
            max-width: 350px;
            margin: auto;
          }
          input, button {
            padding: 12px;
            margin: 8px;
            width: 85%;
            box-sizing: border-box;
          }
          button {
            background: #2563eb;
            color: white;
            border: none;
            cursor: pointer;
          }
        </style>
      </head>
      <body>
        <div class="box">
          <h2>Greeting App</h2>
          <p>Masukkan nama kamu!</p>
          <input id="nama" placeholder="Nama kamu">
          <button onclick="sapa()">Kirim</button>
          <h3 id="hasil"></h3>
        </div>

        <script>
          async function sapa() {
            const nama = document.getElementById("nama").value;

            const response = await fetch("/api/salam", {
              method: "POST",
              headers: {"Content-Type": "application/json"},
              body: JSON.stringify({nama})
            });

            const data = await response.json();
            document.getElementById("hasil").textContent = data.pesan;
          }
        </script>
      </body>
      </html>
    `, {
      headers: {
        "Content-Type": "text/html;charset=UTF-8"
      }
    });
  }
};
