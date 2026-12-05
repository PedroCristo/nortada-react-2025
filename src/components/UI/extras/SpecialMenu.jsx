import { Link } from "react-router-dom";

const MENU = {
  pt: {
    homeLink: "/",
    homeLabel: "Voltar à página inicial",
    title: "Menu de Época Festiva",
    dates: "26 · 12 · 2026  —  03 · 01 · 2027",
    sections: [
      {
        title: "Entradas",
        items: [
          ["Tártaro de Atum", "18"],
          ["Sapateira Recheada", "38"],
          ["Croquetes de Garoupa", "8"],
          ["Camarão à Guilho", "25"],
          ["Camarão Panado", "18"],
          ["Creme de Marisco", "10"],
          ["Creme de Legumes", "6"],
        ],
      },
      {
        title: "Peixe e Marisco",
        items: [
          ["Robalo [kg]", "75"],
          ["Dourada [kg]", "70"],
          ["Amêijoa [porção]", "35"],
          ["Ostra [uni]", "4"],
          ["Camarão Cozido [kg]", "65"],
          ["Camarão Tigre [kg]", "90"],
          ["Sapateira [kg]", "55"],
          ["Santola [kg]", "55"],
          ["Lavagante [kg]", "140"],
          ["Lagosta [kg]", "180"],
        ],
      },
      {
        title: "Do Mar",
        items: [
          ["Arroz de Marisco (2 pax)", "95"],
          ["Filetes de Pescada", "26"],
          ["Moqueca de Camarão", "28"],
          ["Polvo à Nortada", "33"],
          ["Risotto de Lavagante", "45"],
          ["Lombo de Robalo ao Limão", "37"],
        ],
      },
      {
        title: "Da Terra",
        items: [
          ["Bife do Lombo", "35"],
          ["Bife da Vazia à Bia", "22"],
        ],
      },
      {
        title: "Vegetariano",
        items: [["Risotto de Legumes", "18"]],
      },
      {
        title: "Sobremesas",
        items: [
          ["Doce Nortada", null],
          ["Mousse de Chocolate", null],
          ["Tarte de Maçã", null],
          ["Leite Creme", null],
          ["Pudim Flan", "6"],
          ["Fruta (manga & abacaxi)", "5"],
          ["Gelados Único", "5"],
        ],
        notes: [
          "Gelados disponíveis: morango, chocolate, nata, abacaxi & gengibre, iogurte e pistácio.",
        ],
      },
      {
        title: "Couvert",
        items: [
          ["Pão", "2"],
          ["Azeitonas", "1"],
          ["Manteiga", "1"],
          ["Queijo Alentejano", "6,50"],
          ["Queijo de Cabra", "6,50"],
        ],
      },
      {
        title: "Acompanhamentos",
        items: [
          ["Batatas Fritas", "3"],
          ["Legumes", "3"],
          ["Arroz", "3"],
          ["Salada Mista", "4"],
          ["Ovo", "1"],
          ["Esparregado", "3"],
        ],
      },
    ],
    newYear: "Feliz Ano Novo",
    contains: "Contém",
    lactose: "Lactose",
    gluten: "Glúten",
    allergenTitle: "Informações sobre alergias e intolerâncias",
    allergenText:
      "Se é alérgico ou intolerante a alguma das substâncias abaixo indicadas e tem dúvidas sobre a sua utilização na preparação ou confeção dos pratos, pode solicitar informação a um dos nossos colaboradores.",
    allergens:
      "Cereais que contêm glúten, crustáceos, ovos, peixe, amendoins, soja, leite, frutos de casca rija, aipo, mostarda, sementes de sésamo, dióxido de enxofre e sulfitos, tremoço e moluscos.",
    legalTitle: "IVA incluído à taxa em vigor · Existe livro de reclamações",
    legalText:
      "Nenhum prato, produto alimentar ou bebida, incluindo o couvert, pode ser cobrado se não for solicitado pelo cliente ou por este inutilizado.",
  },

  en: {
    homeLink: "/home-en",
    homeLabel: "Back to Home",
    title: "Festive Season Menu",
    dates: "26 · 12 · 2026  —  03 · 01 · 2027",
    sections: [
      {
        title: "Starters",
        items: [
          ["Tuna Tartare", "18"],
          ["Stuffed Spider Crab", "38"],
          ["Grouper Croquettes", "8"],
          ["Garlic Prawns", "25"],
          ["Breaded Prawns", "18"],
          ["Seafood Cream Soup", "10"],
          ["Vegetable Cream Soup", "6"],
        ],
      },
      {
        title: "Fish & Seafood",
        items: [
          ["Sea Bass [kg]", "75"],
          ["Gilthead Sea Bream [kg]", "70"],
          ["Clams [portion]", "35"],
          ["Oyster [each]", "4"],
          ["Boiled Prawns [kg]", "65"],
          ["Tiger Prawns [kg]", "90"],
          ["Spider Crab [kg]", "55"],
          ["Edible Crab [kg]", "55"],
          ["European Lobster [kg]", "140"],
          ["Spiny Lobster [kg]", "180"],
        ],
      },
      {
        title: "From the Sea",
        items: [
          ["Seafood Rice (2 people)", "95"],
          ["Hake Fillets", "26"],
          ["Prawn Moqueca", "28"],
          ["Nortada-style Octopus", "33"],
          ["Lobster Risotto", "45"],
          ["Lemon Sea Bass Loin", "37"],
        ],
      },
      {
        title: "From the Land",
        items: [
          ["Beef Tenderloin Steak", "35"],
          ["Bia-style Sirloin Steak", "22"],
        ],
      },
      {
        title: "Vegetarian",
        items: [["Vegetable Risotto", "18"]],
      },
      {
        title: "Desserts",
        items: [
          ["Nortada Dessert", null],
          ["Chocolate Mousse", null],
          ["Apple Tart", null],
          ["Portuguese Milk Pudding", null],
          ["Flan Pudding", "6"],
          ["Fresh Fruit (mango & pineapple)", "5"],
          ["Único Ice Cream", "5"],
        ],
        notes: [
          "Flavours: strawberry, chocolate, cream, pineapple & ginger, yoghurt and pistachio.",
        ],
      },
      {
        title: "Cover",
        items: [
          ["Bread", "2"],
          ["Olives", "1"],
          ["Butter", "1"],
          ["Alentejo Cheese", "6.50"],
          ["Goat's Cheese", "6.50"],
        ],
      },
      {
        title: "Side Dishes",
        items: [
          ["French Fries", "3"],
          ["Vegetables", "3"],
          ["Rice", "3"],
          ["Mixed Salad", "4"],
          ["Egg", "1"],
          ["Portuguese Spinach Purée", "3"],
        ],
      },
    ],
    newYear: "Happy New Year",
    contains: "Contains",
    lactose: "Lactose",
    gluten: "Gluten",
    allergenTitle: "Food allergy and intolerance information",
    allergenText:
      "If you have an allergy or intolerance to any of the substances listed below and are unsure whether it has been used in the preparation of a dish, please ask a member of our staff for information.",
    allergens:
      "Cereals containing gluten, crustaceans, eggs, fish, peanuts, soybeans, milk, nuts, celery, mustard, sesame seeds, sulphur dioxide and sulphites, lupin and molluscs.",
    legalTitle:
      "VAT included at the applicable rate · Complaints book available",
    legalText:
      "No dish, food product or drink, including the cover charge, may be charged if it has not been requested by the customer or if it has not been used by the customer.",
  },
};

export default function SpecialMenu({ language = "pt" }) {
  const menu = MENU[language] || MENU.pt;

  return (
    <main className="special-menu-page">
      <div className="special-menu-container">
        {/* Back to the correct homepage */}
        <div className="special-menu-back">
          <Link to={menu.homeLink}>
            <span aria-hidden="true">←</span>
            {menu.homeLabel}
          </Link>
        </div>

        <header className="special-menu-header">
          <span className="special-menu-eyebrow">RESTAURANTE NORTADA</span>

          <h1>{menu.title}</h1>

          <div className="special-menu-divider">
            <span />
            <span className="special-menu-star">✦</span>
            <span />
          </div>

          <p className="special-menu-dates">{menu.dates}</p>
        </header>

        <div className="special-menu-grid">
          {menu.sections.slice(0, 6).map((section) => (
            <section className="special-menu-section" key={section.title}>
              <h2>{section.title}</h2>

              <div className="special-menu-items">
                {section.items.map(([name, price]) => (
                  <div className="special-menu-item" key={name}>
                    <span className="special-menu-item-name">{name}</span>

                    {price && (
                      <span className="special-menu-price">{price}</span>
                    )}
                  </div>
                ))}
              </div>

              {section.notes?.map((note) => (
                <p className="special-menu-note" key={note}>
                  {note}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="special-menu-new-year">
          <span>✦</span>
          <h2>{menu.newYear}</h2>
          <span>✦</span>
        </div>

        <div className="special-menu-grid special-menu-bottom-grid">
          {menu.sections.slice(6).map((section) => (
            <section className="special-menu-section" key={section.title}>
              <h2>{section.title}</h2>

              <div className="special-menu-items">
                {section.items.map(([name, price]) => (
                  <div className="special-menu-item" key={name}>
                    <span className="special-menu-item-name">{name}</span>

                    {price && (
                      <span className="special-menu-price">{price} </span>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="special-menu-allergens">
          <div className="special-menu-contains">
            <span>{menu.contains}</span>
            <span className="allergen-tag">{menu.lactose}</span>
            <span className="allergen-tag">{menu.gluten}</span>
          </div>

          <h3>{menu.allergenTitle}</h3>
          <p>{menu.allergenText}</p>
          <p>{menu.allergens}</p>
        </section>

        <footer className="special-menu-legal">
          <p className="special-menu-legal-title">{menu.legalTitle}</p>
          <p>{menu.legalText}</p>
        </footer>
      </div>
    </main>
  );
}
