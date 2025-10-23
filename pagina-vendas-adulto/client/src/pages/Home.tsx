import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);

      const diff = endOfDay.getTime() - now.getTime();
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header com aviso de urgência */}
      <div className="bg-gradient-to-r from-primary via-red-700 to-primary py-3 px-4 text-center">
        <p className="text-sm font-bold text-primary-foreground animate-pulse">
          ⚠️ PROMOÇÃO LIMITADA - NÃO FICARÁ DISPONÍVEL POR MUITO TEMPO! ⚠️
        </p>
      </div>

      {/* Hero Section com VSL */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent pointer-events-none" />

        <div className="container mx-auto px-4 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Coluna VSL */}
            <div className="flex flex-col gap-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-red-700 rounded-lg blur-xl opacity-50" />
                <div className="relative bg-card rounded-lg overflow-hidden shadow-2xl">
                  <div className="aspect-video bg-black flex items-center justify-center">
                    <iframe
                      src="https://player.vimeo.com/video/1129769801"
                      width="100%"
                      height="100%"
                      frameBorder="0"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                </div>
              </div>

              {/* Contador regressivo */}
              <div className="bg-card border border-primary/30 rounded-lg p-6 text-center">
                <p className="text-sm font-semibold text-muted-foreground mb-3">
                  TEMPO RESTANTE PARA ESTA PROMOÇÃO:
                </p>
                <div className="flex justify-center gap-4">
                  <div className="flex flex-col items-center">
                    <span className="text-3xl md:text-4xl font-bold text-primary">
                      {String(timeLeft.hours).padStart(2, "0")}
                    </span>
                    <span className="text-xs text-muted-foreground mt-1">
                      HORAS
                    </span>
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-primary">
                    :
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-3xl md:text-4xl font-bold text-primary">
                      {String(timeLeft.minutes).padStart(2, "0")}
                    </span>
                    <span className="text-xs text-muted-foreground mt-1">
                      MINUTOS
                    </span>
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-primary">
                    :
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-3xl md:text-4xl font-bold text-primary">
                      {String(timeLeft.seconds).padStart(2, "0")}
                    </span>
                    <span className="text-xs text-muted-foreground mt-1">
                      SEGUNDOS
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Coluna de Conteúdo */}
            <div className="flex flex-col gap-8">
              <div>
                <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
                  Pack <span className="text-primary">+18 VIP</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-6">
                  Acesso exclusivo a um grupo VIP com conteúdo diário e privilégios especiais
                </p>
              </div>

              {/* Benefícios */}
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center mt-1">
                    <span className="text-primary-foreground font-bold text-sm">✓</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">
                      Fotos +18 Exclusivas
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Conteúdo premium enviado diariamente no grupo VIP
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center mt-1">
                    <span className="text-primary-foreground font-bold text-sm">✓</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">
                      Vídeos Diários
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Novos vídeos exclusivos publicados todos os dias
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center mt-1">
                    <span className="text-primary-foreground font-bold text-sm">✓</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">
                      Chamadas de Vídeo Privadas
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      20 minutos de chamada de vídeo comigo por dia para pedir o que quiser
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center mt-1">
                    <span className="text-primary-foreground font-bold text-sm">✓</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">
                      Acesso VIP Completo
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Comunidade exclusiva com membros selecionados
                    </p>
                  </div>
                </div>
              </div>

              {/* Preço e CTA */}
              <div className="bg-gradient-to-br from-primary/10 to-red-700/10 border border-primary/30 rounded-lg p-8 space-y-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">PREÇO ESPECIAL</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black text-primary">R$ 13,90</span>
                    <span className="text-sm text-muted-foreground line-through">
                      (Valor normal: R$ 49,90)
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Acesso vitalício ao grupo VIP
                  </p>
                </div>

                <a href="https://pay.sunize.com.br/fxlifQLr" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg py-6 rounded-lg shadow-lg hover:shadow-xl transition-all"
                  >
                    GARANTIR MEU ACESSO AGORA
                  </Button>
                </a>

                <p className="text-xs text-center text-muted-foreground">
                  ⏰ Oferta válida por tempo limitado. Não perca esta oportunidade!
                </p>
              </div>

              {/* Garantia */}
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <p className="text-sm text-muted-foreground">
                  <span className="font-bold text-foreground">Acesso imediato</span> após a confirmação do pagamento
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Urgência */}
      <section className="bg-card border-y border-primary/20 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">
              ⚠️ <span className="text-primary">Atenção!</span> Esta Promoção Não Durará Muito
            </h2>
            <p className="text-center text-muted-foreground mb-6">
              Este é um preço especial e limitado. Assim que atingirmos o número de membros VIP que desejamos, a promoção será encerrada e o preço voltará ao normal.
            </p>
            <p className="text-center text-sm text-primary font-semibold">
              Garanta seu acesso agora antes que seja tarde! 🔥
            </p>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Pronto para Entrar no Grupo VIP?
            </h2>
            <p className="text-lg text-muted-foreground">
              Clique no botão abaixo e acesse imediatamente após confirmar o pagamento
            </p>
            <a href="https://pay.sunize.com.br/fxlifQLr" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6 rounded-lg shadow-lg hover:shadow-xl transition-all"
              >
                QUERO MEU ACESSO VIP AGORA - R$ 13,90
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8 text-center text-sm text-muted-foreground">
        <p>© 2024 Pack +18 VIP. Todos os direitos reservados.</p>
        <p className="mt-2">Acesso exclusivo e privado. Conteúdo para maiores de 18 anos.</p>
      </footer>
    </div>
  );
}

