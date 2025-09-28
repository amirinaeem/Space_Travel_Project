import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// UPDATE base to match your repo name when deploying, e.g. '/space-travel/'
export default defineConfig({
  plugins: [react()],
  base: '/Space_Travel_Project/'
})
