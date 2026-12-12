import type { IconName } from "./data";

/**
 * Product catalogue. Groups are parent categories; products are the
 * sub-products that customers can add to the cart.
 *
 * Source: Proline Master Handbook, sections 02-10 and 26, plus the
 * mechanical group defined in the product brief (bearings, gears, belts,
 * couplings, chains). Descriptions are general guidance only. Make, model,
 * rating and availability are confirmed per enquiry, never assumed here.
 */

/**
 * `image` is optional. Set it to a path under /public (for example
 * "/images/products/auto-plc.jpg") or a full https URL. Leave it out to show
 * the neutral placeholder.
 */
export type Product = {
  id: string;
  name: string;
  description: string;
  image?: string;
  /** Set only in the live catalogue from the backend. */
  partNumber?: string;
  /** Returned only when the brand is authorised for public display. */
  brand?: string;
  leadTime?: string;
};

export type ProductGroup = {
  slug: string;
  title: string;
  icon: IconName;
  summary: string;
  image?: string;
  products: Product[];
};

/**
 * URL segment of the shell page that serves categories added in the admin after
 * the last build. Must match the reserved slug in the backend (RESERVED_SLUGS).
 */
export const SHELL_CATEGORY = "_shell";

export const PRODUCT_GROUPS: ProductGroup[] = [
  {
    slug: "automation",
    title: "Industrial Automation Components",
    icon: "cpu",
    summary: "PLCs, HMIs, drives, motion control, I/O and industrial networks.",
    products: [
      { id: "auto-plc", name: "PLCs", description: "Programmable logic controllers for machine sequencing, I/O handling and control logic." },
      { id: "auto-hmi", name: "HMI operator panels", description: "Touch operator interfaces for machine status, alarms, recipes and diagnostics." },
      { id: "auto-vfd", name: "Variable frequency drives (VFD)", description: "Speed and torque control for AC motors, sized by motor nameplate current and duty." },
      { id: "auto-servo", name: "Servo drives and motors", description: "Closed-loop position, speed and torque control for motion applications." },
      { id: "auto-motion", name: "Motion controllers", description: "Coordinated motion and positioning control for multi-axis machines." },
      { id: "auto-io", name: "Remote I/O and expansion modules", description: "Digital and analogue input and output modules for PLC systems." },
      { id: "auto-network", name: "Industrial network switches and gateways", description: "Ethernet switches and protocol gateways for common industrial networks." },
    ],
  },
  {
    slug: "electrical",
    title: "Electrical Components & Protection",
    icon: "bolt",
    summary: "Circuit protection, contactors, relays, operator controls, power supplies and panel wiring accessories.",
    products: [
      { id: "elec-mcb", name: "Miniature circuit breakers (MCB)", description: "Overcurrent and short-circuit protection for final circuits." },
      { id: "elec-mccb", name: "MCCB and ACB", description: "Moulded-case and air circuit breakers for feeder and main protection." },
      { id: "elec-rcd", name: "RCCB, ELCB and RCBO", description: "Residual-current devices for earth-leakage and personnel protection." },
      { id: "elec-contactor", name: "Contactors and motor starters", description: "Switching for motors and power loads, selected by utilisation category and coil voltage." },
      { id: "elec-overload", name: "Overload relays", description: "Thermal or electronic motor overload and phase-loss protection." },
      { id: "elec-relays", name: "Control relays and timers", description: "Interface relays, timers and counters for control circuits." },
      { id: "elec-signalling", name: "Push buttons, selector switches and emergency stops", description: "Operator controls and emergency-stop devices with defined contact configurations." },
      { id: "elec-indicators", name: "Indicator lamps and tower lights", description: "Status signalling for machine states and alarms." },
      { id: "elec-psu", name: "Power supplies, SMPS and UPS", description: "DC power supplies, DC-DC converters and UPS units, checked for ripple, hold-up time and derating." },
      { id: "elec-terminals", name: "Terminal blocks, DIN rails and cable accessories", description: "Terminal blocks, DIN rails, cable ducts, glands, ferrules and lugs." },
      { id: "elec-meters", name: "Energy meters and surge protection", description: "Energy metering and surge protective devices for panel protection." },
    ],
  },
  {
    slug: "pneumatics",
    title: "Pneumatic Components & Compressed Air",
    icon: "cog",
    summary: "Air preparation, cylinders, valves, vacuum equipment and tubing.",
    products: [
      { id: "pneu-frl", name: "FRL units", description: "Filter, regulator and lubricator units for air preparation." },
      { id: "pneu-cylinders", name: "Pneumatic cylinders", description: "ISO profile, tie-rod, compact, guided and rodless cylinders." },
      { id: "pneu-valves", name: "Solenoid and directional valves", description: "3/2, 5/2 and 5/3 valves with a range of coil voltages and port sizes." },
      { id: "pneu-flow", name: "Flow control and check valves", description: "Speed control and one-way valves for actuator circuits." },
      { id: "pneu-vacuum", name: "Vacuum ejectors and suction pads", description: "Vacuum generation and workpiece holding for handling applications." },
      { id: "pneu-tubing", name: "Tubing and push-in fittings", description: "Pneumatic tubing and fittings, selected by outside diameter and pressure rating." },
    ],
  },
  {
    slug: "hydraulics",
    title: "Hydraulic Components & Power Systems",
    icon: "shield",
    summary: "Power packs, pumps, cylinders, valves, filtration, accumulators and hoses.",
    products: [
      { id: "hyd-powerpack", name: "Hydraulic power packs", description: "Hydraulic power units with pump, motor, reservoir and filtration." },
      { id: "hyd-pumps", name: "Hydraulic pumps and motors", description: "Gear, vane and piston designs, selected by flow, pressure and speed." },
      { id: "hyd-cylinders", name: "Hydraulic cylinders", description: "Bore, rod and stroke specified for load, mounting and side-loading conditions." },
      { id: "hyd-valves", name: "Directional, pressure and flow valves", description: "Valves that route flow, limit pressure and regulate actuator speed." },
      { id: "hyd-filters", name: "Hydraulic filters", description: "Suction, pressure and return-line filtration with defined micron ratings." },
      { id: "hyd-accumulators", name: "Accumulators and oil coolers", description: "Energy storage and fluid cooling for hydraulic circuits." },
      { id: "hyd-hoses", name: "Hoses, fittings and seals", description: "Hydraulic hoses, couplings and seals rated for pressure, temperature and fluid." },
    ],
  },
  {
    slug: "mechanical",
    title: "Mechanical Components",
    icon: "wrench",
    summary: "Bearings, gears and gearboxes, motors, belts and pulleys, couplings and chains.",
    products: [
      { id: "mech-bearings", name: "Bearings", description: "Ball, roller and pillow-block bearings for rotating shafts." },
      { id: "mech-gears", name: "Gears and gearboxes", description: "Spur, helical and worm gearboxes for speed and torque conversion." },
      { id: "mech-motors", name: "Motors and gearmotors", description: "AC and DC motors and gearmotors. Confirm nameplate ratings before selection." },
      { id: "mech-belts", name: "Belts and pulleys", description: "V-belts, timing belts and pulleys for power transmission." },
      { id: "mech-couplings", name: "Shaft couplings", description: "Flexible, jaw and disc couplings that accommodate shaft misalignment." },
      { id: "mech-chains", name: "Chains and sprockets", description: "Roller chains and sprockets for conveyor and drive applications." },
    ],
  },
  {
    slug: "hardware",
    title: "Industrial Hardware & Fasteners",
    icon: "panel",
    summary: "Fasteners, nuts and washers, anchoring, hinges and locks, handles, casters and brackets.",
    products: [
      { id: "hw-fasteners", name: "Bolts, screws and studs", description: "Hex bolts, socket-head cap screws, self-tapping screws and threaded rods." },
      { id: "hw-nuts", name: "Nuts and washers", description: "Hex, nyloc and flange nuts with flat, spring and tooth-lock washers." },
      { id: "hw-anchors", name: "Anchors and mounting hardware", description: "Wedge, chemical and sleeve anchors, plus pipe and cable clamps." },
      { id: "hw-hinges", name: "Hinges, latches and locks", description: "Panel and enclosure hinges, latches, cam locks and compression locks." },
      { id: "hw-handles", name: "Handles and knobs", description: "Pull and recessed handles, clamping levers, knobs and handwheels." },
      { id: "hw-casters", name: "Casters, levelling feet and anti-vibration mounts", description: "Machine mobility and vibration isolation components." },
      { id: "hw-conveyor", name: "Conveyor rollers and ball transfer units", description: "Rollers and transfer units for material handling lines." },
      { id: "hw-brackets", name: "Brackets, channels and clamps", description: "L, U and gusset brackets, slotted angles and strut channels." },
      { id: "hw-small", name: "Keys, pins, circlips and springs", description: "Keys, dowel pins, circlips, springs and cotter pins." },
    ],
  },
  {
    slug: "sensors",
    title: "Sensors & Instrumentation",
    icon: "search",
    summary: "Proximity, photoelectric and ultrasonic sensors, limit switches, encoders and process instruments.",
    products: [
      { id: "sens-proximity", name: "Proximity sensors", description: "Inductive and capacitive sensors with PNP or NPN outputs." },
      { id: "sens-photo", name: "Photoelectric and ultrasonic sensors", description: "Through-beam, retro-reflective, diffuse and ultrasonic sensing." },
      { id: "sens-limit", name: "Limit switches and encoders", description: "Mechanical position feedback and rotary or linear encoders." },
      { id: "sens-instruments", name: "Pressure, temperature, flow and level instruments", description: "Transmitters with 4-20 mA, 0-10 V or pulse outputs." },
    ],
  },
];

const productIndex = new Map<string, { product: Product; group: ProductGroup }>();
for (const group of PRODUCT_GROUPS) {
  for (const product of group.products) {
    productIndex.set(product.id, { product, group });
  }
}

export function findGroup(slug: string): ProductGroup | undefined {
  return PRODUCT_GROUPS.find((g) => g.slug === slug);
}

export function findProduct(
  id: string,
): { product: Product; group: ProductGroup } | undefined {
  return productIndex.get(id);
}
