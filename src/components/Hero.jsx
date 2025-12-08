import Carousel from "./Carousel.jsx";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();
  const base = import.meta.env.BASE_URL || '/'; // to work locally and on GitHub
  const launch_slides = [
    {
      image: `${base}images/background.png`,
      title: "Supporting Cancer Caregivers",
      subtitle: "A digital resource made by cancer caregivers and healthcare professionals for cancer caregivers.",
      buttonText: "Find Out More",
      link: "/about",
    },
    {
      image: `${base}images/knowledgeLaunch.jpg`,
      title: "Cancer Information",
      subtitle: "Gain knowledge on cancer types and misconceptions.",
      buttonText: "Learn More",
      link: "/cancer",
    },
    {
      image: `${base}images/seekingSupportLaunch.png`,
      title: "Support",
      subtitle: "Get support and guidance on your journey.",
      buttonText: "Find Out More",
      link: "/seekingSupport",
    },
    {
      image: `${base}images/dailyCareLaunch.png`,
      title: "Daily Care",
      subtitle: "Find out more about managing your daily routine and the daily routine of patients.",
      buttonText: "Learn More",
      link: "/dailyCare",
    },
    {
      image: `${base}images/skillsTrainingLaunch.png`,
      title: "Skills Training",
      subtitle: "Learn more and gain new skills about how to provide patient care and support.",
      buttonText: "Find Out More",
      link: "/skillsTraining",
    },

    {
      image: `${base}images/traditionalMedicineLaunch.jpg`,
      title: "Traditional Medicine",
      subtitle: "Find out more about the advantages and disadvantages of using traditional medicine for cancer care.",
      buttonText: "Learn More",
      link: "/traditionalMedicine",
    },

    {
      image: `${base}images/nutritionLaunch.jpg`,
      title: "Nutrition",
      subtitle: "Learn about how we can support patients in maintaining a balanced diet with a cancer diagnosis.",
      buttonText: "Find Out More",
      link: "/nutrition",
    },

    {
      image: `${base}images/psychologicalSupportLaunch.jpg`,
      title: "Psychological Support",
      subtitle: "Find out more about your mental well-being and the well-being of the people you care for.",
      buttonText: "Learn More",
      link: "/psycInfo",
    },
  ];



  return (
    
    <div
      className="hero-section"
    >
      <Carousel slides={launch_slides} delay={5000} />
    </div>
  );
}
