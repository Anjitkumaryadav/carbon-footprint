export const EMISSION_FACTORS = {
    TRANSPORT: {
        CAR_PETROL: 0.192, // kg CO2e per km
        CAR_DIESEL: 0.171, // kg CO2e per km
        CAR_EV: 0.053,     // kg CO2e per km (grid avg)
        BUS: 0.105,        // kg CO2e per km
        TRAIN: 0.041,      // kg CO2e per km
        FLIGHT: 0.255,     // kg CO2e per km
    },
    HOME_ENERGY: {
        ELECTRICITY: 0.85, // kg CO2e per kWh
        NATURAL_GAS: 0.2,  // kg CO2e per kWh equivalent
    },
    FOOD: {
        HEAVY_MEAT: 3.3,   // kg CO2e per meal
        AVERAGE_MEAT: 2.5, // kg CO2e per meal
        VEGETARIAN: 1.2,   // kg CO2e per meal
        VEGAN: 0.5,        // kg CO2e per meal
    },
    WASTE: {
        LANDFILL: 1.5,     // kg CO2e per kg
        RECYCLING: 0.1,    // kg CO2e per kg processing
        COMPOST: 0.05,     // kg CO2e per kg processing
    },
};
