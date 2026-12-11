import Stage from "@/components/Stage";

export default function Page() {
  return (
    <main>
      <Stage />
      <noscript>
        <div className="nojs">
          <img src="/logo-sujee.svg" alt="Sujee Design" width={130} height={33} />
          <p>
            Portfolio photographique de Sujee Design. Activer JavaScript pour la traversée, ou
            écrire à contact@sujeedesign.com.
          </p>
        </div>
      </noscript>
    </main>
  );
}
