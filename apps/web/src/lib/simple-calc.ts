import type { CalculationRequest, CalculationResponse, PipeMaterial } from "./api";

/**
 * Simple farmer calculator: farmer-friendly inputs (feet, inches, "minutes to fill a
 * 1000-litre tank") are converted to the engineering API request, and the API result is
 * turned into a motor size and plain advice. The hydraulics themselves stay in the API.
 */

export const FT_TO_M = 0.3048;
export const M_TO_FT = 1 / FT_TO_M;
const KW_PER_HP = 0.7457;
const TANK_LITRES = 1000;

/** Extra margin over the calculated pump shaft power before picking a motor size. */
export const MOTOR_MARGIN = 1.1;

/** Common submersible motor ratings sold in India, in HP. */
export const STANDARD_HP = [0.5, 1, 1.5, 2, 3, 5, 7.5, 10, 12.5, 15, 17.5, 20, 25, 30] as const;

/**
 * Nominal pipe sizes farmers ask for, with an approximate internal diameter.
 * Actual bore depends on the pipe class and maker; these are typical HDPE/PVC values.
 */
export const PIPE_SIZES = [
  { id: "1", inch: "1", internal_mm: 26 },
  { id: "1.25", inch: "1¼", internal_mm: 33 },
  { id: "1.5", inch: "1½", internal_mm: 40 },
  { id: "2", inch: "2", internal_mm: 51 },
  { id: "2.5", inch: "2½", internal_mm: 63 },
  { id: "3", inch: "3", internal_mm: 76 },
] as const;
export type PipeSizeId = (typeof PIPE_SIZES)[number]["id"];

export type SimplePipeType = "plastic" | "gi";

export const FILL_PRESETS_MIN = [5, 10, 15, 20, 30] as const;

export type SimpleValues = {
  borewell_depth_ft: string;
  motor_depth_ft: string;
  pipe_distance_ft: string;
  tank_height_ft: string;
  pipe_size: PipeSizeId;
  pipe_type: SimplePipeType;
  fill_minutes: string;
};

export const SIMPLE_DEFAULTS: SimpleValues = {
  borewell_depth_ft: "",
  motor_depth_ft: "",
  pipe_distance_ft: "",
  tank_height_ft: "0",
  pipe_size: "1.5",
  pipe_type: "plastic",
  fill_minutes: "10",
};

export type SimpleErrorCode =
  | "required"
  | "number"
  | "positive"
  | "not_negative"
  | "too_deep"
  | "motor_below_bottom"
  | "too_far"
  | "too_high";

export type SimpleErrors = Partial<Record<keyof SimpleValues, SimpleErrorCode>>;

const MAX_DEPTH_FT = 2000 / FT_TO_M; // API limit 2000 m
const MAX_DISTANCE_FT = 50000 / FT_TO_M;
const MAX_HEIGHT_FT = 1000 / FT_TO_M;

function num(raw: string): number | null {
  if (raw.trim() === "") return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : NaN;
}

export function litresPerMinute(fillMinutes: number): number {
  return TANK_LITRES / fillMinutes;
}

/** Validate the simple form and build the API request. */
export function buildRequest(v: SimpleValues): {
  errors: SimpleErrors;
  request: CalculationRequest | null;
} {
  const errors: SimpleErrors = {};
  const n: Partial<Record<keyof SimpleValues, number>> = {};

  const check = (
    key: keyof SimpleValues,
    opts: { positive?: boolean; max?: number; maxCode?: SimpleErrorCode },
  ) => {
    const x = num(v[key]);
    if (x === null) errors[key] = "required";
    else if (Number.isNaN(x)) errors[key] = "number";
    else if (opts.positive && x <= 0) errors[key] = "positive";
    else if (!opts.positive && x < 0) errors[key] = "not_negative";
    else if (opts.max !== undefined && x > opts.max) errors[key] = opts.maxCode;
    else n[key] = x;
  };

  check("borewell_depth_ft", { positive: true, max: MAX_DEPTH_FT, maxCode: "too_deep" });
  check("motor_depth_ft", { positive: true, max: MAX_DEPTH_FT, maxCode: "too_deep" });
  check("pipe_distance_ft", { max: MAX_DISTANCE_FT, maxCode: "too_far" });
  check("tank_height_ft", { max: MAX_HEIGHT_FT, maxCode: "too_high" });
  check("fill_minutes", { positive: true });

  const depth = n.borewell_depth_ft;
  const motor = n.motor_depth_ft;
  if (depth !== undefined && motor !== undefined && motor >= depth) {
    errors.motor_depth_ft = "motor_below_bottom";
  }

  if (Object.keys(errors).length > 0) return { errors, request: null };

  const pipe = PIPE_SIZES.find((p) => p.id === v.pipe_size) ?? PIPE_SIZES[2];
  const motorM = motor! * FT_TO_M;
  const material: PipeMaterial = v.pipe_type === "gi" ? "gi" : "hdpe";

  // A farmer rarely knows the water level while pumping. To be safe, assume the water can
  // fall as far as the motor, so the pump must lift water from the motor depth.
  return {
    errors,
    request: {
      borewell_depth_m: depth! * FT_TO_M,
      static_water_level_m: motorM,
      pumping_water_level_m: motorM,
      pump_setting_depth_m: motorM,
      delivery_height_m: n.tank_height_ft! * FT_TO_M,
      horizontal_pipe_length_m: n.pipe_distance_ft! * FT_TO_M,
      pipe_internal_diameter_mm: pipe.internal_mm,
      flow_rate: litresPerMinute(n.fill_minutes!),
      flow_rate_unit: "l_per_min",
      pipe_material: material,
    },
  };
}

export type SimpleTip = "bigger_pipe" | "pipe_too_big" | "very_big_motor";

export type SimpleResult = {
  recommended_hp: number | null; // null when larger than any standard size
  needed_hp: number;
  total_lift_ft: number;
  depth_lift_ft: number;
  tank_lift_ft: number;
  pipe_loss_ft: number;
  litres_per_minute: number;
  litres_per_hour: number;
  units_per_hour: number; // kWh drawn from the supply per hour of running
  tips: SimpleTip[];
};

export function pickMotorHp(neededHp: number): number | null {
  return STANDARD_HP.find((hp) => hp >= neededHp) ?? null;
}

/** Turn the engineering result into farmer-sized answers. */
export function summarise(r: CalculationResponse): SimpleResult {
  const neededHp = (r.power.shaft_power_kw / KW_PER_HP) * MOTOR_MARGIN;
  const recommended = pickMotorHp(neededHp);
  const friction = r.head.total_friction_loss_m;

  const tips: SimpleTip[] = [];
  if (r.pipe.velocity_m_s > 2.5 || friction / r.head.total_dynamic_head_m > 0.3) {
    tips.push("bigger_pipe");
  } else if (r.pipe.velocity_m_s < 0.5) {
    tips.push("pipe_too_big");
  }
  if (recommended === null || recommended > 10) tips.push("very_big_motor");

  return {
    recommended_hp: recommended,
    needed_hp: neededHp,
    total_lift_ft: r.head.total_dynamic_head_m * M_TO_FT,
    depth_lift_ft: r.levels.pumping_water_level_m * M_TO_FT,
    tank_lift_ft: r.levels.delivery_elevation_m * M_TO_FT,
    pipe_loss_ft: friction * M_TO_FT,
    litres_per_minute: r.flow.l_per_min,
    litres_per_hour: r.flow.l_per_min * 60,
    units_per_hour: r.power.input_power_kw,
    tips,
  };
}
