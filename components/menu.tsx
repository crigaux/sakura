"use client"

export function Menu() {
  const menuCategories = [
    {
      name: "Box & Plateaux",
      dishes: [
        {
          name: "Sakura Box",
          description: "42 pièces : california, maki saumon, nigiri assortis",
          price: "52€",
          image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=800&q=80"
        },
        {
          name: "Twin Box",
          description: "40 pièces : california avocat, saumon cheese, spring roll",
          price: "45€",
          image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=800&q=80"
        },
        {
          name: "Plateau Découverte",
          description: "32 pièces : sélection variée sushi, maki et california",
          price: "38€",
          image: "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=800&q=80"
        },
        {
          name: "Plateau Végétarien",
          description: "24 pièces : maki concombre, avocat, california veggie",
          price: "28€",
          image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=800&q=80"
        }
      ]
    },
    {
      name: "Maki & California",
      dishes: [
        {
          name: "Maki Saumon",
          description: "6 pièces de saumon frais enroulé dans du riz",
          price: "6€",
          image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80"
        },
        {
          name: "Maki Avocat",
          description: "6 pièces d'avocat crémeux",
          price: "5€",
          image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=800&q=80"
        },
        {
          name: "California Saumon",
          description: "8 pièces : saumon, avocat, concombre, sauce mayo",
          price: "8.50€",
          image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80"
        },
        {
          name: "California Crevette Tempura",
          description: "8 pièces : crevette frite, avocat, sauce épicée",
          price: "9.50€",
          image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=800&q=80"
        },
        {
          name: "California Spicy Tuna",
          description: "8 pièces : thon, sauce épicée, tobiko, oignons frits",
          price: "10.20€",
          image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=800&q=80"
        }
      ]
    },
    {
      name: "Sushi & Sashimi",
      dishes: [
        {
          name: "Sashimi Saumon",
          description: "9 tranches de saumon frais",
          price: "16€",
          image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=800&q=80"
        },
        {
          name: "Sashimi Thon",
          description: "9 tranches de thon rouge",
          price: "18€",
          image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80"
        },
        {
          name: "Nigiri Saumon",
          description: "2 pièces de sushi saumon sur riz vinaigré",
          price: "5€",
          image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80"
        },
        {
          name: "Nigiri Thon",
          description: "2 pièces de sushi thon sur riz vinaigré",
          price: "5.50€",
          image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=800&q=80"
        },
        {
          name: "Assortiment Nigiri",
          description: "10 pièces : saumon, thon, daurade, crevette, anguille",
          price: "24€",
          image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=800&q=80"
        }
      ]
    },
    {
      name: "Chirashi & Poke Bowl",
      dishes: [
        {
          name: "Chirashi Saumon",
          description: "Bol de riz sushi garni de sashimi de saumon",
          price: "17€",
          image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=800&q=80"
        },
        {
          name: "Chirashi Mixte",
          description: "Bol de riz sushi avec poissons assortis",
          price: "19€",
          image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=800&q=80"
        },
        {
          name: "Poke Bowl Saumon",
          description: "Riz, saumon mariné, avocat, edamame, algues wakame",
          price: "14.50€",
          image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80"
        },
        {
          name: "Poke Bowl Thon",
          description: "Riz, thon mariné, concombre, radis, sésame",
          price: "15.50€",
          image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80"
        }
      ]
    },
    {
      name: "Plats Chauds",
      dishes: [
        {
          name: "Gyoza Poulet",
          description: "6 raviolis japonais grillés, sauce soja",
          price: "6.50€",
          image: "https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=800&q=80"
        },
        {
          name: "Yakitori Poulet",
          description: "3 brochettes de poulet grillé sauce teriyaki",
          price: "7€",
          image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80"
        },
        {
          name: "Donburi Poulet Teriyaki",
          description: "Bol de riz, poulet grillé sauce teriyaki, légumes",
          price: "15€",
          image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80"
        },
        {
          name: "Donburi Bœuf",
          description: "Bol de riz, bœuf sauté aux oignons, œuf",
          price: "16.50€",
          image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80"
        },
        {
          name: "Tempura Crevettes",
          description: "5 crevettes en beignet léger avec sauce tentsuyu",
          price: "13€",
          image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80"
        }
      ]
    },
    {
      name: "Desserts",
      dishes: [
        {
          name: "Mochi Glacé",
          description: "3 pièces : vanille, fraise, mangue",
          price: "6.50€",
          image: "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?w=800&q=80"
        },
        {
          name: "Mochi Sésame Noir",
          description: "3 pièces à la glace sésame noir",
          price: "6.50€",
          image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=80"
        },
        {
          name: "Perles de Coco",
          description: "Dessert traditionnel au lait de coco",
          price: "5.50€",
          image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=80"
        },
        {
          name: "Dorayaki",
          description: "2 pancakes fourrés à la pâte de haricots rouges",
          price: "5€",
          image: "https://images.unsplash.com/photo-1586040140378-b5d1c15c3c7c?w=800&q=80"
        }
      ]
    }
  ]

  return (
    <section id="menu" className="py-24 px-6">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-light tracking-wide mb-4 text-primary">
            Notre Carte
          </h2>
          <p className="text-xl text-muted-foreground font-light">
            Cuisine japonaise authentique
          </p>
        </div>

        {/* Menu List */}
        <div className="space-y-20">
          {menuCategories.map((category, idx) => (
            <div key={idx}>
              {/* Category Title */}
              <h3 className="mb-12 text-center text-4xl md:text-5xl font-bold tracking-tight">
                {category.name}
              </h3>

              {/* Dishes Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.dishes.map((dish, dishIdx) => (
                  <div key={dishIdx} className="group cursor-pointer h-full">
                    <div className="bg-white rounded-lg overflow-hidden border border-border hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                      {/* Image */}
                      <div className="relative h-64 overflow-hidden flex-shrink-0">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      
                      {/* Content */}
                      <div className="p-6 flex flex-col flex-grow">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="text-xl font-bold text-foreground flex-1">
                            {dish.name}
                          </h4>
                          <span className="text-2xl font-bold text-primary whitespace-nowrap ml-4">
                            {dish.price}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed flex-grow">
                          {dish.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Menu Note */}
        <div className="mt-20 text-center border-t border-border pt-12">
          <p className="text-base text-muted-foreground font-light leading-relaxed mb-4">
            Tous nos poissons sont frais et sélectionnés quotidiennement
          </p>
          <p className="text-base text-muted-foreground font-light leading-relaxed">
            <span className="text-foreground">Menu Omakase</span> — Sélection du chef, 18 pièces — 85€
          </p>
          <p className="text-base text-muted-foreground font-light mt-2">
            <span className="text-foreground">Formule Déjeuner</span> — Du lundi au vendredi — 19€
          </p>
        </div>
      </div>
    </section>
  )
}
