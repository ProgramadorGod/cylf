import React from "react";
import FeatureCard from "./FeatureCard";
import { features } from "./featuresData";


const AboutSection = () => {
return (
<section className="bg-card py-16 md:py-24">
<div className="section-container">
<div className="max-w-4xl mx-auto">
<h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 md:mb-12">
Quiénes <span className="text-accent">Somos</span>
</h2>


<p className="text-lg md:text-xl text-center mb-12 md:mb-16 leading-relaxed">
Somos una academia que entiende cómo aprenden los profesionales hoy.
Eliminamos lo innecesario y nos enfocamos en ayudarte a comunicarte con confianza.
<br />
<span className="text-accent font-semibold">
Sin tareas absurdas. Sin procesos eternos. Solo resultados reales.
</span>
</p>


<div className="grid sm:grid-cols-3 gap-6 md:gap-8">
{features.map((feature, index) => (
<FeatureCard key={index} {...feature} />
))}
</div>
</div>
</div>
</section>
);
};


export default AboutSection;