import mercadopago from "mercadopago";

mercadopago.configure({
  access_token: process.env.MP_TOKEN
});

export default async function handler(req, res) {

  const pref = await mercadopago.preferences.create({
    items: [{
      title: "Bolão do Marcão",
      quantity: 1,
      currency_id: "BRL",
      unit_price: 50
    }]
  });

  res.json({ link: pref.body.init_point });
}
