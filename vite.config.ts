import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Scheduler Preview does not expose the hour width or creation snap interval.
// Apply these changes to its timeline internals in both dev and production builds.
function customizeMuiTimeline(): Plugin {
  return {
    name: 'customize-mui-timeline',
    enforce: 'pre',
    transform(code, id) {
      const path = id.split('?')[0].replaceAll('\\', '/')

      if (path.endsWith('/@mui/x-scheduler-internals-premium/internals/utils/preset-utils.mjs')) {
        const original = "timeResolution: 'hour',\n    tickWidth: 64,"
        if (!code.includes(original)) {
          this.error('MUI timeline hour width could not be updated; check the Scheduler version.')
        }

        return code.replace(original, "timeResolution: 'hour',\n    tickWidth: 240,")
      }

      if (path.endsWith('/@mui/x-scheduler-internals-premium/timeline-grid/event-row/TimelineGridEventRow.mjs')) {
        const original = "import { EVENT_CREATION_PRECISION_MINUTE } from '@mui/x-scheduler-internals/constants';"
        if (!code.includes(original)) {
          this.error('MUI timeline creation precision could not be updated; check the Scheduler version.')
        }

        return code.replace(original, 'const EVENT_CREATION_PRECISION_MINUTE = 15;')
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: process.env.DEPLOY_BASE || '/',
  plugins: [customizeMuiTimeline(), react()],
  optimizeDeps: {
    rolldownOptions: { plugins: [customizeMuiTimeline()] },
  },
})
