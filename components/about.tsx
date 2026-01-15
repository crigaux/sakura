"use client"

export function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-light tracking-wide mb-4 text-primary">
            Notre Histoire
          </h2>
          <p className="text-xl text-muted-foreground font-light">
            L'art de la cuisine japonaise moderne
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8 text-lg leading-relaxed">
          <p className="text-foreground/90 font-light">
            Fondé en 2018, <span className="text-foreground font-normal">Sakura</span> est
            né de la passion du Chef Takeshi Yamamoto pour la cuisine japonaise authentique et contemporaine.
            Notre restaurant incarne la rencontre harmonieuse entre les traditions culinaires du Japon
            et une approche moderne et minimaliste.
          </p>

          <p className="text-foreground/90 font-light">
            Notre philosophie : respecter l'essence pure de chaque ingrédient. Nous sélectionnons
            quotidiennement les poissons les plus frais auprès de nos fournisseurs de confiance.
            Chaque plat est une célébration de la simplicité, où la qualité des produits s'exprime
            pleinement dans des préparations précises et délicates.
          </p>

          <p className="text-foreground/90 font-light">
            Dans un cadre épuré et zen, nous vous invitons à découvrir l'art du sushi, la finesse
            du sashimi et la chaleur réconfortante de nos plats traditionnels. Chez Sakura, chaque
            bouchée est une expérience sensorielle unique.
          </p>
        </div>

        {/* Chef Section */}
        <div className="mt-20 pt-12 border-t border-border text-center">
          <h3 className="text-3xl font-light tracking-wide text-foreground mb-2">Chef Takeshi Yamamoto</h3>
          <p className="text-base text-muted-foreground font-light">Maître Sushi · 15 ans d'expérience à Tokyo</p>
        </div>
      </div>
    </section>
  )
}
