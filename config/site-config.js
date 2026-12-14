/* =========================================================
   Barbería El Corte — Configuración central
   Edita este archivo para personalizar el negocio sin tocar el HTML.
   ========================================================= */
window.siteConfig = {
    businessName: 'Barbería El Corte',
    shortName: 'El Corte',
    tagline: 'Tradición y estilo en cada corte.',
    since: '2014',

    /* ---------- Contacto ---------- */
    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',
    email: 'citas@barberiaelcorte.pe',
    address: 'Av. La Marina 88',
    city: 'Arequipa, Perú',
    currency: 'S/',

    /* ---------- Horarios ---------- */
    schedule: [
        ['Lunes a viernes', '9:00 a.m. – 8:00 p.m.'],
        ['Sábados', '9:00 a.m. – 7:00 p.m.'],
        ['Domingos', '10:00 a.m. – 6:00 p.m.']
    ],
    // Horario real para el indicador "Abierto / Cerrado" (0 = domingo)
    openingHours: {
        timezone: 'America/Lima',
        days: {
            0: ['10:00', '18:00'],
            1: ['09:00', '20:00'], 2: ['09:00', '20:00'], 3: ['09:00', '20:00'],
            4: ['09:00', '20:00'], 5: ['09:00', '20:00'],
            6: ['09:00', '19:00']
        }
    },
    // Horas que aparecen en el formulario de reserva
    timeSlots: ['9:00', '10:00', '11:00', '12:00', '13:00', '15:00', '16:00', '17:00', '18:00', '19:00'],

    /* ---------- Redes sociales (deja vacío para ocultar) ---------- */
    social: {
        facebook: 'https://facebook.com/',
        instagram: 'https://instagram.com/',
        tiktok: 'https://tiktok.com/'
    },

    /* ---------- Carta de servicios ---------- */
    categories: [
        { id: 'cortes', name: 'Cortes' },
        { id: 'barba', name: 'Barba y afeitado' },
        { id: 'tratamientos', name: 'Tratamientos' }
    ],
    services: [
        { name: 'Corte clásico', category: 'cortes', price: 25, duration: '40 min', description: 'Tijera y máquina, lavado y peinado final.', tag: 'El más pedido' },
        { name: 'Fade / degradado', category: 'cortes', price: 30, duration: '45 min', description: 'Degradado bajo, medio o alto, con acabado a navaja.' },
        { name: 'Corte + diseño', category: 'cortes', price: 35, duration: '50 min', description: 'Líneas o figuras a navaja sobre tu corte.' },
        { name: 'Corte de niño', category: 'cortes', price: 20, duration: '30 min', description: 'Hasta 12 años. Paciencia incluida.' },
        { name: 'Perfilado de barba', category: 'barba', price: 20, duration: '25 min', description: 'Contornos limpios, aceite y bálsamo.' },
        { name: 'Afeitado clásico', category: 'barba', price: 35, duration: '35 min', description: 'Toalla caliente, espuma tibia y navaja.', tag: 'Ritual' },
        { name: 'Corte + barba', category: 'barba', price: 50, duration: '70 min', description: 'El combo completo para salir impecable.', tag: 'Combo' },
        { name: 'Tratamiento capilar', category: 'tratamientos', price: 45, duration: '40 min', description: 'Limpieza, exfoliación del cuero cabelludo e hidratación.' },
        { name: 'Limpieza facial', category: 'tratamientos', price: 40, duration: '35 min', description: 'Vapor, exfoliación y mascarilla para piel masculina.' },
        { name: 'Cejas a navaja', category: 'tratamientos', price: 10, duration: '10 min', description: 'Definición natural, sin exagerar.' }
    ],

    /* ---------- Estilos (galería) ---------- */
    styles: [
        { name: 'Fade bajo', image: 'assets/images/gallery/fade.svg' },
        { name: 'Pompadour', image: 'assets/images/gallery/pompadour.svg' },
        { name: 'Crop texturizado', image: 'assets/images/gallery/crop.svg' },
        { name: 'Buzz cut', image: 'assets/images/gallery/buzz.svg' },
        { name: 'Barba completa', image: 'assets/images/gallery/barba.svg' },
        { name: 'Bigote clásico', image: 'assets/images/gallery/bigote.svg' }
    ],

    /* ---------- Barberos ---------- */
    barbers: [
        { name: 'Martín Quispe', role: 'Fundador · Clásicos y navaja', years: '15 años' },
        { name: 'Diego Salas', role: 'Fades y diseños', years: '8 años' },
        { name: 'Joel Mamani', role: 'Barbas y rituales', years: '6 años' }
    ],

    /* ---------- Testimonios (de ejemplo) ---------- */
    testimonials: [
        { name: 'Renzo P.', text: 'El mejor fade que me han hecho en Arequipa. Puntuales con la cita y el ambiente es otra cosa.' },
        { name: 'Carlos M.', text: 'El afeitado con toalla caliente es un lujo. Salí como nuevo.' },
        { name: 'Andrés V.', text: 'Llevo a mi hijo y a mí nos atienden juntos. Trato de primera.' }
    ],

    /* ---------- Mensajes de WhatsApp ---------- */
    messages: {
        general: 'Hola, quisiera información sobre Barbería El Corte.',
        reserva: 'Hola, quiero reservar una cita en Barbería El Corte.',
        servicio: 'Hola, quiero reservar: '
    }
};
