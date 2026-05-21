import { ServiceItem, TroubleshootIssue, Review } from './types';

export const SERVICES: ServiceItem[] = [
  {
    id: 's1',
    name: 'Refrigerator Repair & Maintenance',
    category: 'refrigerator',
    description: 'Quick recovery and tune-ups for Single Door, Double Door, Side-by-Side, and French Door refrigerators. We resolve cooling, leaking, freezer frost, and noise issues.',
    commonIssues: [
      'Not cooling or low cooling issues',
      'Gas shortage / Leakage detection & Gas refilling',
      'Compressor issues (rebooting, clicking noise, or failure)',
      'Defrost timer, sensor, or fan motor failure',
      'Water leakage from bottom or interior shelves',
      'Thermostat issues and electric PCB repairs'
    ],
    maintenanceTips: [
      'Keep the condenser coils clean (dust them off every 6 months).',
      'Maintain 2 to 3 inches of space between the fridge and the wall for proper air circulation.',
      'Check the door gasket; clean with warm water and soap to maintain a tight seal.',
      'Refrain from keeping the doors wide open for long durations.'
    ],
    image: '/src/assets/images/refrigerator_repair_1779351252138.png'
  },
  {
    id: 's2',
    name: 'Microwave Oven Repairing Services',
    category: 'microwave',
    description: 'Expert repair of Convection, Grill, and Solo Microwaves. Restore efficient heating, safe door operations, control buttons, and rotating turntables.',
    commonIssues: [
      'Microwave runs but is not heating (Magnetron check)',
      'Sparking or burning smell inside the microwave chamber',
      'Touchpad or control panels not working / selective buttons dead',
      'Turntable plate not rotating (motor or ring coupling repair)',
      'Sudden power-offs or fuse blowing on door close'
    ],
    maintenanceTips: [
      'Never run the microwave completely empty (it damages the magnetron).',
      'Use only microwave-safe containers (ceramic, glass, high-grade plastic). Avoid metallic containers.',
      'Wipe down spills immediately. Acidic or grease-covered walls cause paint chips and sparking.'
    ],
    image: '/src/assets/images/microwave_repair_1779351276614.png'
  },
  {
    id: 's3',
    name: 'Washing Machine Repairing Services',
    category: 'washing-machine',
    description: 'Top-tier repair and replacement for Front Load, Top Load, and Semi-Automatic washing machines. We fix spinning, water inlet/outlet, and excessive vibrations.',
    commonIssues: [
      'Washing machine not spinning or agitating',
      'Water inlet blockages or constant draining issues',
      'Loud vibrating noises during spin cycles (suspension rod failure)',
      'Door lock trigger error / Door sensor faulty',
      'Drain pump failure or debris filter cleaning',
      'Motherboard/PCB programming repairs'
    ],
    maintenanceTips: [
      'Do not overload the machine; laundry loads must be balanced.',
      'Clean the lint filter and bottom debris drain pump filter regularly.',
      'Keep the door or lid open after washes to prevent mildew and bad odors.'
    ],
    image: '/src/assets/images/washing_machine_repair_1779351294750.png'
  }
];

export const TROUBLESHOOTING_BASE: TroubleshootIssue[] = [
  {
    id: 't1',
    category: 'refrigerator',
    issue: 'Refrigerator is not cooling at all',
    symptoms: ['Compressor not running', 'Warm air inside', 'Fan runs but no cold air'],
    possibleCause: 'Compressor relay failure, blown fuse, thermistor breakdown, or refrigerant leakage.',
    recommendation: 'Check power socket first. If fan runs but compressor remains silent or is hot, it likely requires compressor relay/capacitor replacement or gas level check.',
    estimatedLabor: '₹450 - ₹1200 depending on part'
  },
  {
    id: 't2',
    category: 'refrigerator',
    issue: 'Freezer is freezing, bottom is warm',
    symptoms: ['Excessive ice in freezer', 'Fresh food compartment is warm', 'Frozen air ducts'],
    possibleCause: 'Automatic defrost system failure (defrost heater, thermal fuse, or timer malfunction).',
    recommendation: 'Turn off the refrigerator completely for 12 hours for manual ice melting. Call our technician to test the defrost heater and defrost sensor thermostat.',
    estimatedLabor: '₹400 - ₹800'
  },
  {
    id: 't3',
    category: 'microwave',
    issue: 'Microwave spins and lights up but does not heat',
    symptoms: ['Food is cold after run', 'Humming sound is louder than normal'],
    possibleCause: 'Blown high-voltage fuse, faulty high-voltage diode, or magnetron failure.',
    recommendation: 'Magnetron generates microwave energy. If it burns out, food will not heat. We replace safety fuses and high voltage diodes with genuine manufacturer spares.',
    estimatedLabor: '₹350 - ₹950'
  },
  {
    id: 't4',
    category: 'microwave',
    issue: 'Sparking inside the microwave chamber',
    symptoms: ['Bright blue arcs when running', 'Burn marks on chamber wall'],
    possibleCause: 'Damaged waveguide cover (mica card), metallic grease accumulation, or peeling interior paint.',
    recommendation: 'Stop using immediately to avoid fire. Clear grease buildup. We replace waveguide mica cards to restore insulation instantly.',
    estimatedLabor: '₹300 - ₹600'
  },
  {
    id: 't5',
    category: 'washing-machine',
    issue: 'Machine vibrating and making loud noises during spin',
    symptoms: ['Machine moves out of place', 'Violent thumping noise during final spin'],
    possibleCause: 'Worn out suspension rods, unbalanced leg screws, or drum bearing wear.',
    recommendation: 'Ensure your machine is on a completely flat, level floor. If leveling doesn\'t help, the suspension shock dampers require replacing to prevent drum damage.',
    estimatedLabor: '₹400 - ₹1100'
  },
  {
    id: 't6',
    category: 'washing-machine',
    issue: 'Washing machine does not spin or drain water',
    symptoms: ['Dirty soap water remains in drum', 'Spin cycle never triggers or stays stuck'],
    possibleCause: 'Clogged drain pump filter, faulty drain actuator, broken belt, or door switch malfunction.',
    recommendation: 'Clean the bottom corner drain filter safely. If the pump is hum-buzzing but not sucking, it might have coins/hairpins stuck or pump motor winding failure.',
    estimatedLabor: '₹350 - ₹900'
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Rahul Deshmukh',
    stars: 5,
    comment: 'Very professional. My double door refrigerator was not cooling. The expert came to Chawani within 2 hours, diagnosed the gas leakage, repaired it, and did gas charging. Honest service at honest rates.',
    appliance: 'Samsung Double Door Refrigerator',
    date: 'May 10, 2026',
    verified: true
  },
  {
    id: 'r2',
    author: 'Smita Kulkarni',
    stars: 5,
    comment: 'Microwave convection started giving sparks inside the chamber. Balaji Repairing technicians replaced the mica sheets and cleaned the walls. Working perfectly like brand new now. Highly recommended in Sambhajinagar!',
    appliance: 'LG Convection Microwave',
    date: 'May 16, 2026',
    verified: true
  },
  {
    id: 'r3',
    author: 'Karan Malhotra',
    stars: 5,
    comment: 'Washing machine spin motor was fully locked and making sound. They repaired the PCB and replaced the spin belt quickly. Great experience, very transparent service.',
    appliance: 'IFB Front Load Washing Machine',
    date: 'April 28, 2026',
    verified: true
  }
];
