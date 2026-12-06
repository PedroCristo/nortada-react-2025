import HeroSection from "../UI/HeroSection";
import HeroSectionDataEn from "../../data/en/HeroSection";

import MensagePopUp from "../UI/extras/MensagePopUp";

function HeroSectionEn() {
  return (
    <div>
      <MensagePopUp language="en" delay={3000} />
      {HeroSectionDataEn.map((item) => (
        <HeroSection
          key={item.id}
          title={item.title}
          sub_title={item.sub_title}
          btn_menu_link={item.btn_menu_link}
          btn_menu={item.btn_menu}
          btn_booking_link={item.btn_booking_link}
          btn_booking={item.btn_booking}
          btn_menu_special="Festive Season Menu"
          btn_menu_link_special="/menu-especial-en"
        />
      ))}
    </div>
  );
}

export default HeroSectionEn;
