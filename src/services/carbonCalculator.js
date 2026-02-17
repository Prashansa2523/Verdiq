
/**
 * Calculates Carbon Footprint based on inputs.
 * Factors are approximate averages for India.
 */
export const calculateCarbonFootprint = (data) => {
    let totalEmission = 0;

    // 1. Travel (km * factor)
    // Car: ~0.14 kg CO2/km, Bike: ~0.04 kg CO2/km, Bus: ~0.05 kg CO2/km
    const travelFactors = {
        car: 0.14,
        bike: 0.04,
        bus: 0.05,
        train: 0.03,
        flight: 0.25, // per km, rough estimate for short haul
    };
    if (data.travelType && data.distance) {
        totalEmission += (travelFactors[data.travelType] || 0) * parseFloat(data.distance);
    }

    // 2. Electricity (kWh * factor)
    // India grid average: ~0.82 kg CO2/kWh
    if (data.electricityUsage) {
        totalEmission += parseFloat(data.electricityUsage) * 0.82;
    }

    // 3. Food (Diet type daily impact)
    // Meat heavy: ~3.3kg/day, Veg: ~1.7kg/day, Vegan: ~1.5kg/day
    const foodFactors = {
        meat: 3.3,
        vegetarian: 1.7,
        vegan: 1.5,
    };
    if (data.foodHabit) {
        // Assuming monthly calculation, multiply daily by 30
        totalEmission += (foodFactors[data.foodHabit] || 1.7) * 30;
    }

    return totalEmission;
};

/**
 * Calculates Water Stress Risk Score (0-100).
 */
export const calculateWaterRisk = (data) => {
    let riskScore = 0;

    // 1. Location Risk (Dummy logic - needs real API or database of high-risk zones)
    // For MVP: manual input or basic heuristic
    const highRiskZones = ['rajasthan', 'chennai', 'bengaluru', 'delhi'];
    if (data.location && highRiskZones.includes(data.location.toLowerCase())) {
        riskScore += 40;
    } else {
        riskScore += 10;
    }

    // 2. Daily Usage vs Standard
    // WHO standard ~50-100L per person. India urban avg ~135L.
    const usagePerPerson = parseFloat(data.dailyUsage) / parseFloat(data.householdSize);

    if (usagePerPerson > 150) riskScore += 40;
    else if (usagePerPerson > 100) riskScore += 20;
    else riskScore += 5;

    return Math.min(riskScore, 100); // Cap at 100
};
