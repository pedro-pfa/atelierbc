// Configurações centrais do site BC by Bernardo Capoco
window.CONFIG = {
  nome: "Atelier BC",
  nomeCompleto: "BC by Bernardo Capoco",
  slogan: "Moda feita à medida, uniformes e elegância angolana",
  whatsapp: "244957313904",          // WhatsApp para encomendas e mensagens
  telefone: "244923367676",          // Chamadas telefónicas (flyer/logo)
  telefoneFormatado: "+244 923 367 676",
  whatsappFormatado: "+244 957 313 904",
  email: "contacto@atelierbc.ao",
  endereco: "Zango 4, Luanda, Angola",
  horario: "Seg–Sáb: 9h–18h",
  moeda: "Kz",
  mapaUrl: "https://www.google.com/maps?q=Zango+4,+Luanda,+Angola&output=embed",
  redes: {
    facebook: "https://www.facebook.com/people/Atelier-BC/61571715174169/",
    instagram: "https://www.instagram.com/atelierbc.ao/",
    whatsapp: "https://wa.me/244957313904"
  },
  buildWhatsAppLink: function (produtoNome, precoFormatado) {
    const msg = `Olá, sou cliente e quero o produto ${produtoNome} que custa ${precoFormatado}`;
    return `https://wa.me/${this.whatsapp}?text=${encodeURIComponent(msg)}`;
  }
};