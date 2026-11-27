import type { SimpleErrorCode, SimpleTip } from "./simple-calc";

export type Lang = "kn" | "en";

type Text = {
  title: string;
  intro: string;
  langLabel: string;
  borewellDepth: string;
  borewellDepthHint: string;
  motorDepth: string;
  motorDepthHint: string;
  pipeDistance: string;
  pipeDistanceHint: string;
  tankHeight: string;
  tankHeightHint: string;
  pipeSize: string;
  pipeSizeHint: string;
  inch: string;
  pipeType: string;
  pipePlastic: string;
  pipeGi: string;
  water: string;
  waterHint: string;
  minutes: string;
  otherMinutes: string;
  submit: string;
  working: string;
  fixFields: string;
  emptyTitle: string;
  emptyBody: string;
  motorNeeded: string;
  hp: string;
  tooBig: string;
  tooBigBody: string;
  calcSays: (hp: string) => string;
  liftTitle: string;
  liftDepth: string;
  liftTank: string;
  liftPipe: string;
  liftTotal: string;
  ft: string;
  waterGiven: string;
  perMinute: string;
  perHour: string;
  electricity: string;
  unitsPerHour: string;
  tipsTitle: string;
  tips: Record<SimpleTip, string>;
  assumptionsTitle: string;
  assumptions: string[];
  disclaimer: string;
  advancedLink: string;
  errors: Record<SimpleErrorCode, string>;
  apiDown: string;
};

const kn: Text = {
  title: "ಮೋಟಾರ್ ಎಷ್ಟು HP ಬೇಕು?",
  intro: "ನಿಮ್ಮ ಬೋರ್‌ವೆಲ್ ಬಗ್ಗೆ ಕೆಲವು ವಿವರಗಳನ್ನು ಅಡಿಗಳಲ್ಲಿ ತುಂಬಿ. ಎಷ್ಟು HP ಮೋಟಾರ್ ಬೇಕು ಎಂದು ನಾವು ಹೇಳುತ್ತೇವೆ.",
  langLabel: "ಭಾಷೆ",
  borewellDepth: "ಬೋರ್‌ವೆಲ್ ಆಳ (ಅಡಿ)",
  borewellDepthHint: "ಬೋರ್ ಕೊರೆಸಿದ ಒಟ್ಟು ಆಳ. ಉದಾ: 600",
  motorDepth: "ಮೋಟಾರ್ ಇಳಿಸಿರುವ ಆಳ (ಅಡಿ)",
  motorDepthHint: "ಪೈಪ್‌ಗಳ ಸಂಖ್ಯೆ × ಒಂದು ಪೈಪ್ ಉದ್ದ. ಉದಾ: 20 ಪೈಪ್ × 20 ಅಡಿ = 400",
  pipeDistance: "ಬೋರ್‌ನಿಂದ ಹೊಲ / ಟ್ಯಾಂಕ್‌ಗೆ ಪೈಪ್ ಉದ್ದ (ಅಡಿ)",
  pipeDistanceHint: "ನೆಲದ ಮೇಲೆ ಹಾಕಿರುವ ಪೈಪ್ ಉದ್ದ. ಉದಾ: 300",
  tankHeight: "ಟ್ಯಾಂಕ್ ಎತ್ತರ (ಅಡಿ)",
  tankHeightHint: "ನೇರವಾಗಿ ಹೊಲಕ್ಕೆ ಹೋದರೆ 0. ಮೇಲಿನ ಟ್ಯಾಂಕ್ ಆದರೆ ಅದರ ಎತ್ತರ.",
  pipeSize: "ಪೈಪ್ ಗಾತ್ರ",
  pipeSizeHint: "ಮೋಟಾರ್‌ನಿಂದ ಮೇಲೆ ಬರುವ ಪೈಪ್ ಗಾತ್ರ",
  inch: "ಇಂಚು",
  pipeType: "ಪೈಪ್ ಬಗೆ",
  pipePlastic: "HDPE / PVC (ಪ್ಲಾಸ್ಟಿಕ್)",
  pipeGi: "GI (ಕಬ್ಬಿಣ)",
  water: "ಎಷ್ಟು ನೀರು ಬೇಕು?",
  waterHint: "1000 ಲೀಟರ್ ಟ್ಯಾಂಕ್ ಎಷ್ಟು ನಿಮಿಷದಲ್ಲಿ ತುಂಬಬೇಕು?",
  minutes: "ನಿಮಿಷ",
  otherMinutes: "ಬೇರೆ ನಿಮಿಷ",
  submit: "ಲೆಕ್ಕ ಹಾಕಿ",
  working: "ಲೆಕ್ಕ ಹಾಕಲಾಗುತ್ತಿದೆ...",
  fixFields: "ಕೆಂಪು ಬಣ್ಣದ ವಿವರಗಳನ್ನು ಸರಿಪಡಿಸಿ.",
  emptyTitle: "ಇನ್ನೂ ಲೆಕ್ಕ ಹಾಕಿಲ್ಲ",
  emptyBody: "ವಿವರಗಳನ್ನು ತುಂಬಿ \"ಲೆಕ್ಕ ಹಾಕಿ\" ಒತ್ತಿ.",
  motorNeeded: "ಬೇಕಾದ ಮೋಟಾರ್",
  hp: "HP",
  tooBig: "30 HP ಗಿಂತ ಹೆಚ್ಚು",
  tooBigBody: "ಇಷ್ಟು ದೊಡ್ಡ ಮೋಟಾರ್ ಸಾಮಾನ್ಯವಲ್ಲ. ನೀರಿನ ಪ್ರಮಾಣ ಕಡಿಮೆ ಮಾಡಿ ಅಥವಾ ದೊಡ್ಡ ಪೈಪ್ ಬಳಸಿ, ಮತ್ತು ಎಂಜಿನಿಯರ್ ಸಲಹೆ ಪಡೆಯಿರಿ.",
  calcSays: (hp) => `ಲೆಕ್ಕದ ಪ್ರಕಾರ ಸುಮಾರು ${hp} HP ಬೇಕು (10% ಹೆಚ್ಚುವರಿ ಸೇರಿಸಿ). ಮುಂದಿನ ಮಾರುಕಟ್ಟೆ ಗಾತ್ರ ಮೇಲೆ ತೋರಿಸಲಾಗಿದೆ.`,
  liftTitle: "ಮೋಟಾರ್ ನೀರನ್ನು ಎಷ್ಟು ಎತ್ತಬೇಕು?",
  liftDepth: "ಬೋರ್ ಒಳಗಿನಿಂದ ನೆಲದವರೆಗೆ",
  liftTank: "ನೆಲದಿಂದ ಟ್ಯಾಂಕ್‌ವರೆಗೆ",
  liftPipe: "ಪೈಪ್‌ನಲ್ಲಿ ಘರ್ಷಣೆಯ ನಷ್ಟ",
  liftTotal: "ಒಟ್ಟು",
  ft: "ಅಡಿ",
  waterGiven: "ಬರುವ ನೀರು",
  perMinute: "ಲೀಟರ್ / ನಿಮಿಷ",
  perHour: "ಲೀಟರ್ / ಗಂಟೆ",
  electricity: "ವಿದ್ಯುತ್ ಬಳಕೆ",
  unitsPerHour: "ಯೂನಿಟ್ / ಗಂಟೆ",
  tipsTitle: "ಸಲಹೆಗಳು",
  tips: {
    bigger_pipe:
      "ಪೈಪ್ ಚಿಕ್ಕದಾಗಿದೆ. ಹೆಚ್ಚು ವಿದ್ಯುತ್ ಘರ್ಷಣೆಯಲ್ಲಿ ವ್ಯರ್ಥವಾಗುತ್ತಿದೆ. ಒಂದು ಗಾತ್ರ ದೊಡ್ಡ ಪೈಪ್ ಬಳಸಿದರೆ ಚಿಕ್ಕ ಮೋಟಾರ್ ಸಾಕಾಗಬಹುದು.",
    pipe_too_big:
      "ಈ ನೀರಿನ ಪ್ರಮಾಣಕ್ಕೆ ಪೈಪ್ ದೊಡ್ಡದಾಗಿದೆ. ನೀರು ನಿಧಾನವಾಗಿ ಹರಿದು ಮಣ್ಣು ಪೈಪ್‌ನಲ್ಲಿ ಕೂರಬಹುದು.",
    very_big_motor:
      "ಮೋಟಾರ್ ತುಂಬಾ ದೊಡ್ಡದಾಗಿದೆ. ಬೋರ್ ಇಷ್ಟು ನೀರು ಕೊಡುತ್ತದೆಯೇ ಎಂದು ಪರೀಕ್ಷಿಸಿ, ಮತ್ತು ಖರೀದಿಸುವ ಮೊದಲು ಡೀಲರ್ ಅಥವಾ ಎಂಜಿನಿಯರ್ ಜೊತೆ ಮಾತನಾಡಿ.",
  },
  assumptionsTitle: "ಈ ಲೆಕ್ಕ ಹೇಗೆ ಮಾಡಲಾಗಿದೆ",
  assumptions: [
    "ಸುರಕ್ಷತೆಗಾಗಿ, ನೀರು ಮೋಟಾರ್‌ವರೆಗೂ ಇಳಿಯಬಹುದು ಎಂದು ಊಹಿಸಲಾಗಿದೆ. ನೀರು ಮೇಲಿದ್ದರೆ ಸ್ವಲ್ಪ ಕಡಿಮೆ HP ಸಾಕಾಗಬಹುದು.",
    "ಪಂಪ್ ದಕ್ಷತೆ 60% ಮತ್ತು ಮೋಟಾರ್ ದಕ್ಷತೆ 80% ಎಂದು ಊಹಿಸಲಾಗಿದೆ. ಹಳೆಯ ಮೋಟಾರ್‌ಗೆ ಹೆಚ್ಚು ವಿದ್ಯುತ್ ಬೇಕು.",
    "ಪೈಪ್ ಒಳ ಅಳತೆ ಸಾಮಾನ್ಯ ಮೌಲ್ಯ. ಕಂಪನಿ ಮತ್ತು ಪೈಪ್ ದರ್ಜೆಯ ಪ್ರಕಾರ ಸ್ವಲ್ಪ ಬದಲಾಗುತ್ತದೆ.",
    "ಬೋರ್ ನೀವು ಕೇಳಿದಷ್ಟು ನೀರು ಕೊಡುತ್ತದೆ ಎಂದು ಊಹಿಸಲಾಗಿದೆ.",
  ],
  disclaimer:
    "ಇದು ಅಂದಾಜು ಮಾತ್ರ. ಮೋಟಾರ್ ಖರೀದಿಸುವ ಮೊದಲು ಕಂಪನಿಯ ಪಂಪ್ ಚಾರ್ಟ್ ನೋಡಿ ಮತ್ತು ಡೀಲರ್ ಅಥವಾ ತಂತ್ರಜ್ಞರಿಂದ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
  advancedLink: "ಎಂಜಿನಿಯರ್‌ಗಳಿಗಾಗಿ ವಿವರವಾದ ಕ್ಯಾಲ್ಕುಲೇಟರ್",
  errors: {
    required: "ಇದನ್ನು ತುಂಬಿ.",
    number: "ಸರಿಯಾದ ಸಂಖ್ಯೆ ಬರೆಯಿರಿ.",
    positive: "0 ಗಿಂತ ಹೆಚ್ಚು ಇರಬೇಕು.",
    not_negative: "0 ಅಥವಾ ಹೆಚ್ಚು ಇರಬೇಕು.",
    too_deep: "ಇದು ತುಂಬಾ ಆಳ. ಸಂಖ್ಯೆ ಪರೀಕ್ಷಿಸಿ.",
    motor_below_bottom: "ಮೋಟಾರ್ ಆಳ ಬೋರ್‌ವೆಲ್ ಆಳಕ್ಕಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.",
    too_far: "ಇದು ತುಂಬಾ ಉದ್ದ. ಸಂಖ್ಯೆ ಪರೀಕ್ಷಿಸಿ.",
    too_high: "ಇದು ತುಂಬಾ ಎತ್ತರ. ಸಂಖ್ಯೆ ಪರೀಕ್ಷಿಸಿ.",
  },
  apiDown: "ಸರ್ವರ್ ಸಂಪರ್ಕವಾಗಲಿಲ್ಲ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
};

const en: Text = {
  title: "How many HP motor do I need?",
  intro: "Fill in a few details about your borewell, in feet. We will tell you what size motor you need.",
  langLabel: "Language",
  borewellDepth: "Borewell depth (feet)",
  borewellDepthHint: "Total depth drilled. Example: 600",
  motorDepth: "Motor depth (feet)",
  motorDepthHint: "Number of pipes × length of one pipe. Example: 20 pipes × 20 ft = 400",
  pipeDistance: "Pipe length from borewell to field / tank (feet)",
  pipeDistanceHint: "Length of pipe laid on the ground. Example: 300",
  tankHeight: "Tank height (feet)",
  tankHeightHint: "0 if water goes straight to the field. Height of the tank if it is overhead.",
  pipeSize: "Pipe size",
  pipeSizeHint: "Size of the pipe coming up from the motor",
  inch: "inch",
  pipeType: "Pipe type",
  pipePlastic: "HDPE / PVC (plastic)",
  pipeGi: "GI (iron)",
  water: "How much water do you need?",
  waterHint: "A 1000-litre tank should fill in how many minutes?",
  minutes: "min",
  otherMinutes: "Other minutes",
  submit: "Calculate",
  working: "Calculating...",
  fixFields: "Please fix the details marked in red.",
  emptyTitle: "Not calculated yet",
  emptyBody: "Fill in the details and press \"Calculate\".",
  motorNeeded: "Motor needed",
  hp: "HP",
  tooBig: "More than 30 HP",
  tooBigBody: "A motor this big is unusual. Ask for less water or use a bigger pipe, and get an engineer's advice.",
  calcSays: (hp) => `The calculation needs about ${hp} HP (including 10% extra). The next size sold in the market is shown above.`,
  liftTitle: "How high must the motor push the water?",
  liftDepth: "From inside the borewell up to the ground",
  liftTank: "From the ground up to the tank",
  liftPipe: "Lost to friction in the pipe",
  liftTotal: "Total",
  ft: "ft",
  waterGiven: "Water delivered",
  perMinute: "litres / minute",
  perHour: "litres / hour",
  electricity: "Electricity used",
  unitsPerHour: "units / hour",
  tipsTitle: "Tips",
  tips: {
    bigger_pipe:
      "The pipe is too small. A lot of electricity is wasted in friction. With a pipe one size bigger, a smaller motor may be enough.",
    pipe_too_big:
      "The pipe is big for this much water. Water flows slowly and mud may settle in the pipe.",
    very_big_motor:
      "This is a very big motor. Check that the borewell can give this much water, and talk to a dealer or engineer before buying.",
  },
  assumptionsTitle: "How this was calculated",
  assumptions: [
    "To be safe, we assume the water can drop down to the motor. If the water stays higher, slightly less HP may be enough.",
    "Pump efficiency 60% and motor efficiency 80% are assumed. An old motor needs more electricity.",
    "Pipe inside size is a typical value. It changes a little with the maker and pipe class.",
    "We assume the borewell can give the amount of water you asked for.",
  ],
  disclaimer:
    "This is only an estimate. Before buying a motor, check the maker's pump chart and confirm with a dealer or technician.",
  advancedLink: "Detailed calculator for engineers",
  errors: {
    required: "Please fill this in.",
    number: "Enter a valid number.",
    positive: "Must be more than 0.",
    not_negative: "Must be 0 or more.",
    too_deep: "This is too deep. Check the number.",
    motor_below_bottom: "Motor depth must be less than the borewell depth.",
    too_far: "This is too long. Check the number.",
    too_high: "This is too high. Check the number.",
  },
  apiDown: "Could not reach the server. Please try again in a while.",
};

export const TEXT: Record<Lang, Text> = { kn, en };
