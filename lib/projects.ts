import type { Experience } from "@/components/ExperienceCard";

export const projects: Experience[] = [
  {
    shareImage: "/images/share/robotic-arm.jpg",
    role: "NEEMAH · 5-DOF Robotic Arm",
    org: "Pick-and-Place Manipulator",
    place: "Cambridge, ON",
    period: "2026",
    bullets: [
      "Designed a 5-DOF robotic arm in SolidWorks, then 3D printed and assembled it from the ground up. The arm integrates four NEMA 17 steppers and two MG995 servos under Arduino-based control. The first four joints each run through a custom two-stage 28:1 planetary gearbox designed for this build, so one reduction unit covers every geared joint and only the housing changes to fit it. Calculated output torque is 8–13 N·m, depending on the joint.",
      "Developed NEEMAH OS, a local interface that bundles the arm's entire software stack (Arduino firmware, ROS 2, MoveIt 2, and RViz) into one easy-to-use control platform. Pick-and-place jobs are laid out as routes, and extra waypoints can be added between the pick and place points so the arm navigates around obstructions instead of moving straight through them.",
      "Conducted torque-load testing across the geared joints to validate actuator sizing, evaluating payload capacity, holding torque, and resistance to gear backlash. The results confirmed the arm could hold and move its payload without stalling the steppers or back-driving the gearboxes, closing the loop between the CAD design and the finished hardware.",
    ],
    tags: ["Inverse Kinematics", "Mechanical Design", "Motion Planning", "ROS 2", "SolidWorks", "Stepper Control"],
    image: {
      src: "/images-dec-06/robotarmthumbnail.jpg",
      alt: "NEEMAH 5-DOF robotic arm, completed build",
    },
    cardImage: {
      src: "/images-dec-06/robotarmthumbnail2.jpg",
      alt: "NEEMAH 5-DOF robotic arm, completed build",
    },
    video: {
      src: "/images-dec-06/robotarmvid.mp4",
      alt: "Robotic arm moving under stepper control",
    },
    wideVideo: {
      src: "/images-dec-06/robotarmvid2.mp4",
      alt: "NEEMAH robotic arm running a pick-and-place routine",
      aspect: "aspect-[1920/1032]",
    },
    wideImage: {
      src: "/images-dec-06/robotarmsolidworks.png",
      alt: "SolidWorks CAD model of the NEEMAH 5-DOF robotic arm",
      aspect: "aspect-[1920/1032]",
    },
    details: [
      {
        heading: "The Hardware",
        items: [
          { text: "4× NEMA 17 stepper motors controlled by an Arduino Uno R3, CNC Shield, and DRV8825 drivers" },
          { text: "2× MG995 servo motors controlled through a PCA9685 servo driver" },
          { text: "12V LiPo and dedicated 5V power supplies" },
          {
            text: "Custom two-stage planetary gearboxes driving the first four joints",
            link: { text: "(see gearbox project)", href: "/projects/two-stage-28-1-planetary-gearbox" },
          },
        ],
      },
      {
        heading: "The Software",
        items: [
          { label: "Arduino IDE", text: "Developed and flashed custom firmware for motor control" },
          { label: "ROS 2", text: "Robot Operating System framework for component communication" },
          { label: "MoveIt 2", text: "Motion planning and inverse kinematics" },
          { label: "RViz", text: "Visualizing and simulating the robotic arm before executing movements on hardware" },
          {
            label: "NEEMAH OS",
            text: "A custom control interface I developed with AI coding tools that brings the entire software stack together into one accessible, easy-to-use control platform",
          },
        ],
      },
    ],
    mediaAspect: "aspect-[4/5]",
  },
  {
    shareImage: "/images/share/gearbox.jpg",
    role: "Two-Stage 28:1 Planetary Gearbox",
    org: "Design, print, and validate",
    place: "Cambridge, ON",
    period: "2026",
    bullets: [
      "Two-stage compound planetary, 28:1 total ratio, built around a NEMA 17 input. Three planet gears per stage, six total. One reduction unit fits every joint of the arm, with only the housing changing to match each mounting pattern.",
      "Three PLA print iterations on an FDM printer. Each dialed in tolerance compensation for snug bearing press-fits off the bed, and trimmed gear-tooth contact area to cut friction without losing engagement.",
      "Calculated output torque of 8–13 N·m, depending on the joint. Load tested to ~70% mechanical efficiency, enough torque multiplication to hold each arm segment against its own weight and payload without back-driving.",
    ],
    tags: ["Design for Manufacturing", "Rapid Prototyping", "SolidWorks", "Tolerance Analysis", "Torque Analysis"],
    image: {
      src: "/images/box-ss-2.png",
      alt: "SolidWorks CAD view of the custom 28:1 planetary gearbox",
    },
    cardFit: "cover",
    cardRotate: 90,
    video: {
      src: "/images/gearbox-video.mp4",
      poster: "/images/gearbox-video-poster.jpg",
      alt: "3D-printed 28:1 planetary gearbox under torque load",
    },
    model3d: {
      src: "/gearbox.glb",
      alt: "Interactive 3D model of the two-stage 28:1 planetary gearbox",
      badge: "Interactive 3D",
      aspect: "aspect-[16/9]",
    },
    mediaAspect: "aspect-[4/5]",
  },
  {
    shareImage: "/images/share/drone.jpg",
    assembly: "drone",
    role: "8-Inch Autonomous Drone",
    org: "GPS Waypoint Navigation",
    place: "Cambridge, ON",
    period: "2026 · ongoing",
    bullets: [
      "Designed and fabricated a custom 8-inch FPV drone on a constrained budget, packaging the mechanical frame, electrical stack, and flight hardware into one airframe. The X-frame started in SolidWorks with custom propellers and a 3D-printed flight-controller adapter sized around the actual electronics stack.",
      "Integrated the flight controller, brushless propulsion, GPS, radio telemetry, and FPV camera: a SpeedyBee F405 AIO flight controller, RS2205 brushless motors, a 3S 2200 mAh LiPo, and a FlySky RC link. Every connection on the airframe was soldered by hand, from the ESC leads to the power distribution and receiver harness.",
      "Troubleshot and PID-tuned the drone in Betaflight over repeated crash, fix, and fly cycles. Each crash sent me back to the printer, the soldering iron, or the tuning tab, and those iterations took it from wobble to stable hover and controlled flight.",
      "Currently working on the autonomous portion. Once the drone could hold a stable hover, I moved to ArduPilot flight control and GPS telemetry for waypoint missions using onboard navigation. The goal from the start has been a drone that follows pre-planned routes without pilot input.",
    ],
    tags: ["ArduPilot", "Autonomous Navigation", "Embedded Systems", "PID Control", "Systems Integration"],
    image: {
      src: "/images/drone-1.jpg",
      alt: "8-inch autonomous waypoint quadcopter airframe",
      badge: "In Progress",
    },
    video: {
      src: "/images/drone-video.mp4",
      poster: "/images/drone-video-poster.jpg",
      alt: "8-inch quadcopter flight footage",
      badge: "In Progress",
      hasSound: true,
    },
    mediaAspect: "aspect-[9/16]",
  },
  {
    shareImage: "/images/share/exhaust.jpg",
    role: "Valvetronic Dual-Exit Exhaust",
    org: "Personal build",
    place: "Cambridge, ON",
    period: "2025",
    bullets: [
      "Designed a custom valvetronic-style flow-diverter in SolidWorks: a dual-exit exhaust with an RF-actuated valve for a cabin-controlled toggle between quiet and open modes.",
      "Modelled the full exhaust routing from cat-back through the diverter to both exits.",
      "Fabricating and installing the assembly end-to-end on my own vehicle. Currently ongoing.",
    ],
    tags: ["Fabrication", "RF Actuation", "SolidWorks", "Systems Integration"],
    image: {
      src: "/images/exhaust-full.jpg",
      alt: "SolidWorks render of the full valvetronic dual-exit exhaust assembly",
    },
    extraImages: [
      {
        src: "/images/exhaust-diverter.png",
        alt: "SolidWorks section view of the exhaust flow-diverter valve and its actuator",
        badge: "Section View",
      },
    ],
    imageLayout: "wide",
    cardFit: "contain",
  },
];

export function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getProject(s: string) {
  const idx = projects.findIndex((p) => slug(p.role) === s);
  if (idx === -1) return null;
  return { project: projects[idx], index: idx };
}
