"use client"

import { Header } from "@/components/layout";
import { HeroHome } from "@/components/sections";
import DashboardSection from "@/components/sections/Dashboard/DashboardSection";
import IntegrationsSection from "@/components/sections/integrations/IntegrationsSection";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import { globalSectionsStyles } from "@/styles/globalSectionsStyles";
import SvgTemplates from "@/svg/SvgTemplates";


export default function Home() {
  useScrollAnimation();
  
  return (
    <>
    <style>{globalSectionsStyles}</style>
      <Header />
      <HeroHome />

      <div className="sc-page">

        <SvgTemplates/>

        <IntegrationsSection/>

        <section className="sc-integrations__box" aria-hidden="true" />

        <DashboardSection/>

      </div>
    </>
  );
}
