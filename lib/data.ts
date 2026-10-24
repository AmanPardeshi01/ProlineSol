export type IconName =
  | "cpu"
  | "cog"
  | "bolt"
  | "wrench"
  | "shield"
  | "leaf"
  | "panel"
  | "calendar"
  | "alert"
  | "report"
  | "search"
  | "phone"
  | "mail"
  | "pin"
  | "user"
  | "globe"
  | "clock";

export type Service = {
  slug: string;
  icon: IconName;
  title: string;
  short: string;
  intro: string;
  items: string[];
};

/** The five detailed service pages (clean URLs). */
export const SERVICES: Service[] = [
  {
    slug: "industrial-automation",
    icon: "cpu",
    title: "PLC, HMI, VFD & Servo Automation",
    short:
      "Programming, commissioning and logic modification for PLC, HMI, VFD and servo systems.",
    intro:
      "We design, program and commission control systems that make machines faster, more consistent and easier to operate, working with the major PLC, HMI, drive and servo platforms used across Indian industry.",
    items: [
      "PLC programming, logic modification and troubleshooting",
      "HMI / SCADA screen design, alarm and recipe management",
      "VFD selection, parameter setting and commissioning",
      "Servo and motion control integration",
      "Backup, documentation and program restoration",
      "Operator and maintenance team training",
    ],
  },
  {
    slug: "industrial-maintenance",
    icon: "wrench",
    title: "Industrial Maintenance Services",
    short:
      "Preventive maintenance, breakdown support and Annual Maintenance Contracts.",
    intro:
      "Hands-on maintenance backed by decades of shop-floor experience. We keep your electrical and control systems healthy and respond fast when something stops.",
    items: [
      "Preventive and predictive maintenance schedules",
      "Rapid breakdown diagnosis and repair",
      "Industrial electrical maintenance and testing",
      "Thermography and connection health checks",
      "Spare parts planning and obsolescence advice",
      "Customised AMC packages with reporting",
    ],
  },
  {
    slug: "control-panel-solutions",
    icon: "panel",
    title: "Engineering & Control Panel Solutions",
    short:
      "Machine modifications, panel retrofits and electrical engineering projects.",
    intro:
      "From a single machine modification to a complete panel retrofit, we deliver neat, safe and well-documented engineering that is easy to maintain for years.",
    items: [
      "Control panel design, wiring and retrofit",
      "Machine modification and upgrade projects",
      "Replacement of obsolete controllers and drives",
      "Electrical drawings and as-built documentation",
      "Cable routing, earthing and panel layout improvement",
      "Testing, FAT and on-site commissioning",
    ],
  },
  {
    slug: "energy-saving-solutions",
    icon: "leaf",
    title: "Energy Saving & Utility Optimization",
    short:
      "Pump and fan automation, compressed-air leak detection and utility optimisation.",
    intro:
      "Energy is one of the largest controllable costs in a plant. We find waste, fix it and help you measure the savings.",
    items: [
      "Pump and fan automation with VFDs",
      "Compressed-air leak detection and repair",
      "Load and power-quality assessment",
      "Compressor and utility sequencing",
      "Idle-time shutdown and standby control",
      "Energy monitoring and savings reports",
    ],
  },
  {
    slug: "low-cost-automation",
    icon: "shield",
    title: "Low-Cost Automation & Machine Safety",
    short:
      "Sensor integration, poka-yoke and practical safety improvements.",
    intro:
      "Not every improvement needs a big budget. Smart sensors, simple logic and mistake-proofing deliver quick payback on quality, speed and operator safety.",
    items: [
      "Sensor integration and part-presence checks",
      "Poka-yoke / mistake-proofing devices",
      "Light curtains, interlocks and guarding",
      "Emergency stop and safety relay upgrades",
      "Semi-automatic to automatic conversions",
      "Counters, indicators and andon systems",
    ],
  },
];

/** Six cards shown on the home page. */
export const HOME_SERVICES: {
  icon: IconName;
  title: string;
  text: string;
  href: string;
}[] = [
  {
    icon: "cpu",
    title: "PLC, HMI, VFD & Servo Automation",
    text: "Programming, commissioning and upgrades for modern control systems.",
    href: "/industrial-automation",
  },
  {
    icon: "cog",
    title: "Machine Automation & Modification",
    text: "Retrofit and modify machines to improve speed, quality and reliability.",
    href: "/control-panel-solutions",
  },
  {
    icon: "bolt",
    title: "Industrial Electrical Maintenance",
    text: "Safe, dependable upkeep of motors, drives, panels and distribution.",
    href: "/industrial-maintenance",
  },
  {
    icon: "wrench",
    title: "Preventive Maintenance & Breakdown Support",
    text: "Scheduled care plus fast response when production is at risk.",
    href: "/industrial-maintenance",
  },
  {
    icon: "shield",
    title: "Low-Cost Automation & Safety Solutions",
    text: "High-payback sensors, poka-yoke and safety upgrades.",
    href: "/low-cost-automation",
  },
  {
    icon: "leaf",
    title: "Energy Conservation & Utility Optimization",
    text: "Cut power and compressed-air waste without hurting output.",
    href: "/energy-saving-solutions",
  },
];

export const WHY_US = [
  "Practical solutions that work on the shop floor",
  "Relentless focus on machine uptime",
  "Customized automation for your process",
  "Safety-oriented in everything we do",
  "Responsive support when you need it",
  "Long-term relationships, not one-off jobs",
];

export const VALUES = [
  "Safety First",
  "Quality & Reliability",
  "Customer Focus",
  "Integrity & Transparency",
  "Continuous Improvement",
  "Energy Efficiency",
];

export const INDUSTRIES: { title: string; text: string; image: string }[] = [
  {
    title: "Automotive & Auto Components",
    text: "Press lines, machining cells, assembly and testing equipment.",
    image:
      "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=800&q=70",
  },
  {
    title: "Plastic Processing & Injection Moulding",
    text: "Injection moulding machines, chillers, hoppers and auxiliaries.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=70",
  },
  {
    title: "Sheet Metal & Fabrication",
    text: "CNC, laser, press brake and welding automation.",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=70",
  },
  {
    title: "Assembly & Packaging Lines",
    text: "Conveyors, sensors, labelling and end-of-line packaging.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=70",
  },
  {
    title: "Industrial Equipment Manufacturing",
    text: "Control systems for special-purpose machines and OEM equipment.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=70",
  },
  {
    title: "Electrical & Electronics",
    text: "Panel building, testing and clean-process production equipment.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=70",
  },
];

export type CaseStudy = {
  title: string;
  industry: string;
  category: "Automation" | "Maintenance" | "Energy Saving";
  challenge: string;
  solution: string;
  results: { label: string; before: string; after: string }[];
};

/** Placeholder case studies – replace figures with real project data. */
export const CASE_STUDIES: CaseStudy[] = [
  {
    title: "PLC Retrofit of a Legacy Assembly Machine",
    industry: "Automotive & Auto Components",
    category: "Automation",
    challenge:
      "An ageing relay-based assembly machine suffered frequent stoppages, had no fault indication and spares were no longer available.",
    solution:
      "Replaced relay logic with a PLC, added an HMI with alarm messages, introduced sensor-based part checks and documented the new program and drawings.",
    results: [
      { label: "Cycle time", before: "18 sec", after: "13 sec" },
      { label: "Monthly breakdown hours", before: "30 hrs", after: "6 hrs" },
      { label: "Rejections", before: "3.5%", after: "0.8%" },
    ],
  },
  {
    title: "Preventive Maintenance Programme for Moulding Shop",
    industry: "Plastic Processing & Injection Moulding",
    category: "Maintenance",
    challenge:
      "Unplanned electrical failures on injection moulding machines were causing missed deliveries and overtime.",
    solution:
      "Implemented a scheduled inspection plan with thermography, drive and heater checks, critical spares planning and monthly reporting under an AMC.",
    results: [
      { label: "Unplanned stoppages / month", before: "14", after: "4" },
      { label: "Mean time to repair", before: "3.5 hrs", after: "1.2 hrs" },
      { label: "Machine availability", before: "86%", after: "95%" },
    ],
  },
  {
    title: "VFD Automation & Air-Leak Programme",
    industry: "Sheet Metal & Fabrication",
    category: "Energy Saving",
    challenge:
      "Cooling pumps ran at full speed continuously and compressed-air leaks forced compressors to run at high load.",
    solution:
      "Installed VFDs with pressure-based control on pumps, ran an ultrasonic leak survey, repaired leaks and set up idle-time shutdown logic.",
    results: [
      { label: "Pump power use", before: "100%", after: "58%" },
      { label: "Compressor load hours", before: "20 hrs/day", after: "14 hrs/day" },
      { label: "Estimated payback", before: "–", after: "< 9 months" },
    ],
  },
];

export const AMC_FEATURES: {
  icon: IconName;
  title: string;
  text: string;
}[] = [
  {
    icon: "calendar",
    title: "Scheduled Inspections",
    text: "Planned visits at agreed intervals covering panels, drives, motors, sensors and safety devices.",
  },
  {
    icon: "wrench",
    title: "Preventive Maintenance",
    text: "Cleaning, tightening, testing and parameter backups that catch problems before they stop production.",
  },
  {
    icon: "alert",
    title: "Breakdown Assistance",
    text: "Priority response and on-site support when a machine stops, with defined response targets.",
  },
  {
    icon: "report",
    title: "Maintenance Reporting",
    text: "Clear visit reports with findings, actions taken and recommendations for upcoming work.",
  },
];

export const AMC_PLANS = [
  {
    name: "Essential",
    text: "Periodic inspection visits and basic preventive maintenance for smaller plants.",
    points: ["Quarterly inspection visits", "Visit report", "Phone support"],
  },
  {
    name: "Standard",
    text: "Our most popular plan combining regular care with priority breakdown support.",
    points: [
      "Monthly inspection visits",
      "Preventive maintenance checklist",
      "Priority breakdown response",
      "Monthly report",
    ],
    featured: true,
  },
  {
    name: "Comprehensive",
    text: "Full-coverage plan tailored to critical production lines and larger facilities.",
    points: [
      "Fortnightly visits",
      "Predictive checks & thermography",
      "Critical spares planning",
      "Dedicated engineer & KPI reporting",
    ],
  },
];
