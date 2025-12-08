import Carousel from "./Carousel.jsx";
import { useTranslation } from "react-i18next";

export default function Hero() {
const { t } = useTranslation('hero');
const base = import.meta.env.BASE_URL || "/"; // works locally and on GitHub

const slides = [
{
image: `${base}images/background.png`,
title: t("hero.supportingCaregivers.title"),
subtitle: t("hero.supportingCaregivers.subtitle"),
buttonText: t("hero.supportingCaregivers.button"),
link: "/about",
},
{
image: `${base}images/knowledgeLaunch.jpg`,
title: t("hero.cancerInfo.title"),
subtitle: t("hero.cancerInfo.subtitle"),
buttonText: t("hero.cancerInfo.button"),
link: "/cancer",
},
{
image: `${base}images/seekingSupportLaunch.png`,
title: t("hero.support.title"),
subtitle: t("hero.support.subtitle"),
buttonText: t("hero.support.button"),
link: "/seekingSupport",
},
{
image: `${base}images/dailyCareLaunch.png`,
title: t("hero.dailyCare.title"),
subtitle: t("hero.dailyCare.subtitle"),
buttonText: t("hero.dailyCare.button"),
link: "/dailyCare",
},
{
image: `${base}images/skillsTrainingLaunch.png`,
title: t("hero.skillsTraining.title"),
subtitle: t("hero.skillsTraining.subtitle"),
buttonText: t("hero.skillsTraining.button"),
link: "/skillsTraining",
},
{
image: `${base}images/traditionalMedicineLaunch.jpg`,
title: t("hero.traditionalMedicine.title"),
subtitle: t("hero.traditionalMedicine.subtitle"),
buttonText: t("hero.traditionalMedicine.button"),
link: "/traditionalMedicine",
},
{
image: `${base}images/nutritionLaunch.jpg`,
title: t("hero.nutrition.title"),
subtitle: t("hero.nutrition.subtitle"),
buttonText: t("hero.nutrition.button"),
link: "/nutrition",
},
{
image: `${base}images/psychologicalSupportLaunch.jpg`,
title: t("hero.psychSupport.title"),
subtitle: t("hero.psychSupport.subtitle"),
buttonText: t("hero.psychSupport.button"),
link: "/psycInfo",
},
];

return ( <div className="hero-section"> <Carousel slides={slides} delay={5000} /> </div>
);
}


  // return (
    
  //   <div
  //     className="hero-section"
  //   >
  //     <Carousel slides={launch_slides} delay={5000} />
  //   </div>
  // );
