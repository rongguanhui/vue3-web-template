import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { PieChart, BarChart, LineChart } from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  LegendComponent,
  TitleComponent,
} from 'echarts/components'
import VChart from 'vue-echarts'
import { type App } from 'vue'

// Manually import and register the required ECharts components
use([
  CanvasRenderer,
  PieChart,
  BarChart,
  LineChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  TitleComponent,
])

/**
 * @description Sets up and globally registers the VChart component.
 * @param app The Vue application instance.
 */
export function setupECharts(app: App): void {
  app.component('VChart', VChart)
}
