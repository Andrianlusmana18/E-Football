import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";


// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
	server: {
		host: true,
		port: 8080,
		allowedHosts: ['true','ngrok-free.app', 'localhost', '127.0.0.1'],
    proxy: { '/liga-api': { target: 'http://localhost', changeOrigin: true } }
		
	},
	plugins: [
		react(),
		mode === 'development' &&
		componentTagger(),
	].filter(Boolean),
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
		},
	},
}));