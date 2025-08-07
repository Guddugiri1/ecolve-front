// components/Features.tsx
import { FC } from "react";
import { CheckCircle, Percent, Repeat, Users, ShieldCheck, RotateCcw } from "lucide-react";

// Helper component to define the SVG gradient.
// It renders an invisible SVG that other icons can reference.
const IconGradient = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }}>
    <defs>
      <linearGradient id="promise-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
        {/* Your desired gradient colors */}
        <stop offset="0%" stopColor="#FEB16D" />
        <stop offset="100%" stopColor="#F47C3F" />
      </linearGradient>
    </defs>
  </svg>
);

const features = [
  { icon: CheckCircle, title: "100% Original" },
  { icon: Percent, title: "10% Off First Order" },
  { icon: Repeat, title: "Subscribe And Save More" },
  { icon: Users, title: "Refer A Friend" },
  { icon: ShieldCheck, title: "Secure Payments" },
  { icon: RotateCcw, title: "Easy Returns" },
];

const Features: FC = () => {
  return (
    <section className="w-full py-10 bg-background">
      {/* Add the gradient definition to the DOM so it can be referenced */}
      <IconGradient />

      <div className="max-w-7xl mx-auto grid grid-cols-2 px-4 sm:grid-cols-3 md:grid-cols-6 gap-8 text-center">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center space-y-3">
            {/* 
              - Remove 'text-accent'
              - Add the 'stroke' property pointing to our gradient's ID.
              - Lucide icons are stroke-based, so we apply the gradient to the stroke, not the fill.
            */}
            <feature.icon
              className="w-16 h-16"
              stroke="url(#icon-gradient)"
            />
            <p className="text-[15px] font-medium">{feature.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;