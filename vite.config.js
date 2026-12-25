import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';

export default defineConfig({
  // IMPORTANTE: nombre del repositorio de GitHub
  // En Vercel (y en el dominio propio) el sitio vive en la raíz; en GitHub Pages bajo /zolaris-web/
  base: process.env.VERCEL ? '/' : '/zolaris-web/',

  plugins: [
    tailwindcss(),
  ],

  build: {
    outDir: 'dist',
    assetsDir: 'assets',

    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        nosotros: resolve(__dirname, 'nosotros.html'),
        proyectos: resolve(__dirname, 'proyectos.html'),
        servicios: resolve(__dirname, 'servicios.html'),
        calculadora: resolve(__dirname, 'calculadora.html'),
        medellin: resolve(__dirname, 'paneles-solares-medellin.html'),
        casoClinica: resolve(__dirname, 'caso-clinica-pasto-38kwp.html'),
        casoCarnes: resolve(__dirname, 'caso-bodega-carnes-frias-pasto-40kw.html'),
        casoEducativo: resolve(__dirname, 'caso-centro-educativo-pasto-23kwp.html'),
        guiaBaterias: resolve(__dirname, 'sistemas-solares-con-baterias-empresas.html'),
        lp0: resolve(__dirname, 'paneles-solares-residenciales-medellin.html'),
        lp1: resolve(__dirname, 'energia-solar-empresas-antioquia.html'),
        lp2: resolve(__dirname, 'paneles-solares-conjuntos-residenciales.html'),
        lp3: resolve(__dirname, 'paneles-solares-pasto-narino.html'),
        lp4: resolve(__dirname, 'financiacion-leasing-paneles-solares.html'),
        lp5: resolve(__dirname, 'beneficios-tributarios-ley-1715.html'),
        lp6: resolve(__dirname, 'respaldo-con-baterias.html'),
        lp7: resolve(__dirname, 'mantenimiento-paneles-solares.html'),
        lp8: resolve(__dirname, 'politica-de-privacidad.html'),
        lp9: resolve(__dirname, 'blog/que-es-un-autogenerador-a-pequena-escala.html'),
        lp10: resolve(__dirname, 'blog/paneles-solares-conjunto-residencial-asamblea.html'),
        lp11: resolve(__dirname, 'blog/inspeccion-retie-sistema-solar.html'),
        lp12: resolve(__dirname, 'blog/cuantos-paneles-solares-necesito.html'),
        dashboard: resolve(__dirname, 'dashboard-web3.html'),
        zolaris: resolve(__dirname, 'zolaris-token.html'),
      },
    },
  },

  server: {
    open: false,
  },
});