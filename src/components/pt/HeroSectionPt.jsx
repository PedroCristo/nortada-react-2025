import HeroSection from "../UI/HeroSection";
import HeroSectionDataPt from "../../data/pt/hero-section";

import MensagePopUp from "../UI/extras/MensagePopUp";

function HeroSectionPt() {
  return (
    <div>
      <MensagePopUp language="pt" delay={3000} />
      {HeroSectionDataPt.map((item) => (
        <HeroSection
          key={item.id}
          title={item.title}
          sub_title={item.sub_title}
          btn_menu_link={item.btn_menu_link}
          btn_menu={item.btn_menu}
          btn_booking_link={item.btn_booking_link}
          btn_booking={item.btn_booking}
          btn_menu_special="Menu de Época Festiva"
          btn_menu_link_special="/menu-especial"
        />
      ))}
    </div>
  );
}

export default HeroSectionPt;
