// Single source of truth for all landing page copy.
// Edit this file to change texts, prices, testimonials, etc.

export const site = {
  name: "Performance 360° Kids",
  shortName: "360° Kids",
  tagline: "Nutrição esportiva descomplicada para pequenos atletas.",
  // Troque pelo link real do seu checkout (Hotmart, Kiwify, Stripe, etc.).
  checkoutUrl: "#comprar",
};

export const hero = {
  badge: "Método Performance 360° Kids",
  title:
    "Aumente a energia do seu filho em 30% e reduza o risco de lesões em 50% em apenas 8 semanas",
  subtitle:
    "Descubra a nutrição esportiva descomplicada para pequenos atletas.",
  stats: [
    { value: "+30%", label: "mais energia" },
    { value: "-50%", label: "risco de lesões" },
    { value: "8 sem", label: "para ver resultados" },
  ],
  ctaPrimary: "Quero começar agora",
  ctaSecondary: "Ver como funciona",
};

export const painSolution = {
  eyebrow: "O desafio dos pais",
  title:
    "Como alimentar seu filho para melhorar a performance sem virar sua rotina de cabeça para baixo?",
  intro: "Com o Método Performance 360° Kids, você aprende na prática:",
  items: [
    {
      title: "Lanches que turbinam energia",
      text: "Como montar lanches rápidos que dão energia de verdade para treinos e provas.",
    },
    {
      title: "Alimentos que previnem lesões",
      text: "Quais alimentos protegem contra lesões — sem precisar de suplementos.",
    },
    {
      title: "Sinais de alerta",
      text: "Como identificar sinais de alerta antes que virem problemas sérios.",
    },
  ],
};

export const benefits = {
  eyebrow: "Resultados",
  title: "Com o Atleta 360°, seu filho vai:",
  items: [
    { icon: "⚡", color: "sunny", title: "Mais energia", text: "Energia de sobra para treinos e para o dia a dia." },
    { icon: "🛡️", color: "brand", title: "Menos lesões", text: "Reduza o risco de lesões em até 50%." },
    { icon: "🚀", color: "sky", title: "Recuperação melhor", text: "Mais performance e recuperação sem dietas radicais." },
    { icon: "🏆", color: "berry", title: "Resultados em 8 semanas", text: "Ganhos visíveis em apenas 8 semanas." },
  ],
};

export const howItWorks = {
  eyebrow: "O que você recebe",
  title: "Tudo o que você precisa, sem complicação",
  items: [
    { n: "01", title: "vídeo-aulas rápidas", text: "Aulas diretas ao ponto sobre nutrição esportiva infantil." },
    { n: "02", title: "Guia prático de lanches", text: "Combinações de lanches pré e pós-treino para o dia a dia." },
    { n: "03", title: "Bônus: prevenção de lesões", text: "Vídeo extra sobre prevenção de lesões e sinais de alerta." },
  ],
};

export const testimonials = {
  eyebrow: "Depoimentos",
  title: "O que os pais estão dizendo",
  items: [
    { quote: "Meu filho terminou o treino animado pela primeira vez!", author: "Mãe de atleta", role: "Futebol sub-12", avatar: "⚽" },
    { quote: "Finalmente entendi como alimentar ele sem virar a casa de cabeça.", author: "Pai de atleta", role: "Natação", avatar: "🏊" },
    { quote: "Ele está evoluindo no futebol sem lesões!", author: "Mãe de atleta", role: "Futebol sub-10", avatar: "🥇" },
  ],
};

export const guarantee = {
  badge: "7 dias",
  title: "Garantia de satisfação de 7 dias",
  text: "Se você não gostar do conteúdo, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia.",
};

export const finalCta = {
  title: "Comece hoje a transformar a performance do seu filho",
  subtitle: "Acesso imediato a todo o método, guias e bônus.",
  price: "R$297",
  installment: "ou 3x de R$99",
  cta: "Garantir meu acesso agora",
  note: "Pagamento 100% seguro · Garantia de 7 dias · Acesso imediato",
  includes: [
    "Vídeo-aulas de nutrição esportiva infantil",
    "Guia prático de lanches pré e pós-treino",
    "Bônus: prevenção de lesões + sinais de alerta",
    "Garantia de 7 dias e acesso imediato",
  ],
};
