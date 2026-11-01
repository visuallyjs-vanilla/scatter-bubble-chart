

import BasicScatterConfig from "./configs/basic-scatter";
import ScatterMultipleConfig from "./configs/scatter-multiple";
import ScatterInvertedConfig from "./configs/scatter-inverted";
import BasicBubbleConfig from "./configs/basic-bubble";
import ScatterCustomMarker from "./configs/scatter-custom-svg-marker"
import BubbleResolveMarker from "./configs/bubble-resolve-marker.js"

export const chartOptions = [
    BasicScatterConfig,
    ScatterMultipleConfig,
    ScatterInvertedConfig,
    BasicBubbleConfig,
    ScatterCustomMarker,
    BubbleResolveMarker
];

export const charts = [
    {
        desc: "Basic scatter chart",
        config: BasicScatterConfig,
        kind: "ScatterChart", options: BasicScatterConfig
    },
    {
        desc: "Scatter chart, multiple series",
        config: ScatterMultipleConfig,
        kind: "ScatterChart", options: ScatterMultipleConfig
    },
    {
        desc: "Inverted scatter chart",
        config: ScatterInvertedConfig,
        kind: "ScatterChart", options: ScatterInvertedConfig
    },
    {
        desc: "Basic bubble chart",
        comments:"This chart plots sugar vs fat consumption for various countries, with the size of the bubble representing obesity.",
        config: BasicBubbleConfig,
        kind: "BubbleChart", options: BasicBubbleConfig
    },
    {
        desc: "Scatter chart with custom SVG marker",
        config: ScatterCustomMarker,
        kind: "ScatterChart", options: ScatterCustomMarker
    },
    {
        desc: "Bubble chart with custom marker per data point",
        comments:"In this chart, we provide a custom marker per data point, showing the flag for the country the data point represents",
        config: BubbleResolveMarker,
        kind: "BubbleChart", options: BubbleResolveMarker
    }
];
