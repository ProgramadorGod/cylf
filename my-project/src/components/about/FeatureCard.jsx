import React from "react";
import { Card } from "@/components/ui/card"; // Si no usas shadcn, elimina esto


const FeatureCard = ({ icon: Icon, title, description }) => {
return (
<div className="flex flex-col items-center text-center space-y-4 p-6 rounded-xl hover:bg-background/10 transition-colors">
<div className="p-4 rounded-full bg-accent/20 border-2 border-accent">
<Icon className="w-8 h-8 md:w-10 md:h-10 text-accent" />
</div>
<h3 className="text-xl font-semibold">{title}</h3>
<p className="text-foreground/80">{description}</p>
</div>
);
};


export default FeatureCard;