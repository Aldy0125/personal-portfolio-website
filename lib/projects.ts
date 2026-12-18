export const categories=['All','Networking','Backend & AI','IoT'] as const
export type Category=typeof categories[number]
export type Project = {
  title:string, category:Exclude<Category,'All'>, repo:string, cover:string,
  summary:string, stack:string[], details:string[], imageAlt?:string
}
export const projects:Project[]=[
  {
    title:'NetConfig Auditor',category:'Networking',repo:'netconfig-auditor',cover:'network',
    summary:'Detecting configuration drift across a virtual network of three routers.',
    stack:['Python','Ansible','FRRouting','Containerlab','FastAPI','React'],
    details:[
      'A router can still be reachable even when its configuration has drifted. This academic team project compares each running FRRouting configuration with the intended state stored in version control.',
      'The lab connects two Linux hosts through three routers using OSPF. We use Ansible to apply changes, verify backup integrity, and test connectivity in both directions.',
      'In five controlled address-fault trials on the middle router, the lab recorded a mean service recovery time of 12.391 seconds. The repository contains the experiment reports and their test conditions.'
    ],
  },
  {
    title:'ESP32 Smart Monitoring',category:'IoT',repo:'IoT_Smart_Environment_Monitoring_-_Control_System',cover:'esp32',
    imageAlt:'An ESP32 breadboard prototype with a sensor, servo and indicator lights',
    summary:'An ESP32 publishes environmental readings and receives device commands over MQTT.',
    stack:['ESP32','C++','DHT22','MQTT','HiveMQ'],
    details:[
      'The DHT22 measures temperature and humidity. An ESP32 publishes both readings to a broker once per second so a dashboard can follow the environment remotely.',
      'Separate topics carry commands for the LED, servo, and NeoPixel ring. This keeps the sensor data stream independent from device control.'
    ],
  },
  {
    title:'AI Decision Flow',category:'Backend & AI',repo:'flyrank-mini-backend',cover:'flow',
    summary:'A visual editor for building AI workflows and reviewing the decisions behind each run.',
    stack:['Next.js','TypeScript','React Flow','Inngest','Groq','SQLite'],
    details:[
      'I built a visual editor that lets a user connect a question to two possible paths. Each node contains a prompt, and the application validates its answer before following the next connection.',
      'Inngest runs the workflow in the background. SQLite stores the execution history and node decisions so a user can retrace a run or see where it failed.'
    ],
  },
  {
    title:'LLM Usage & Billing',category:'Backend & AI',repo:'flyrank-capstone-metering-billing',cover:'metering',
    summary:'A multi-tenant API for recording token usage, enforcing quotas, and testing billing flows.',
    stack:['FastAPI','PostgreSQL','Stripe','Inngest','Pytest'],
    details:[
      'A client can retry the same request after a timeout. I used idempotency keys and transactional writes so a retry does not charge for the same usage twice.',
      'This FlyRank AI capstone calculates cost in integer micro-dollars, verifies Stripe test webhooks, and generates asynchronous usage reports.'
    ],
  },
  {
    title:'RFID Smart Lock',category:'IoT',repo:'RFID-SmartLock-System',cover:'rfid',
    imageAlt:'Arduino RFID reader and servo prototype',
    summary:'A card reader, an Arduino, and a servo model how an access decision becomes motion.',
    stack:['Arduino Uno','C++','MFRC522','SPI','Servo'],
    details:[
      'The microcontroller reads a card identifier through SPI, checks it against an allowed list, and uses the result to control the lock servo and status lights.',
      'This prototype demonstrates input, decision logic, and actuation. Card identifiers alone do not provide secure authentication for a production lock.'
    ],
  },
  {
    title:'GeoSense AI',category:'Backend & AI',repo:'GeoSense-AI',cover:'geosense',
    imageAlt:'Map and weather data in the GeoSense dashboard',
    summary:'A map-based dashboard for exploring earthquake and weather data from BMKG.',
    stack:['JavaScript','Leaflet','Node.js','Python','Scikit-learn'],
    details:[
      'I designed the dashboard to put earthquake locations, recent observations, and weather information in the same view. Readers can check the map before inspecting the records behind a chart.',
      'The project explores clustering and anomaly detection with open data. These features are for analysis and learning, not earthquake prediction.'
    ],
  }
]
